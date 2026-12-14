/**
 * Lightweight Config-Only Fallback Classifier, Subfamily IR Builder & Blueprint Resolver
 * (`src/engine/structural/configFallback.ts`).
 *
 * Replaces `domains/classifier.ts`, `models/registry.ts`, and `engine/traits/` for config.json-only
 * fallback paths by delegating to the auto-generated O(1) `subfamilies` and `catalog` indexes.
 */
import type { TensorInfo } from '../../graph/types'
import { lookupCatalogEntry } from '../../catalog'
import { SUBFAMILY_INDEX_BY_ID, resolveCanonicalSubFamilyId } from '../../subfamilies'
import catalogJson from '../domains/catalog.json'
import type {
  ConcreteTopologyNode,
  DomainClassification,
  DomainFamilyId,
  DomainFamilyMeta,
  PerLayerSchedule,
  QuantizationInfo,
  SubfamilyCatalogEntry,
  SubfamilyEngineIR,
  TopologyStageTemplate,
} from '../domains/types'
import type { ArchSpec } from '../spec'
import type {
  CustomArchitectureSpec,
  CustomModelBlueprint,
  TraitInsight,
} from '../specHelpers'

const DOMAIN_META_BY_ID = new Map<string, DomainFamilyMeta>(
  ((catalogJson as { families: DomainFamilyMeta[] }).families ?? []).map(f => [f.id, f])
)

export interface CompositeUnwrapResult {
  effectiveConfig: Record<string, any>
  outerModelType: string
  outerArchitectures: string[]
  isCompositeWrapper: boolean
  collapsedSubConfigs: string[]
  compatibilityAliases: string[]
}

export function unwrapCompositeConfig(rawCfg: Record<string, any>): CompositeUnwrapResult {
  if (!rawCfg || typeof rawCfg !== 'object') {
    return {
      effectiveConfig: {},
      outerModelType: 'unknown',
      outerArchitectures: [],
      isCompositeWrapper: false,
      collapsedSubConfigs: [],
      compatibilityAliases: [],
    }
  }
  const outerModelType = String(rawCfg.model_type || rawCfg._class_name || 'unknown')
  const outerArchitectures = Array.isArray(rawCfg.architectures) ? rawCfg.architectures.map(String) : []
  const subKeys = ['thinker_config', 'talker_config', 'language_config', 'llm_config', 'text_config', 'vision_config', 'audio_config']
  const collapsedSubConfigs = subKeys.filter(k => rawCfg[k] && typeof rawCfg[k] === 'object')

  if (rawCfg.thinker_config && typeof rawCfg.thinker_config === 'object') {
    const t = rawCfg.thinker_config as Record<string, any>
    const innerText = (t.text_config && typeof t.text_config === 'object' ? t.text_config : t) as Record<string, any>
    return {
      effectiveConfig: {
        ...t,
        ...innerText,
        vision_config: t.vision_config ?? rawCfg.vision_config,
        audio_config: t.audio_config ?? rawCfg.audio_config,
        architectures: outerArchitectures.length ? outerArchitectures : t.architectures,
        model_type: innerText.model_type ?? t.model_type ?? outerModelType,
      },
      outerModelType,
      outerArchitectures,
      isCompositeWrapper: true,
      collapsedSubConfigs,
      compatibilityAliases: outerModelType !== 'unknown' ? [outerModelType] : [],
    }
  }

  const compositeKeys = ['thinker_config', 'talker_config', 'language_config']
  return {
    effectiveConfig: rawCfg,
    outerModelType,
    outerArchitectures,
    isCompositeWrapper: compositeKeys.some(k => collapsedSubConfigs.includes(k)),
    collapsedSubConfigs,
    compatibilityAliases: [],
  }
}

