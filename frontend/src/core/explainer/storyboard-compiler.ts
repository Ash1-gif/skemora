/**
 * Unified 4-Stage Storyboard Compiler (`src/core/explainer/storyboard-compiler.ts`).
 * Single source of truth driving BOTH 2D Walkthrough Cards AND 3D Stage3D FlowTimeline:
 *   Stage 1: Layer 1 Macro Hook
 *   Stage 2: Smart-Paced Layer 0 Trait Walkthrough (importanceWeight pacing to 6-10 beats)
 *   Stage 3: Automatic Heterogeneous Layer Variant Spotlight
 *   Stage 4: Layer 3 Editorial ExplanationPatchOp[] Overlay + Strict Graph/Edge Validation
 */
import type {
  CuratedModelRecord,
  ExplanationBeat,
  FamilyBlueprint,
  ModelGraphIR,
  SafeTensorsManifest,
  StoryboardIR,
  SubFamilyRecipe,
  TensorTopology,
} from '../ir'
import { validateStoryboardIR } from '../ir'
import type {
  AtlasRole,
  FlowAnimationKind,
  FlowStage,
  FlowStageRole,
  StageNarration,
  WalkthroughStep,
} from './flowTypes'
import { applyExplanationPatches } from '../compiler/patch-applier'

export interface ExplainerTensorRef {
  name: string
  shape: number[] | null
  dtype: string | null
  numel: number | null
}

export interface CompileStoryboardInput {
  modelId: string
  displayName?: string
  family: FamilyBlueprint
  subFamily?: SubFamilyRecipe
  curatedRecord?: CuratedModelRecord
  manifest: SafeTensorsManifest
  topology: TensorTopology
  graph: ModelGraphIR
  variantBeats: ExplanationBeat[]
}

function fmtCompactCount(n: number | null | undefined): string {
  if (!n || n <= 0) return ''
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
  return String(n)
}

function smartPaceBeats(rawBeats: ExplanationBeat[], targetMax = 8): ExplanationBeat[] {
  if (rawBeats.length <= targetMax) return rawBeats

  // Summarize/merge adjacent importance=1 boilerplate beats while keeping importance 2 & 3 crisp
  const merged: ExplanationBeat[] = []
  let boilerplateCluster: ExplanationBeat[] = []

  const flushCluster = () => {
    if (boilerplateCluster.length === 0) return
    if (boilerplateCluster.length === 1) {
      merged.push(boilerplateCluster[0])
    } else {
      const first = boilerplateCluster[0]
      const titles = boilerplateCluster.map(b => b.title).join(' & ')
      merged.push({
        id: `${first.id}.merged`,
        title: `Normalization & Auxiliary Path (${boilerplateCluster.length} ops)`,
        subtitle: titles,
        preset: Math.max(...boilerplateCluster.map(b => b.preset)) as 1 | 2 | 3,
        focusNodeIds: Array.from(new Set(boilerplateCluster.flatMap(b => b.focusNodeIds))).slice(0, 4),
        narration: boilerplateCluster.map(b => b.narration).join(' '),
        highlightTensors: Array.from(new Set(boilerplateCluster.flatMap(b => b.highlightTensors ?? []))).slice(0, 6),
        stageKind: first.stageKind ?? 'norm',
        importance: 1,
      })
    }
    boilerplateCluster = []
  }

  for (const beat of rawBeats) {
    if (beat.importance === 1) {
      boilerplateCluster.push(beat)
    } else {
      flushCluster()
      merged.push(beat)
    }
  }
  flushCluster()

  if (merged.length <= targetMax) return merged

  // Still above target: rank by importance (3 > 2 > 1) and keep chronological order
  const indexed = merged.map((b, idx) => ({ b, idx }))
  indexed.sort((a, b) => (b.b.importance - a.b.importance) || (a.idx - b.idx))
  const keep = new Set(indexed.slice(0, targetMax).map(x => x.idx))
  return merged.filter((_, i) => keep.has(i))
}

