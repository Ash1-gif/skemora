/**
 * FFN & Sparse Mixture-of-Experts Primitives (`src/modular/primitives/ffn.ts`):
 *   - `prim.mlp` (Dense / SwiGLU / GeGLU MLP)
 *   - `prim.moe` (Sparse / Shared+Routed / Fine-Grained MoE with real Top-K payload)
 */
import type { FlowStage } from '../../engine/semantic/flowSimulation'
import type { StageNarration } from '../../visualization/diagram/scene3dNarration'
import type { ComponentPrimitive } from './types'

export const MLP_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.mlp',
  category: 'ffn',
  displayName: 'Feed-Forward MLP (Dense / SwiGLU / GeGLU)',
  matchesEvidence(evidence, spec) {
    return Boolean(spec?.intermediate_size) || evidence.schedule.allTensors.some(t => /(?:gate_proj|up_proj|fc1|wi)\./.test(t.key))
  },
  atlasFlowIds({ spec }) {
    return spec.is_gated_mlp ? ['ffn_or_moe', 'ffn_gate_up', 'ffn_activation', 'ffn_down'] : ['ffn_or_moe', 'ffn_fc1', 'ffn_activation', 'ffn_fc2']
  },
  enrichFlowStage(stage, ctx): FlowStage {
    if (stage.id === 'ffn_activation') {
      return {
        ...stage,
        subtitle: `${ctx.spec.activation.toUpperCase()} (${ctx.spec.is_gated_mlp ? 'Gated GLU' : '2-Layer MLP'}, d_ff=${ctx.spec.intermediate_size.toLocaleString()})`,
      }
    }
    return stage
  },
}

export const MOE_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.moe',
  category: 'ffn',
  displayName: 'Mixture-of-Experts (Sparse / Shared+Routed)',
  matchesEvidence(evidence, spec) {
    return (
      Boolean(spec?.moe && spec.moe.num_experts > 1) ||
      Boolean(evidence.algebra.routedExperts && evidence.algebra.routedExperts > 1)
    )
  },
  atlasFlowIds() {
    return ['ffn_or_moe', 'moe_router', 'moe_experts']
  },
  enrichFlowStage(stage, ctx): FlowStage {
    if (!ctx.spec.moe) return stage
    const m = ctx.spec.moe
    if (stage.id === 'moe_router' || stage.id === 'moe_experts' || stage.id === 'ffn_or_moe') {
      return {
        ...stage,
        subtitle: `Top-${m.experts_per_tok} of ${m.num_experts} routed${m.shared_experts ? ` + ${m.shared_experts} shared` : ''} (d_ff=${m.moe_intermediate_size.toLocaleString()})`,
        moeRouting:
          stage.moeRouting ?? {
            numExperts: m.num_experts,
            expertsPerTok: m.experts_per_tok,
            activeExperts: Array.from({ length: Math.min(8, m.experts_per_tok) }, (_, i) => (i * 17) % m.num_experts),
            gateWeights: Array.from({ length: Math.min(8, m.experts_per_tok) }, (_, i) =>
              Number((1 / (i + 1.5)).toFixed(2))
            ),
            sharedExperts: m.shared_experts,
            sharedIntermediateSize: m.shared_expert_intermediate_size ?? undefined,
          },
      }
    }
    return stage
  },
  narrate(stage, base, ctx): StageNarration {
    if (!ctx.spec.moe || (stage.id !== 'moe_router' && stage.id !== 'moe_experts')) return base
    const m = ctx.spec.moe
    const activePct = ((m.experts_per_tok / Math.max(1, m.num_experts)) * 100).toFixed(1)
    return {
      ...base,
      analogy: `Top-${m.experts_per_tok}/${m.num_experts} sparse routing activates only ${activePct}% of routed FFN experts per token${m.shared_experts ? ` plus ${m.shared_experts} always-on shared expert(s)` : ''}.`,
    }
  },
}
