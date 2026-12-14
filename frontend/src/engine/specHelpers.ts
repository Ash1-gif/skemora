/**
 * Pure, dependency-light ArchSpec runtime helpers (`src/engine/specHelpers.ts`).
 * Decoupled from `domains/classifier` (`694 kB` JSONs) and `models/registry` (`172 kB` JSONs)
 * so UI components, semantic layout, and API pipeline avoid eager legacy bundle bloat.
 */
import type { MetadataCoverage, TensorInfo } from '../graph/types'
import type { DomainFamilyId } from './domains/types'
import { completeTable, deltaAt, deltaParams, tableAt } from './families/qwen'
import type { ArchSpec, SpecVerificationIssue, SpecVerificationResult } from './spec'

export { completeTable, deltaAt, deltaParams, tableAt }

const LOCAL_DTYPE_BYTES: Record<string, number> = {
  BF16: 2,
  F16: 2,
  F32: 4,
  F64: 8,
  I8: 1,
  U8: 1,
  I16: 2,
  U16: 2,
  I32: 4,
  U32: 4,
  I64: 8,
  U64: 8,
  BOOL: 1,
  F8_E4M3: 1,
  F8_E5M2: 1,
}

export function usesRope(spec: ArchSpec, layer: number): boolean {
  return !deltaAt(spec, layer) && spec.positional === 'rope' && spec.rope_layers?.[layer] !== false
}

export function isLayerMoe(spec: ArchSpec, layerIndex: number): boolean {
  if (!spec.moe) return false
  if (layerIndex < (spec.moe.dense_layers ?? 0)) return false
  if (spec.moe.mlp_only_layers && spec.moe.mlp_only_layers.includes(layerIndex)) return false
  const step = spec.moe.decoder_sparse_step ?? 1
  if (step > 1 && (layerIndex + 1) % step !== 0) return false
  return true
}

export function computeKvCachePerTokenBytes(s: ArchSpec, dtypeBytes = 2): number {
  if (s.modality === 'vision' || s.modality === 'encoder_only') return 0
  const a = s.attention
  const perLayer = a.mla
    ? a.mla.kv_lora_rank + a.mla.qk_rope_head_dim
    : 2 * a.num_kv_heads * a.head_dim
  if (s.modality === 'encoder_decoder' && s.encoder_decoder) {
    return s.encoder_decoder.decoder_layers * 2 * s.encoder_decoder.decoder_kv_heads * a.head_dim * dtypeBytes
  }
  const recurrent = s.delta ? s.layer_types?.filter(t => t === 'linear_attention').length ?? 0 : 0
  return (s.num_layers - recurrent) * perLayer * dtypeBytes
}

export function buildKvCacheNote(
  s: ArchSpec,
  dtypeBytes: number,
  dtypeName: string | null,
  assumed: boolean
): string | null {
  if (s.modality === 'vision' || s.modality === 'encoder_only') return null
  const parts: string[] = [
    assumed ? 'FP16/BF16 (2B/elem) assumed' : `${dtypeName ?? 'Checkpoint'} (${dtypeBytes}B/elem)`,
  ]
  if (s.modality === 'encoder_decoder') {
    parts.push('Decoder self-attention KV (excludes static encoder cross-attention memory)')
  }
  if (s.attention.mla) {
    parts.push(`MLA latent (${s.attention.mla.kv_lora_rank} + ${s.attention.mla.qk_rope_head_dim} dims/layer)`)
  }
  if (s.delta) parts.push('Attention KV only, excludes recurrent and indexer state')
  if (s.attention.sliding_window) {
    parts.push(
      s.attention.sliding_pattern
        ? `Sliding window ${s.attention.sliding_window} tokens (${s.attention.sliding_pattern})`
        : `Sliding window capped at ${s.attention.sliding_window} tokens`
    )
  }
  return parts.join(' · ')
}