function buildDefaultStages(family: DomainFamilyId, subfamilyId: string, title: string): TopologyStageTemplate[] {
  if (family === 'audio') {
    return [
      { id: 'audio_in', label: 'Acoustic / Token Frontend', badge: 'IN', opKind: 'embed', componentKind: 'audio_frontend', visualKind: 'waveform_spec', shapeExpr: '[B, T_in, D]', formula: 'Z_0 = Frontend(x)', summary: `Extracts acoustic / codec features for ${title}`, subModules: ['frontend_proj'], column: 'center' },
      { id: 'audio_core', label: `${subfamilyId.includes('vocoder') ? 'Harmonic / iSTFT' : 'Codec / Acoustic'} Backbone`, badge: 'CORE', opKind: 'conv', componentKind: 'rvq_codebook', visualKind: 'conv_scan', repeatCountKey: 'num_layers', defaultRepeatCount: 6, shapeExpr: '[B, T, D]', formula: 'H = Backbone(Z_0)', summary: 'Processes temporal sequence frames & prosody', subModules: ['backbone_block'], column: 'center', edgesFrom: ['audio_in'] },
      { id: 'audio_head', label: 'Waveform / Token Synthesis Head', badge: 'OUT', opKind: 'head', componentKind: 'vocoder_synth', visualKind: 'waveform_spec', shapeExpr: '[B, T_out]', formula: 'y = SynthesisHead(H)', summary: 'Decodes waveform samples or discrete speech tokens', subModules: ['out_proj'], column: 'center', edgesFrom: ['audio_core'] },
    ]
  }
  if (subfamilyId.includes('ssm') || subfamilyId.includes('mamba')) {
    return [
      { id: 'ssm_embed', label: 'Token Embedding', badge: 'EMBED', opKind: 'embed', componentKind: 'token_embed', visualKind: 'embed', shapeExpr: '[B, S, D]', formula: 'X_0 = W_E[ids]', summary: 'Maps input IDs to continuous state width', subModules: ['embed_tokens'], column: 'center' },
      { id: 'ssm_mixer', label: 'Selective State-Space Scan', badge: 'SSM', opKind: 'ssm', componentKind: 'ssm_scan', visualKind: 'ssm_scan', repeatCountKey: 'num_hidden_layers', defaultRepeatCount: 24, shapeExpr: '[B, S, D]', formula: 'h_t = A_bar h_{t-1} + B_bar x_t', summary: `O(1)-memory selective scan for ${title}`, subModules: ['in_proj', 'conv1d', 'x_proj', 'dt_proj', 'out_proj'], column: 'center', edgesFrom: ['ssm_embed'] },
      { id: 'ssm_head', label: 'LM Output Head', badge: 'HEAD', opKind: 'head', componentKind: 'task_head', visualKind: 'logits', shapeExpr: '[B, S, V]', formula: 'logits = Norm(H) W_lm^T', summary: 'Projects latent state to vocabulary logits', subModules: ['lm_head'], column: 'center', edgesFrom: ['ssm_mixer'] },
    ]
  }
  const famMeta = DOMAIN_META_BY_ID.get(family)
  return [
    { id: 'stage_stem', label: 'Input Stem', badge: 'IN', opKind: 'embed', shapeExpr: famMeta?.defaultInput ?? '[B, ...]', formula: 'z_0 = Stem(x)', summary: `Encodes ${family} input representation`, subModules: ['stem'], column: 'center' },
    { id: 'stage_backbone', label: `${title} Backbone`, badge: family.toUpperCase().slice(0, 7), opKind: 'attention', repeatCountKey: 'num_hidden_layers', defaultRepeatCount: 12, shapeExpr: '[B, L, D]', formula: 'h = BackboneBlocks(z_0)', summary: `Primary ${title} computation stack`, subModules: ['core_block'], column: 'center', edgesFrom: ['stage_stem'] },
    { id: 'stage_head', label: 'Output / Synthesis Head', badge: 'OUT', opKind: 'head', shapeExpr: famMeta?.defaultOutput ?? '[B, ...]', formula: 'y = Head(h)', summary: `Produces target ${family} predictions`, subModules: ['output_head'], column: 'center', edgesFrom: ['stage_backbone'] },
  ]
}

const NATIVE_TRANSFORMER_REGEX = /^(?:text\.(?!pure_ssm|linear_rnn|discrete_diffusion|looped_recurrent_depth|hierarchical_reasoning)|vision\.(?:vit_encoder|isotropic_vit|siglip_naflex_pooler|hierarchical_transformer|windowed_plus_global_vit|swin_hierarchical|clip_siglip_vision)|multimodal\.(?:token_fusion_mlp|spatial_merger_vlm|cross_attention_vlm|dual_contrastive|vision_encoder_decoder|early_fusion_moe_vlm)|time_series\.encoder_forecaster)/