function buildMultiComponentTransitions(
  input: CompileStoryboardInput,
  validNodeIds: ReadonlySet<string>,
  validEdgeIds: ReadonlySet<string>
): ExplanationBeat[] {
  const { family, manifest, topology, graph } = input
  const m = graph.metrics
  const nodesById = new Map(graph.nodes.map(n => [n.id, n]))
  const out: ExplanationBeat[] = []

  // Detect distinct top-level component namespaces (e.g. transformer, vae, text_encoder, unet, vocoder, visual)
  const componentCounts = new Map<string, number>()
  for (const t of topology.allTensors) {
    const seg = t.key.split('.')[0]?.toLowerCase() ?? ''
    if (!seg || seg === 'model') continue
    componentCounts.set(seg, (componentCounts.get(seg) ?? 0) + 1)
  }

  const pickEdge = (...ids: string[]) => ids.find(id => validEdgeIds.has(id))
  const edgeInStem = pickEdge('edge.in_stem')
  const edgeStemBb = pickEdge('edge.stem_bb')
  const edgeMmProj = pickEdge('edge.mm_proj')
  const edgeProjBb = pickEdge('edge.proj_bb')
  const edgeAuxBb = pickEdge('edge.aux_bb')
  const edgeBbHead = pickEdge('edge.bb_head')

  const isMultiComp =
    manifest.source === 'multi_component_index' ||
    nodesById.has('mm_tower') ||
    nodesById.has('aux_cond') ||
    componentCounts.size >= 2

  // 1) Stem / Token or Latent Patchification beat (high-signal on all non-text & multimodal models)
  const stemNode = nodesById.get('stem')
  if (stemNode && (family.id !== 'text' || isMultiComp)) {
    const dimLabel = m.dModel ? `D=${m.dModel}` : 'latent representation'
    const stemTensors = (stemNode.claimedTensors ?? []).slice(0, 6).map(t => t.name)
    out.push({
      id: 'macro.stem',
      title: stemNode.label,
      subtitle: stemNode.sublabel ?? `${topology.globalTensors.length} global stem tensors`,
      preset: 2,
      expandNodeIds: ['stem'],
      focusNodeIds: ['input', 'stem'],
      ...(edgeInStem ? { traceEdges: [{ edgeId: edgeInStem, tensorShapeLabel: nodesById.get('input')?.label ?? 'Model Input' }] } : {}),
      formulaLatex: stemNode.formulaLatex ?? (m.dModel ? `z_0 = Stem(x) ∈ [B, ..., ${m.dModel}]` : 'z_0 = Stem(x)'),
      narration: `${stemNode.label} ingests raw inputs into continuous ${dimLabel} embeddings${stemNode.sublabel ? ` (${stemNode.sublabel})` : ''} before entering the main ${family.displayName} stack.`,
      insightCallout: `Converts raw modality inputs into uniform ${dimLabel} tensors with positional or spectral alignment.`,
      contrastTag: stemNode.badges?.[0] ?? 'Input Stem',
      ...(stemTensors.length > 0 ? { highlightTensors: stemTensors } : {}),
      stageKind: family.id === 'vision' || family.id === 'video' ? 'embed' : 'tokens',
      importance: 2,
    })
  }

  // 2) Cross-Modal Tower -> Alignment Projector -> Backbone boundary (VLMs, Audio-LLMs, Unified Omni)
  if (nodesById.has('mm_tower') && nodesById.has('mm_projector')) {
    const mmTower = nodesById.get('mm_tower')!
    const mmProj = nodesById.get('mm_projector')!
    const trace = [
      ...(edgeMmProj ? [{ edgeId: edgeMmProj, tensorShapeLabel: mmTower.tensorOut ?? 'Modality Tokens' }] : []),
      ...(edgeProjBb ? [{ edgeId: edgeProjBb, tensorShapeLabel: m.dModel ? `[B, N_mod, ${m.dModel}]` : '[B, N_mod, D]' }] : []),
    ]
    out.push({
      id: 'macro.comp.mm_bridge',
      title: `${mmTower.label} -> Projector Handoff`,
      subtitle: `${mmTower.sublabel ?? 'Encoder Tower'} -> ${mmProj.label}`,
      preset: 2,
      expandNodeIds: ['mm_tower', 'mm_projector'],
      focusNodeIds: ['mm_tower', 'mm_projector', 'backbone'],
      ...(trace.length > 0 ? { traceEdges: trace } : {}),
      formulaLatex: m.dModel ? `Z_proj = Projector(E_mod(x)) ∈ [B, N, ${m.dModel}]` : 'Z_proj = Projector(E_mod(x))',
      narration: `${mmTower.label} extracts patch/acoustic features and passes them across ${mmProj.label} to align dimensions into the main backbone latent space.`,
      insightCallout: 'Bridges modality-specific encoder widths into the shared reasoning space with learned spatial/temporal pooling.',
      contrastTag: 'Cross-Modal Bridge',
      highlightTensors: (mmTower.claimedTensors ?? []).concat(mmProj.claimedTensors ?? []).slice(0, 6).map(t => t.name),
      stageKind: 'merger',
      importance: 3,
    })
  }

  // 3) Conditioning / Auxiliary Component Handoff (Prompt Text Encoders + Timestep / Flow Conditioning)
  const auxNode = nodesById.get('aux_cond')
  const hasTextEnc = componentCounts.has('text_encoder') || componentCounts.has('text_encoder_2') || componentCounts.has('t5')
  if (auxNode || hasTextEnc) {
    const textCount = (componentCounts.get('text_encoder') ?? 0) + (componentCounts.get('text_encoder_2') ?? 0)
    const condLabel = auxNode?.label ?? 'Prompt & Timestep Conditioning'
    const focusTarget = auxNode ? ['aux_cond', 'backbone'] : ['stem', 'backbone']
    const trace = edgeAuxBb
      ? [{ edgeId: edgeAuxBb, tensorShapeLabel: '[B, L_cond + 1, D_cond]' }]
      : edgeStemBb
        ? [{ edgeId: edgeStemBb, tensorShapeLabel: '[B, L_cond, D]' }]
        : []
    out.push({
      id: 'macro.comp.conditioning',
      title: `${condLabel} Handoff`,
      subtitle: textCount > 0 ? `${textCount} conditioning encoder tensors` : (auxNode?.sublabel ?? 'Conditioning Stream'),
      preset: 2,
      ...(auxNode ? { expandNodeIds: ['aux_cond'] } : {}),
      focusNodeIds: focusTarget,
      ...(trace.length > 0 ? { traceEdges: trace } : {}),
      formulaLatex: 'c = [TextEnc(prompt), MLP(sin(ω·t), cos(ω·t))]',
      narration: `Injects ${textCount > 0 ? `${textCount} text-encoder keys and ` : ''}continuous timestep / guidance signals across conditioning projections into every block of ${graph.displayName}.`,
      insightCallout: 'Conditioning channels modulate layer scales and cross-attention keys at every denoising or synthesis step.',
      contrastTag: 'Conditioning Stream',
      stageKind: 'norm',
      importance: 3,
    })
  }

  // 4) VAE / Vocoder / Spatial Latent Decode Component Boundary
  const hasVaeComp = componentCounts.has('vae') || componentCounts.has('dvae') || componentCounts.has('vocoder')
  if (hasVaeComp && validNodeIds.has('head')) {
    const compName = componentCounts.has('vae')
      ? 'VAE Spatial Decoder'
      : componentCounts.has('vocoder')
        ? 'Neural Acoustic Vocoder'
        : 'Discrete VAE Codec'
    const vaeCount = (componentCounts.get('vae') ?? 0) + (componentCounts.get('dvae') ?? 0) + (componentCounts.get('vocoder') ?? 0)
    const headNode = nodesById.get('head')!
    out.push({
      id: 'macro.comp.codec_decode',
      title: `${compName} Boundary`,
      subtitle: `${vaeCount} verified codec tensors -> ${headNode.label}`,
      preset: 2,
      focusNodeIds: ['backbone', 'head', 'output'],
      ...(edgeBbHead ? { traceEdges: [{ edgeId: edgeBbHead, tensorShapeLabel: m.dModel ? `[B, N_lat, ${m.dModel}]` : '[B, C_lat, H, W]' }] } : {}),
      formulaLatex: componentCounts.has('vocoder') ? 'y_wav = Vocoder(z_mel / z_rvq)' : 'x_hat = Decoder(z_0 / scale)',
      narration: `Hands refined backbone latents across ${vaeCount} ${compName} SafeTensors weights to reconstruct high-resolution output frames or waveforms.`,
      insightCallout: 'Decouples expensive iterative generation in compressed latent space from single-pass pixel or waveform decoding.',
      contrastTag: `${vaeCount} Codec Tensors`,
      stageKind: 'vae_codec',
      importance: 3,
    })
  }

  return out
}