export function verifySpecAgainstTensors(
  spec: ArchSpec,
  tensors: TensorInfo[],
  coverage?: MetadataCoverage
): SpecVerificationResult {
  if (!tensors || tensors.length === 0) {
    const res: SpecVerificationResult = {
      status: 'unverified',
      verified_params: null,
      issues: [],
    }
    spec.verification = res
    return res
  }

  const issues: SpecVerificationIssue[] = []
  let verifiedParams = 0
  let hasVerifiedTensor = false
  for (const t of tensors) {
    if (t.category === 'quant_scale') continue
    if (t.is_verified_shape && t.numel !== null && t.numel !== undefined) {
      verifiedParams += t.numel
      hasVerifiedTensor = true
    }
  }

  const verifiedTotal = hasVerifiedTensor ? verifiedParams : null
  const completeCheckpoint = coverage ? coverage.shardsNotInspected === 0 : true

  if (spec.modality === 'structural') {
    spec.verified_params = verifiedTotal
    spec.total_params = verifiedTotal ?? spec.total_params
    spec.active_params = verifiedTotal ?? spec.active_params
    spec.param_source = verifiedTotal != null ? (completeCheckpoint ? 'safetensors' : 'partial') : spec.param_source
    spec.verification = {
      status: verifiedTotal != null ? (completeCheckpoint ? 'verified' : 'partial') : 'unverified',
      verified_params: verifiedTotal,
      issues: [],
    }
    return spec.verification
  }

  if (spec.modality !== 'vision') {
    if (spec.modality !== 'encoder_only' || spec.encoder_head_type === 'masked_lm') {
      const hasLmHead =
        spec.modality === 'encoder_only'
          ? tensors.some(
              t =>
                t.module === 'lm_head' &&
                t.name.endsWith('.weight') &&
                Array.isArray(t.shape) &&
                t.shape.length === 2 &&
                t.shape[0] === spec.vocab_size
            )
          : tensors.some(
              t =>
                t.module === 'lm_head' ||
                t.name === 'lm_head.weight' ||
                t.name === 'language_model.lm_head.weight'
            )
      if (hasLmHead) {
        spec.tied_embeddings = false
      } else if (completeCheckpoint) {
        spec.tied_embeddings = true
      }
    }

    const kvSample = tensors.find(
      t =>
        t.dtype &&
        (t.module === 'k_proj' ||
          t.module === 'attention_kv_a' ||
          t.module === 'attention_qkv_fused' ||
          t.module === 'q_proj')
    )
    if (kvSample?.dtype && LOCAL_DTYPE_BYTES[kvSample.dtype]) {
      const b = LOCAL_DTYPE_BYTES[kvSample.dtype]
      spec.kv_cache_dtype = kvSample.dtype
      spec.kv_cache_dtype_assumed = false
      spec.kv_cache_per_token_bytes = computeKvCachePerTokenBytes(spec, b)
      spec.kv_cache_note = buildKvCacheNote(spec, b, kvSample.dtype, false)
    }

    const qNorm = tensors.find(t => t.module === 'q_norm' && t.shape && t.shape.length > 0)
    if (qNorm && qNorm.shape) {
      spec.attention.qk_norm = true
      spec.attention.qk_norm_per_head = qNorm.shape[0] === spec.attention.head_dim
    }
    const oProjBias = tensors.find(t => t.module === 'o_proj' && t.name.endsWith('.bias'))
    if (oProjBias) {
      spec.attention.o_proj_bias = true
    } else if (completeCheckpoint && tensors.some(t => t.module === 'o_proj')) {
      spec.attention.o_proj_bias = false
    }
  }

  if (spec.vision) {
    const v = spec.vision
    const patchEmbed = tensors.find(
      t => t.module === 'vision_patch_embed' && t.name.endsWith('.weight') && Array.isArray(t.shape)
    )
    if (patchEmbed && patchEmbed.shape) {
      const s = patchEmbed.shape
      if (v.patch_embed_kind === 'conv2d' || v.patch_embed_kind === 'linear') {
        const flatDim = v.patch_size !== null ? v.num_channels * v.patch_size * v.patch_size : null
        const isLinearMatch =
          s.length === 2 &&
          s[0] === v.hidden_size &&
          (flatDim === null || s[1] === flatDim)
        if (isLinearMatch) {
          v.patch_embed_kind = 'linear'
        } else {
          const ok =
            v.patch_embed_kind === 'conv2d' &&
            s.length === 4 &&
            s[0] === v.hidden_size &&
            (v.patch_size === null || (s[2] === v.patch_size && s[3] === v.patch_size))
          if (!ok) {
            issues.push({
              code: 'patch_embed_shape',
              severity: 'mismatch',
              tensorName: patchEmbed.name,
              message: `Vision patch_embed shape [${s.join(', ')}] does not match config [D_v=${v.hidden_size}, C=${v.num_channels}, P=${v.patch_size}]`,
            })
          }
        }
      } else if (v.patch_embed_kind === 'conv3d') {
        const ok =
          s.length === 5 &&
          s[0] === v.hidden_size &&
          (v.temporal_patch_size === null || s[2] === v.temporal_patch_size) &&
          (v.patch_size === null || (s[3] === v.patch_size && s[4] === v.patch_size))
        if (!ok) {
          issues.push({
            code: 'patch_embed_shape',
            severity: 'mismatch',
            tensorName: patchEmbed.name,
            message: `Vision Conv3d patch_embed shape [${s.join(', ')}] does not match config [D_v=${v.hidden_size}, T_p=${v.temporal_patch_size}, P=${v.patch_size}]`,
          })
        }
      }
    }

    const hasClsTensor = tensors.some(t => t.module === 'vision_cls_token')
    const hasVisionTensors = tensors.some(t => t.component === 'vision' || t.module.startsWith('vision_'))
    if (hasClsTensor) {
      v.has_cls_token = true
    } else if (completeCheckpoint && hasVisionTensors) {
      v.has_cls_token = false
    }
    const posEmbed = tensors.find(t => t.module === 'vision_pos_embed' && Array.isArray(t.shape) && t.shape.length === 2)
    if (
      posEmbed?.shape &&
      posEmbed.shape[1] === v.hidden_size &&
      v.positional === 'learned_abs' &&
      spec.metadata_note?.includes('SiglipVisionConfig defaults')
    ) {
      const nPos = posEmbed.shape[0]
      const extra = (v.has_cls_token ? 1 : 0) + v.num_register_tokens
      if (nPos > extra) {
        v.num_patches = nPos - extra
        v.num_vision_tokens = nPos
        if (v.image_size === 224 && v.num_patches !== 196) {
          v.image_size = null
        }
      }
    }
    if (v.num_patches !== null) {
      v.num_vision_tokens = (v.has_cls_token ? 1 : 0) + v.num_register_tokens + v.num_patches
    }

    const qkvFused = tensors.find(t => t.module === 'vision_qkv_fused' && t.name.endsWith('.weight') && Array.isArray(t.shape))
    if (qkvFused?.shape && qkvFused.shape[0] === 3 * v.hidden_size) {
      v.attention.qkv_fused = true
    }
    if (tensors.some(t => t.module === 'vision_gate_proj')) {
      v.mlp_type = 'swiglu'
    }
  }

  if (spec.projector && spec.projector.kind !== 'none') {
    const p = spec.projector
    const isProjWeight = (t: TensorInfo, ...modules: string[]) =>
      modules.includes(t.module) &&
      (t.name.endsWith('.weight') || t.name.endsWith('mm_input_projection_weight')) &&
      Array.isArray(t.shape) &&
      t.shape.length === 2

    if (p.kind === 'pixtral_patch_merger') {
      const mergerWeight = tensors.find(t => isProjWeight(t, 'projector_merger'))
      if (mergerWeight?.shape) {
        const [outDim, inDim] = mergerWeight.shape
        if (inDim !== p.in_dim && outDim !== p.in_dim) {
          issues.push({
            code: 'projector_in_dim',
            severity: 'mismatch',
            tensorName: mergerWeight.name,
            message: `Projector weight shape [${outDim}, ${inDim}] does not match expected in_dim=${p.in_dim}`,
          })
        }
      }
      const l1Weight = tensors.find(t => isProjWeight(t, 'projector_linear1'))
      const l2Weight = tensors.find(t => isProjWeight(t, 'projector_linear2'))
      if (l1Weight?.shape) {
        const [d0, d1] = l1Weight.shape
        const expectedIn = spec.vision?.hidden_size
        const matchesOut = d0 === p.out_dim || d1 === p.out_dim
        const matchesIn = !expectedIn || d0 === expectedIn || d1 === expectedIn
        if (!matchesOut || !matchesIn) {
          issues.push({
            code: 'projector_out_dim',
            severity: 'mismatch',
            tensorName: l1Weight.name,
            message: `Projector linear_1 weight shape [${d0}, ${d1}] does not match expected [${p.out_dim}, ${expectedIn ?? '?'}]`,
          })
        }
      }
      if (l2Weight?.shape) {
        const [d0, d1] = l2Weight.shape
        if (d0 !== p.out_dim && d1 !== p.out_dim) {
          issues.push({
            code: 'projector_out_dim',
            severity: 'mismatch',
            tensorName: l2Weight.name,
            message: `Projector output weight shape [${d0}, ${d1}] does not match expected out_dim=${p.out_dim}`,
          })
        }
      }
      if (!l1Weight && !l2Weight && mergerWeight?.shape) {
        const [d0, d1] = mergerWeight.shape
        if (d0 !== p.out_dim && d1 !== p.out_dim) {
          issues.push({
            code: 'projector_out_dim',
            severity: 'mismatch',
            tensorName: mergerWeight.name,
            message: `Projector output weight shape [${d0}, ${d1}] does not match expected out_dim=${p.out_dim}`,
          })
        }
      }
    } else {
      const firstLinear = tensors.find(t =>
        isProjWeight(t, 'projector_linear1', 'projector_linear', 'projector_merger')
      )
      if (firstLinear?.shape) {
        const [outDim, inDim] = firstLinear.shape
        if (inDim !== p.in_dim && outDim !== p.in_dim) {
          issues.push({
            code: 'projector_in_dim',
            severity: 'mismatch',
            tensorName: firstLinear.name,
            message: `Projector weight shape [${outDim}, ${inDim}] does not match expected in_dim=${p.in_dim}`,
          })
        }
      }
      const lastLinear = tensors.find(t =>
        isProjWeight(t, 'projector_linear2', 'projector_linear', 'projector_merger')
      )
      if (lastLinear?.shape) {
        const [d0, d1] = lastLinear.shape
        if (d0 !== p.out_dim && d1 !== p.out_dim) {
          issues.push({
            code: 'projector_out_dim',
            severity: 'mismatch',
            tensorName: lastLinear.name,
            message: `Projector output weight shape [${d0}, ${d1}] does not match expected out_dim=${p.out_dim}`,
          })
        }
      }
    }
  }

  const hasMismatch = issues.some(i => i.severity === 'mismatch')
  const isPartial = !completeCheckpoint || verifiedTotal === null
  const status: SpecVerificationResult['status'] = hasMismatch
    ? 'mismatch'
    : isPartial
      ? 'partial'
      : 'verified'

  spec.verified_params = verifiedTotal
  spec.estimated_params = spec.total_params
  spec.param_source = isPartial
    ? verifiedTotal !== null
      ? 'partial'
      : 'config_estimate'
    : 'safetensors'

  const result: SpecVerificationResult = {
    status,
    verified_params: verifiedTotal,
    issues,
  }
  spec.verification = result
  return result
}

