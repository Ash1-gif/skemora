/**
 * Sequence Mixer / SSM Primitives (`src/modular/primitives/ssm.ts`):
 *   - `prim.mamba` (Mamba-1 / Mamba-2 selective state-space scan)
 *   - `prim.gated_deltanet` (Gated DeltaNet + short depthwise Conv1d)
 *   - `prim.rwkv` (RWKV Time-Mix / WKV recurrence)
 */
import type { ComponentPrimitive } from './types'

export const MAMBA_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.mamba',
  category: 'ssm',
  displayName: 'Selective State-Space Model (Mamba / Mamba-2)',
  matchesEvidence(evidence) {
    return (
      String(evidence.rawConfig?.model_type ?? '').toLowerCase().includes('mamba') ||
      String(evidence.rawConfig?.model_type ?? '').toLowerCase() === 'jamba' ||
      evidence.schedule.allTensors.some(t => /(?:^|\.)(?:mixer\.(?:in_proj|A_log|dt_bias)|mamba\.)/i.test(t.key))
    )
  },
  atlasFlowIds() {
    return ['attention', 'qkv_proj', 'o_proj']
  },
  enrichFlowStage(stage) {
    if (stage.id === 'attention' || stage.id === 'qkv_proj') {
      return {
        ...stage,
        richMeta: stage.richMeta ? { ...stage.richMeta, visualKind: 'ssm_scan' } : undefined,
      }
    }
    return stage
  },
}

export const GATED_DELTANET_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.gated_deltanet',
  category: 'ssm',
  displayName: 'Gated DeltaNet Linear Attention + Short Conv',
  matchesEvidence(evidence, spec) {
    return (
      Boolean(spec?.delta) ||
      evidence.schedule.allTensors.some(t => /linear_attn\./i.test(t.key))
    )
  },
  atlasFlowIds() {
    return ['attention', 'qkv_proj', 'o_proj']
  },
  enrichFlowStage(stage, ctx) {
    if ((stage.id === 'attention' || stage.id === 'qkv_proj') && ctx.spec.delta) {
      return {
        ...stage,
        subtitle: `Gated DeltaNet (${ctx.spec.delta.keyHeads}K / ${ctx.spec.delta.valueHeads}V, conv k=${ctx.spec.delta.kernel})`,
        richMeta: stage.richMeta ? { ...stage.richMeta, visualKind: 'ssm_scan' } : undefined,
      }
    }
    return stage
  },
}

export const RWKV_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.rwkv',
  category: 'ssm',
  displayName: 'RWKV Linear-Time WKV Recurrence',
  matchesEvidence(evidence) {
    return String(evidence.rawConfig?.model_type ?? '').toLowerCase().includes('rwkv')
  },
  atlasFlowIds() {
    return ['attention', 'qkv_proj', 'o_proj']
  },
  enrichFlowStage(stage) {
    if (stage.id === 'attention') {
      return {
        ...stage,
        richMeta: stage.richMeta ? { ...stage.richMeta, visualKind: 'ssm_scan' } : undefined,
      }
    }
    return stage
  },
}
