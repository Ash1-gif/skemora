/**
 * Attention Foundation Primitives (`src/modular/primitives/attention.ts`):
 *   - `prim.attention` (MHA / GQA / MQA / Sliding Window / Cross-Attn + QK-Norm + RoPE)
 *   - `prim.mla` (DeepSeek Multi-Head Latent Attention + Decoupled RoPE)
 */
import type { FlowStage } from '../../engine/semantic/flowSimulation'
import type { StageNarration } from '../../visualization/diagram/scene3dNarration'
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
    const a = ctx.spec.attention
    if (!a) return base
    const ratio = a.num_kv_heads > 0 ? Math.max(1, Math.round(a.num_heads / a.num_kv_heads)) : 1
    const kvSaving = ratio > 1 ? Math.round((1 - 1 / ratio) * 100) : 0
    if (stage.id === 'qkv_proj' && ratio > 1) {
      const provenance = ctx.evidence.algebra.kvHeadsProvenance === 'config_json' ? 'config.json' : 'SafeTensors'
      return {
        ...base,
        analogy:
          base.analogy ??
          `${ratio}:1 GQA (${a.num_heads}Q / ${a.num_kv_heads}KV from ${provenance}) cuts KV cache footprint by ${kvSaving}%.`,
      }
    }
    if (stage.id === 'attn_scores_softmax' && a.attn_logit_softcapping) {
      return {
        ...base,
        analogy:
          base.analogy ??
          `Soft-caps pre-softmax attention logits with ${a.attn_logit_softcapping} * tanh(scores / ${a.attn_logit_softcapping}) to prevent logit spikes.`,
        legend: [
          ...base.legend,
          { role: 'act', text: `attn_logit_softcapping=${a.attn_logit_softcapping} (bounded logits)` },
        ],
      }
    }
    if (stage.id === 'rope' && ctx.spec.rope_theta) {
      return {
        ...base,
        legend: [
          ...base.legend,
          { role: 'act', text: `RoPE theta=${ctx.spec.rope_theta.toLocaleString()} · ctx=${ctx.spec.context_length.toLocaleString()}` },
        ],
      }
    }
    return base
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
    if (stage.id !== 'mla_latent_proj') return base
    const mla = ctx.spec.attention?.mla
    if (!mla) return base
    return {
      ...base,
      analogy: `Joint KV compression stores ${mla.kv_lora_rank + mla.qk_rope_head_dim} dims/layer instead of 2 x ${ctx.spec.attention.num_heads} x ${mla.v_head_dim}, shrinking KV cache across ${ctx.spec.num_layers} layers.`,
    }
  },
}