function inferSubfamilyId(input: {
  rawConfig?: Record<string, any> | null
  modelIndex?: Record<string, any> | null
  modelId?: string
  tensors?: TensorInfo[]
  pipelineTag?: string | null
}): string {
  const cfg = input.rawConfig ?? {}
  const cat = input.modelId ? lookupCatalogEntry(input.modelId) : null
  if (cat?.subFamilyId) {
    const canon = resolveCanonicalSubFamilyId(cat.subFamilyId)
    if (SUBFAMILY_INDEX_BY_ID.has(canon)) return canon
  }

  const mt = String(cfg.model_type || '').toLowerCase()
  const arch = Array.isArray(cfg.architectures) ? String(cfg.architectures[0] || '').toLowerCase() : ''
  const cls = String(cfg._class_name || input.modelIndex?._class_name || '').toLowerCase()
  const pt = String(input.pipelineTag || '').toLowerCase()
  const joined = `${mt} ${arch} ${cls} ${pt} ${String(input.modelId || '').toLowerCase()}`

  if (cfg.istftnet || cfg.plbert || mt.includes('kokoro')) return 'audio.neural_vocoder'
  if (mt.includes('omnivoice') || mt.includes('musicgen') || mt.includes('qwen3_tts')) return 'audio.ar_codec_tts_music'
  if (mt.includes('whisper') || mt.includes('moonshine')) return 'audio.asr_seq2seq'
  if (mt.includes('wav2vec') || mt.includes('hubert') || mt.includes('wavlm')) return 'audio.waveform_ssl_encoder'
  if (mt.includes('mamba') || mt.includes('ssm') || arch.includes('ssm')) return 'text.pure_ssm'
  if (mt.includes('rwkv')) return 'text.linear_rnn'
  if (cls.includes('flux') || cls.includes('sd3') || joined.includes('mmdit')) return 'vision.diffusion_mmdit_flow_matching'
  if (cls.includes('stablediffusion') || cls.includes('unet') || input.tensors?.some(t => t.name.includes('unet.'))) return 'vision.diffusion_unet'
  if (mt === 'bert' || mt === 'roberta' || mt === 'modernbert' || arch.includes('bert')) return 'text.encoder_only_postln'
  if (cfg.is_encoder_decoder || mt === 't5' || mt === 'bart' || mt === 'florence2') return cfg.vision_config ? 'multimodal.vision_encoder_decoder' : 'text.encoder_decoder'
  if (cfg.vision_config && (cfg.text_config || cfg.vocab_size)) {
    if (mt.includes('clip') || mt.includes('siglip')) return 'multimodal.dual_contrastive'
    if (mt === 'mllama') return 'multimodal.cross_attention_vlm'
    return 'multimodal.token_fusion_mlp'
  }
  if (mt.includes('siglip')) return 'vision.siglip_naflex_pooler'
  if (cfg.vision_config || mt === 'vit' || mt === 'swin' || mt === 'swinv2') return 'vision.isotropic_vit'
  if (joined.includes('audio') || pt.includes('audio') || pt.includes('speech')) return 'audio.waveform_ssl_encoder'
  return 'text.causal_dense_llm'
}