/**
 * Compiles all 4 stages into a strictly validated StoryboardIR.
 */
export function compileStoryboard(input: CompileStoryboardInput): StoryboardIR {
  const { modelId, family, curatedRecord, manifest, topology, graph, variantBeats } = input
  const totalTensors = topology.allTensors.length
  const m = graph.metrics
  const validNodeIds = new Set(graph.nodes.map(n => n.id))
  const validEdgeIds = new Set(graph.edges.map(e => e.id))

  // Stage 1: Layer 1 Macro Hook enriched with real footprint numbers
  const macroRaw = family.buildMacroBeats({
    modelId,
    manifest,
    topology,
    variantCount: graph.variants.length,
  })

  const paramHeadline = m.totalParams
    ? m.activeParams && m.activeParams < m.totalParams
      ? `${fmtCompactCount(m.activeParams)} active / ${fmtCompactCount(m.totalParams)} total`
      : `${fmtCompactCount(m.totalParams)} parameters`
    : `${totalTensors} verified tensors`

  const stage1Intro: ExplanationBeat = {
    ...(macroRaw[0] ?? {
      id: 'macro.intro',
      title: `${family.displayName} Macro Architecture`,
      preset: 1,
      focusNodeIds: ['input', 'stem', 'backbone', 'head'],
      narration: family.description,
      importance: 2,
    }),
    id: 'macro.intro',
    subtitle: `${Math.max(1, m.numLayers)} layers · ${paramHeadline}`,
    narration: `${macroRaw[0]?.narration ?? family.description} Snapshot footprint: ${paramHeadline}${m.dModel ? ` at D=${m.dModel}` : ''}.`,
    insightCallout: `${family.displayName} macro blueprint mapped ${graph.tensorCoveragePct}% of checkpoint keys cleanly.`,
    stageKind: 'embed',
  }

  // Stage 2: Smart-paced Layer 0 Trait beats + Non-Text/Multi-Component boundary beats (targeting 5-9 beats)
  const componentBeats = buildMultiComponentTransitions(input, validNodeIds, validEdgeIds)
  const pacedTraitBeats = smartPaceBeats(variantBeats, componentBeats.length > 0 ? 5 : 6)

  // Stage 3: Automatic Heterogeneous Layer Variant Spotlight (whenever >1 structural cluster detected)
  const stage3Variants: ExplanationBeat[] = []
  if (graph.variants.length > 1) {
    const summaryPairs = graph.variants
      .map(v => `${v.label} (${v.layerIndices.length} layers)`)
      .join(' vs ')
    const focusVariantIds = ['backbone', ...graph.variants.slice(0, 3).map(v => v.id)].filter(id => validNodeIds.has(id))
    const switchTarget = graph.variants[1]?.layerIndices[0] ?? 0
    stage3Variants.push({
      id: 'macro.heterogeneous',
      title: `Heterogeneous Schedule (${graph.variants.length} Layer Variants)`,
      subtitle: summaryPairs,
      preset: 2,
      expandNodeIds: graph.variants.slice(0, 2).map(v => v.id).filter(id => validNodeIds.has(id)),
      focusNodeIds: focusVariantIds.length > 0 ? focusVariantIds : ['backbone'],
      variantLayerIndex: switchTarget,
      narration: `SafeTensors signature clustering across ${m.numLayers} layers discovered ${graph.variants.length} distinct structural blocks: ${summaryPairs}. Switching Layer Selector inspects each variant in place.`,
      insightCallout: 'Mixes specialized layer variants (e.g., dense warmup + sparse MoE or linear + full attention) cleanly across depth.',
      contrastTag: `${graph.variants.length} Block Signatures`,
      stageKind: 'layer_stack',
      importance: 3,
    })
  }

  const closingBeat: ExplanationBeat = {
    id: 'macro.output',
    title: 'Output Head & SafeTensors Verification',
    subtitle: `${graph.claimedTensors.length}/${totalTensors} tensors verified (${graph.tensorCoveragePct}%)`,
    preset: 1,
    focusNodeIds: ['head', 'output'].filter(id => validNodeIds.has(id)),
    narration: `Projects final normalized features into ${m.vocabSize ? `${m.vocabSize.toLocaleString()} output logits` : 'target task outputs'}. Verified structural mapping covers ${graph.claimedTensors.length}/${totalTensors} checkpoint keys (${graph.tensorCoveragePct}%).`,
    insightCallout: `${graph.tensorCoveragePct}% structural coverage across ${manifest.source} checkpoint topology.`,
    contrastTag: `${graph.tensorCoveragePct}% Coverage`,
    stageKind: 'logits',
    importance: 2,
  }

  let prePatchBeats = smartPaceBeats(
    [stage1Intro, ...stage3Variants, ...componentBeats.slice(0, 2), ...pacedTraitBeats, ...componentBeats.slice(2)],
    8
  )
  prePatchBeats.push(closingBeat)

  // Guarantee non-trivial models reach at least 5 distinct high-signal beats before Layer-3 overlays
  const fillerCandidates: ExplanationBeat[] = [
    {
      id: 'macro.backbone_spine',
      title: `${graph.variants[0]?.label ?? family.displayName} Spine`,
      subtitle: `${Math.max(1, m.numLayers)} layers across ${graph.variants.length} block signature(s)`,
      preset: 2,
      focusNodeIds: [graph.variants[0]?.id, 'backbone'].filter((id): id is string => Boolean(id && validNodeIds.has(id))),
      ...(validEdgeIds.has('edge.stem_bb') ? { traceEdges: [{ edgeId: 'edge.stem_bb', tensorShapeLabel: m.dModel ? `[B, N, ${m.dModel}]` : '[B, N, D]' }] } : {}),
      narration: `Executes the core ${family.displayName} computational spine across ${Math.max(1, m.numLayers)} block layer(s), refining latent representations with residual stabilization.`,
      insightCallout: 'Layer-by-layer residual updates progressively transform low-level inputs into task-ready abstractions.',
      contrastTag: `${Math.max(1, m.numLayers)}x Spine`,
      stageKind: 'layer_stack',
      importance: 2,
    },
    {
      id: 'macro.residual_flow',
      title: 'Deep Representation & Feature Routing',
      subtitle: `${graph.claimedTensors.length} mapped weights`,
      preset: 3,
      focusNodeIds: ['backbone', 'head'].filter(id => validNodeIds.has(id)),
      ...(validEdgeIds.has('edge.bb_head') ? { traceEdges: [{ edgeId: 'edge.bb_head', tensorShapeLabel: m.dModel ? `[B, N, ${m.dModel}]` : '[B, N, D]' }] } : {}),
      narration: `Routes normalized deep features from the final ${family.displayName} block into the task head while verifying shape alignment across all ${totalTensors} checkpoint keys.`,
      insightCallout: 'Inspect Deep View (Preset 3) to drill directly into per-projection weights and activation pathways.',
      contrastTag: 'Preset 3 Deep Ops',
      stageKind: 'norm',
      importance: 2,
    },
  ]

  const existingIds = new Set(prePatchBeats.map(b => b.id))
  for (const extra of fillerCandidates) {
    if (prePatchBeats.length >= 5) break
    if (!existingIds.has(extra.id) && extra.focusNodeIds.length > 0) {
      // Insert before closingBeat so macro.output remains final beat
      prePatchBeats.splice(prePatchBeats.length - 1, 0, extra)
      existingIds.add(extra.id)
    }
  }

  let storyboard: StoryboardIR = {
    modelId,
    totalEstimatedSeconds: 0,
    beats: prePatchBeats,
  }

  // Stage 4: Layer 3 Curated ExplanationPatchOp[] Overlay
  let explicitMinBeats: number | undefined
  if (curatedRecord?.explanationPatches && curatedRecord.explanationPatches.length > 0) {
    for (const op of curatedRecord.explanationPatches) {
      if (op.op === 'setPacing' && typeof op.maxBeats === 'number' && op.maxBeats > 0 && op.maxBeats < 5) {
        explicitMinBeats = op.maxBeats
      }
    }
    storyboard = applyExplanationPatches(storyboard, curatedRecord.explanationPatches)
  }

  storyboard.totalEstimatedSeconds = Math.max(12, storyboard.beats.length * 6)

  // Strict validator enforcing node IDs, expandNodeIds, traceEdges[].edgeId, non-filler length & zero placeholders
  const validation = validateStoryboardIR(storyboard, validNodeIds, validEdgeIds, {
    minBeats: explicitMinBeats ?? 5,
  })
  if (!validation.ok) {
    throw new Error(`StoryboardCompiler validation failed for '${modelId}': ${validation.errors.join('; ')}`)
  }

  return storyboard
}

