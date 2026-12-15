import { isLayerMoe, type ArchSpec } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface MoeDetectedSpec {
  numExperts: number
  expertsPerTok: number
  moeIntermediateSize: number
  sharedExperts: number
  sharedExpertIntermediateSize: number | null
  denseLayers: number
  hiddenSize: number
  activationName: string
  gated: boolean
}

export function detectMoe(ctx: BlockDetectContext): MoeDetectedSpec | null {
  const { spec, layerIdx } = ctx
  if (!spec.moe || spec.moe.num_experts <= 1) return null
  if (layerIdx !== undefined && !isLayerMoe(spec, layerIdx)) {
    return null
  }
  const moe = spec.moe
  return {
    numExperts: moe.num_experts,
    expertsPerTok: moe.experts_per_tok,
    moeIntermediateSize: moe.moe_intermediate_size || spec.intermediate_size,
    sharedExperts: moe.shared_experts ?? 0,
    sharedExpertIntermediateSize: moe.shared_expert_intermediate_size ?? null,
    denseLayers: moe.dense_layers ?? 0,
    hiddenSize: spec.hidden_size,
    activationName: spec.activation,
    gated: spec.is_gated_mlp !== false,
  }
}

export function computeMoeSparsityStats(detected: MoeDetectedSpec): {
  activeFractionPct: string
  routedPerToken: number
  sharedPerToken: number
  multiplierLabel: string
} {
  const pct = (detected.expertsPerTok / Math.max(1, detected.numExperts)) * 100
  const activeFractionPct = pct < 1 ? pct.toFixed(1) : pct.toFixed(0)
  return {
    activeFractionPct,
    routedPerToken: detected.expertsPerTok,
    sharedPerToken: detected.sharedExperts,
    multiplierLabel: `Top-${detected.expertsPerTok}/${detected.numExperts}${detected.sharedExperts > 0 ? ` + ${detected.sharedExperts} shared` : ''}`,
  }
}

export function isMoeWarmupDenseLayer(spec: ArchSpec, layerIdx: number): boolean {
  return Boolean(spec.moe && spec.moe.num_experts > 1 && !isLayerMoe(spec, layerIdx))
}
