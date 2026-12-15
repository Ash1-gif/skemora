/**
 * Attention Foundation Primitives (`src/modular/primitives/attention.ts`):
 *   - `prim.attention` (MHA / GQA / MQA / Sliding Window / Cross-Attn + QK-Norm + RoPE)
 *   - `prim.mla` (DeepSeek Multi-Head Latent Attention + Decoupled RoPE)
 */
import type { FlowStage } from '../../engine/semantic/flowSimulation'
import type { StageNarration } from '../../visualization/diagram/scene3dNarration'
import { attentionBlock } from '../blocks/attention'
import { mlaBlock } from '../blocks/mla'
import type { ComponentPrimitive } from './types'

const ATTN_STAGE_IDS = new Set([
  'attention',
  'qkv_proj',
  'qk_norm',
  'rope',
  'attn_scores_softmax',
  'attn_context',
  'o_proj',
])

const MLA_STAGE_IDS = new Set([
  'attention',
  'mla_latent_proj',
  'mla_up_proj',
  'rope',
  'attn_scores_softmax',
  'attn_context',
  'o_proj',
])

export const ATTENTION_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.attention',
  category: 'attention',
  displayName: 'Multi-Head / Grouped-Query Attention (GQA/MQA/Sliding)',
  matchesEvidence(evidence, spec) {
    if (spec?.attention && spec.attention.kind !== 'MLA') return true
    return evidence.schedule.allTensors.some(t => /(?:self_attn\.q_proj|qkv_proj|SelfAttention\.q)/.test(t.key))
  },
  atlasFlowIds({ spec }) {
    const out = ['attention', 'qkv_proj', 'attn_scores_softmax', 'attn_context', 'o_proj']
    if (spec.attention?.qk_norm) out.push('qk_norm')
    if (spec.positional === 'rope') out.push('rope')
    return out
  },
  enrichFlowStage(stage, ctx): FlowStage {
    if (!ATTN_STAGE_IDS.has(stage.id)) return stage
    const a = ctx.spec.attention
    if (!a) return stage
    const groupRatio = a.num_kv_heads > 0 ? Math.max(1, Math.round(a.num_heads / a.num_kv_heads)) : 1
    if (stage.id === 'qkv_proj' && groupRatio > 1) {
      return {
        ...stage,
        subtitle: `${a.num_heads}Q : ${a.num_kv_heads}KV (${groupRatio}:1 GQA, d_h=${a.head_dim})${a.qk_norm ? ' + QK-Norm' : ''}`,
      }
    }
    return stage
  },
  narrate(stage, base, ctx): StageNarration {
    if (!ATTN_STAGE_IDS.has(stage.id)) return base
    const detected = attentionBlock.detect({ spec: ctx.spec, layerIdx: ctx.layer })
    if (!detected) return base
    return (
      attentionBlock.narrateStage?.(detected, stage, {
        spec: ctx.spec,
        tokens: ctx.tokens,
        grid: null,
        layer: ctx.layer,
        visionLayer: ctx.visionLayer,
      }) ?? base
    )
  },
}

export const MLA_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.mla',
  category: 'attention',
  displayName: 'Multi-Head Latent Attention (MLA + Decoupled RoPE)',
  matchesEvidence(evidence, spec) {
    if (spec?.attention?.kind === 'MLA') return true
    return evidence.schedule.allTensors.some(t => /kv_a_proj_with_mqa/i.test(t.key))
  },
  atlasFlowIds() {
    return Array.from(MLA_STAGE_IDS)
  },
  enrichFlowStage(stage, ctx): FlowStage {
    if (!MLA_STAGE_IDS.has(stage.id)) return stage
    const mla = ctx.spec.attention?.mla
    if (!mla) return stage
    if (stage.id === 'mla_latent_proj') {
      return {
        ...stage,
        subtitle: `Down-project KV -> c_KV (${mla.kv_lora_rank} dims) + k_rope (${mla.qk_rope_head_dim} dims)`,
      }
    }
    return stage
  },
  narrate(stage, base, ctx): StageNarration {
    const detected = mlaBlock.detect({ spec: ctx.spec, layerIdx: ctx.layer })
    if (!detected) return base
    return (
      mlaBlock.narrateStage?.(detected, stage, {
        spec: ctx.spec,
        tokens: ctx.tokens,
        grid: null,
        layer: ctx.layer,
        visionLayer: ctx.visionLayer,
      }) ?? base
    )
  },
}