export function classifyDomainArchitecture(input: {
  rawConfig?: Record<string, any> | null
  modelIndex?: Record<string, any> | null
  modulesJson?: Array<Record<string, any>> | null
  adapterConfig?: Record<string, any> | null
  modelId?: string
  tensors?: TensorInfo[]
  pipelineTag?: string | null
  libraryName?: string | null
}): {
  classification: DomainClassification
  matchedEntry: SubfamilyCatalogEntry | null
  perLayerSchedule: PerLayerSchedule
} {
  const cfg = input.rawConfig ?? {}
  const subId = inferSubfamilyId(input)
  const idxEntry = SUBFAMILY_INDEX_BY_ID.get(subId) ?? SUBFAMILY_INDEX_BY_ID.get('text.causal_dense_llm')!
  const familyId = idxEntry.familyId as DomainFamilyId
  const familyMeta = DOMAIN_META_BY_ID.get(familyId)
  const usesNative =
    NATIVE_TRANSFORMER_REGEX.test(subId) &&
    !String(cfg.model_type || '').toLowerCase().includes('experimental_ssm')

  const qCfg = cfg.quantization_config as Record<string, any> | undefined
  const quantization: QuantizationInfo | null = qCfg?.quant_method
    ? { method: String(qCfg.quant_method), bits: Number(qCfg.bits) || null, groupSize: Number(qCfg.group_size) || null }
    : null

  const layerTypes: string[] | null = Array.isArray(cfg.layer_types) ? cfg.layer_types.map(String) : null
  const mlpLayerTypes: string[] | null = Array.isArray(cfg.mlp_layer_types) ? cfg.mlp_layer_types.map(String) : null
  const perLayerSchedule: PerLayerSchedule = {
    layerTypes,
    mlpLayerTypes,
    headsPerLayer: null,
    kvHeadsPerLayer: null,
    mtpLayerTypes: null,
    hasHeterogeneousSchedule: Boolean(
      (layerTypes && new Set(layerTypes).size > 1) ||
      (mlpLayerTypes && new Set(mlpLayerTypes).size > 1) ||
      (cfg.first_k_dense_replace && Number(cfg.first_k_dense_replace) > 0)
    ),
  }

  const matchedEntry: SubfamilyCatalogEntry = {
    id: idxEntry.id,
    domainFamily: familyId,
    title: idxEntry.displayName,
    priority: 'P1',
    status: 'supported',
    usesNativeTransformerRenderer: usesNative,
    stages: usesNative ? undefined : buildDefaultStages(familyId, idxEntry.id, idxEntry.displayName),
  }

  const classification: DomainClassification = {
    domainFamily: familyId,
    domainLabel: familyMeta?.label ?? familyId,
    subfamilyId: idxEntry.id,
    subfamilyLabel: idxEntry.displayName,
    archPluginId: null,
    inspectionMode: usesNative ? 'semantic_full' : 'semantic_partial',
    supportStage: usesNative ? 'semantic_full' : 'semantic_partial',
    confidence: input.modelId && lookupCatalogEntry(input.modelId) ? 'explicit' : 'config_signature',
    evidence: [cfg.model_type ? `model_type=${cfg.model_type}` : `subfamily=${idxEntry.id}`],
    generativeParadigms: [],
    trainingObjectives: [],
    taskHeads: [],
    libraryName: input.libraryName ?? null,
    quantization,
    requiresTrustRemoteCode: Boolean(cfg.auto_map),
  }

  return { classification, matchedEntry, perLayerSchedule }
}

export function buildSubfamilyEngineIR(opts: {
  entry: SubfamilyCatalogEntry
  cfg: Record<string, any>
  tensors?: TensorInfo[]
  allowFallback?: boolean
  customSpec?: CustomArchitectureSpec | null
}): SubfamilyEngineIR | null {
  const stages = opts.entry.stages?.length
    ? opts.entry.stages
    : opts.allowFallback
      ? buildDefaultStages(opts.entry.domainFamily, opts.entry.id, opts.entry.title)
      : null
  if (!stages?.length) return null

  const famMeta = DOMAIN_META_BY_ID.get(opts.entry.domainFamily)
  const tensors = opts.tensors ?? []
  const nodes: ConcreteTopologyNode[] = stages.map(s => ({
    id: s.id,
    label: s.label,
    badge: s.badge,
    opKind: s.opKind,
    componentKind: s.componentKind,
    visualKind: s.visualKind,
    column: s.column ?? 'center',
    repeatCount: Number((s.repeatCountKey && opts.cfg[s.repeatCountKey]) || s.defaultRepeatCount || 1),
    shapeStr: s.shapeExpr,
    dimSummary: s.dimExpr || '',
    formula: s.formula,
    summary: s.summary,
    subModules: s.subModules,
    tensorPatterns: s.tensorPatterns ?? [],
    previewKind: s.previewKind ?? 'ffn',
    params: null,
    verifiedParams: tensors.length ? tensors.reduce((a, b) => a + (b.numel ?? 0), 0) : null,
    paramSource: tensors.length ? 'safetensors' : 'config_estimate',
  }))

  const edges = stages.flatMap(s =>
    (s.edgesFrom ?? []).map(from => ({
      from,
      to: s.id,
      label: s.edgeLabel,
      dashed: s.isDashedEdge,
    }))
  )

  return {
    domainFamily: opts.entry.domainFamily,
    domainLabel: famMeta?.label ?? opts.entry.domainFamily,
    subfamilyId: opts.entry.id,
    subfamilyTitle: opts.entry.title,
    inputLabel: famMeta?.defaultInput ?? 'Input Tensor',
    outputLabel: famMeta?.defaultOutput ?? 'Output Tensor',
    nodes,
    edges,
    customLiveFocus: opts.customSpec?.liveExplanationFocus,
  }
}