function mapStageKindToAnim(stageKind?: string): { role: FlowStageRole; anim: FlowAnimationKind; visual: string } {
  const k = (stageKind ?? '').toLowerCase()
  if (k === 'tokens') return { role: 'tokenizer', anim: 'tokens', visual: 'tokens' }
  if (k === 'embed' || k === 'vae_codec') return { role: 'weights', anim: 'embed', visual: k === 'vae_codec' ? 'vae_spatial' : 'embed' }
  if (k === 'norm') return { role: 'activation', anim: 'norm', visual: 'norm' }
  if (k === 'rope') return { role: 'activation', anim: 'rope', visual: 'rope' }
  if (k === 'moe') return { role: 'aggregate', anim: 'moe', visual: 'moe' }
  if (k === 'swiglu') return { role: 'weights', anim: 'swiglu', visual: 'swiglu' }
  if (k === 'merger') return { role: 'adapter', anim: 'merger', visual: 'merger' }
  if (k === 'logits' || k === 'flow_matching') return { role: 'output', anim: 'logits', visual: 'logits' }
  if (k === 'ssm_scan' || k === 'linear_rnn') return { role: 'weights', anim: 'qkv', visual: 'ssm_scan' }
  if (k === 'dit_diffusion' || k === 'unet_hourglass') return { role: 'vision', anim: 'patchify', visual: 'denoising_loop' }
  return { role: 'weights', anim: 'qkv', visual: 'qkv' }
}