export type TraitCategory =
  | 'attention'
  | 'ffn'
  | 'norm'
  | 'position'
  | 'vae'
  | 'ssm'
  | 'head'
  | 'conditioning'

export interface TraitInsight {
  traitId: string
  category: TraitCategory
  title: string
  metricBadge: string
  contrastSummary: string
  formula: string
  metrics: Record<string, string | number>
}

export interface CustomStageDelta {
  label?: string
  badge?: string
  formula?: string
  summary?: string
  callout?: string
}

export interface CustomArchitectureSpec {
  archKey: string
  displayName: string
  family: DomainFamilyId
  paperOrFamily: string
  architectureSummary: string
  distinctiveMechanisms: string[]
  accentColor?: string
  stageDeltas?: Record<string, CustomStageDelta>
  liveExplanationFocus?: string
  isCustomCurated: boolean
}

export interface CustomModelBlueprint {
  slug: string
  repoIds: string[]
  archKey: string
  family: DomainFamilyId
  displayName: string
  paperOrFamily: string
  summary: string
  mechanisms: string[]
  traits?: string[]
  defaultDims?: Record<string, any>
  diagram2d?: {
    inputLabel?: string
    outputLabel?: string
    leftCallouts?: Array<{ title: string; detail: string }>
    rightCallouts?: Array<{ title: string; detail: string }>
    stageOverrides?: Record<string, Record<string, any>>
    stages?: Array<Record<string, any>>
  }
  atlas3d?: {
    layoutStyle?: 'vertical_spine' | 'hourglass_unet' | 'dual_branch_vlm' | 'flow_trajectory' | 'codec_cascade'
    stages?: Array<Record<string, any>>
  }
  liveExplanation?: {
    tourTitle?: string
    focusSummary?: string
    stageNarrations?: Record<string, any>
  }
}