export function resolveModularArchitecture(input: {
  modelId: string
  modelType?: string | null
  pipelineClass?: string | null
}): { customSpec: CustomArchitectureSpec } | null {
  const entry = lookupCatalogEntry(input.modelId)
  if (!entry) return null
  const fam = (entry.familyId || 'text') as DomainFamilyId
  return {
    customSpec: {
      archKey: entry.subFamilyId,
      displayName: entry.displayName,
      family: fam,
      paperOrFamily: SUBFAMILY_INDEX_BY_ID.get(resolveCanonicalSubFamilyId(entry.subFamilyId))?.displayName ?? entry.subFamilyId,
      architectureSummary: `Curated ${entry.displayName} model extending ${entry.subFamilyId}.`,
      distinctiveMechanisms: [entry.subFamilyId, ...(input.modelType ? [input.modelType] : [])],
      isCustomCurated: true,
    },
  }
}

export function getCustomModelBlueprint(repoId: string): CustomModelBlueprint | null {
  const entry = lookupCatalogEntry(repoId)
  if (!entry) return null
  return {
    slug: entry.subFamilyId,
    repoIds: [entry.repoId],
    archKey: entry.subFamilyId,
    family: (entry.familyId || 'text') as DomainFamilyId,
    displayName: entry.displayName,
    paperOrFamily: SUBFAMILY_INDEX_BY_ID.get(resolveCanonicalSubFamilyId(entry.subFamilyId))?.displayName ?? entry.subFamilyId,
    summary: `Curated ${entry.displayName} architecture (${entry.subFamilyId}).`,
    mechanisms: [entry.subFamilyId],
  }
}

export function collectTraitInsights(spec: ArchSpec): TraitInsight[] {
  const out: TraitInsight[] = []
  if (spec.attention?.mla) {
    out.push({
      traitId: 'attn.mla',
      category: 'attention',
      title: 'Multi-Head Latent Attention (MLA)',
      metricBadge: `KV rank ${spec.attention.mla.kv_lora_rank}`,
      contrastSummary: 'Compresses KV state into low-rank latent vector.',
      formula: 'c_KV = W_DKV · h',
      metrics: { kv_lora_rank: spec.attention.mla.kv_lora_rank },
    })
  } else if (spec.attention && spec.attention.num_kv_heads < spec.attention.num_heads) {
    out.push({
      traitId: 'attn.gqa',
      category: 'attention',
      title: 'Grouped-Query Attention (GQA)',
      metricBadge: `${spec.attention.num_heads}Q / ${spec.attention.num_kv_heads}KV`,
      contrastSummary: 'Shares KV groups across query heads.',
      formula: 'KV = Linear_{GQA}(x)',
      metrics: { heads: spec.attention.num_heads, kvHeads: spec.attention.num_kv_heads },
    })
  }
  if (spec.moe) {
    out.push({
      traitId: 'ffn.moe',
      category: 'ffn',
      title: 'Sparse Mixture of Experts',
      metricBadge: `Top-${spec.moe.experts_per_tok}/${spec.moe.num_experts}`,
      contrastSummary: 'Conditional sparse routing reduces active FLOPs per token.',
      formula: 'sum g_i(x) * E_i(x)',
      metrics: { experts: spec.moe.num_experts, topK: spec.moe.experts_per_tok },
    })
  }
  return out
}