/**
 * Projects `StoryboardIR` into `FlowStage[]` so 3D `Stage3D` / `Scene3DCanvas` and `StepCard`
 * consume the exact same compiled narrative beats as 2D diagrams.
 */
export function storyboardToFlowStages(storyboard: StoryboardIR, ir: ModelGraphIR): FlowStage[] {
  const nodesById = new Map(ir.nodes.map(n => [n.id, n]))
  const edgesById = new Map(ir.edges.map(e => [e.id, e]))
  const defaultShape = ir.metrics.dModel ? `[B, S, ${ir.metrics.dModel}]` : '[B, S, D]'

  return storyboard.beats.map((beat, idx) => {
    const primaryNode = beat.focusNodeIds.length > 0 ? nodesById.get(beat.focusNodeIds[0]) : undefined
    const mapped = mapStageKindToAnim(beat.stageKind)
    const fromIds: string[] = []
    const toIds: string[] = []
    for (const te of beat.traceEdges ?? []) {
      const e = edgesById.get(te.edgeId)
      if (e) {
        fromIds.push(e.source)
        toIds.push(e.target)
      }
    }

    const body = [beat.narration]
    if (beat.insightCallout) {
      body.push(`Why it matters: ${beat.insightCallout}`)
    }
    const legend: Array<{ role: AtlasRole; text: string }> = [
      { role: 'weight', text: `${beat.title}: ${beat.subtitle ?? beat.contrastTag ?? 'Model Architecture Block'}` },
      ...(beat.highlightTensors?.length
        ? [{ role: 'act' as AtlasRole, text: `SafeTensors: ${beat.highlightTensors.slice(0, 3).join(', ')}` }]
        : []),
    ]

    return {
      id: beat.id,
      title: beat.title,
      subtitle: beat.subtitle ?? beat.contrastTag ?? `Step ${idx + 1}`,
      formula: beat.formulaLatex ?? primaryNode?.formulaLatex ?? '',
      role: mapped.role,
      animationKind: mapped.anim,
      targetNodeIds: beat.focusNodeIds,
      edgeFlowFromIds: fromIds,
      edgeFlowToIds: toIds,
      tensorShape: primaryNode?.tensorOut ?? beat.traceEdges?.[0]?.tensorShapeLabel ?? defaultShape,
      minPreset: beat.preset,
      dwell: beat.importance === 3 ? 1.5 : 1,
      ...(typeof beat.variantLayerIndex === 'number'
        ? { layerRange: [beat.variantLayerIndex, beat.variantLayerIndex] as [number, number] }
        : {}),
      richMeta: {
        chapter: `Stage ${idx + 1} · ${beat.contrastTag ?? ir.familyId.toUpperCase()}`,
        headline: beat.title,
        body,
        legend,
        analogy: beat.insightCallout,
        tensorPatterns: beat.highlightTensors,
      },
    }
  })
}

export function storyboardToStageNarrations(storyboard: StoryboardIR, ir: ModelGraphIR): StageNarration[] {
  return storyboard.beats.map((beat, idx) => {
    const body = [beat.narration]
    return {
      chapter: `Beat ${idx + 1} · ${beat.contrastTag ?? ir.displayName}`,
      headline: beat.title,
      body,
      legend: [
        { role: 'weight', text: beat.subtitle ?? beat.title },
        ...(beat.highlightTensors?.length
          ? [{ role: 'act' as AtlasRole, text: `Verified keys: ${beat.highlightTensors.slice(0, 3).join(', ')}` }]
          : []),
      ],
      analogy: beat.insightCallout,
    }
  })
}

export function storyboardToWalkthroughStepsFromIR(
  ir: ModelGraphIR,
  storyboard: StoryboardIR,
  tensorsByName: Map<string, ExplainerTensorRef>
): WalkthroughStep[] {
  const irNodesById = new Map(ir.nodes.map(n => [n.id, n]))

  return storyboard.beats.map((beat, idx) => {
    const claimed: WalkthroughStep['tensors'] = []
    const seen = new Set<string>()

    // Prefer explicit beat.highlightTensors first, then claimedTensors on focusNodeIds
    for (const tk of beat.highlightTensors ?? []) {
      if (seen.has(tk)) continue
      seen.add(tk)
      const ti = tensorsByName.get(tk)
      claimed.push({
        name: tk,
        shape: ti?.shape ?? null,
        dtype: ti?.dtype ?? null,
        numel: ti?.numel ?? null,
        verified: Boolean(ti?.shape),
      })
      if (claimed.length >= 10) break
    }

    for (const fid of beat.focusNodeIds) {
      if (claimed.length >= 10) break
      const irNode = irNodesById.get(fid)
      for (const ref of irNode?.claimedTensors ?? []) {
        if (seen.has(ref.name)) continue
        seen.add(ref.name)
        const ti = tensorsByName.get(ref.name)
        claimed.push({
          name: ref.name,
          shape: ref.shape ?? ti?.shape ?? null,
          dtype: ref.dtype ?? ti?.dtype ?? null,
          numel: ref.numel ?? ti?.numel ?? null,
          verified: Boolean(ref.shape ?? ti?.shape),
        })
        if (claimed.length >= 10) break
      }
    }

    const firstNode = beat.focusNodeIds.length > 0 ? irNodesById.get(beat.focusNodeIds[0]) : undefined
    const dStr = ir.metrics.dModel ? `[B, S, ${ir.metrics.dModel}]` : '[B, S, D]'

    return {
      id: beat.id,
      phase: `Step ${idx + 1}`,
      title: beat.title,
      nodeId: beat.focusNodeIds[0],
      component:
        ir.familyId === 'vision'
          ? 'vision'
          : beat.focusNodeIds.includes('head') || beat.focusNodeIds.includes('output')
            ? 'head'
            : beat.focusNodeIds.includes('input')
              ? 'io'
              : 'text',
      summary: beat.insightCallout ? `${beat.narration} (${beat.insightCallout})` : beat.narration,
      formula: beat.formulaLatex ?? firstNode?.formulaLatex ?? '',
      inputShape: firstNode?.tensorIn ?? dStr,
      outputShape: firstNode?.tensorOut ?? dStr,
      pills: beat.contrastTag ? [{ label: beat.contrastTag, role: 'dim' }] : [],
      tensors: claimed,
      flopsPerToken: null,
      kvCacheBytesPerToken: ir.metrics.kvCacheBytesPerToken ?? null,
    }
  })
}
