import type { SemanticNode } from '../../../engine/semantic/types'
import type { Block2DContext } from '../types'
import type { MoeDetectedSpec } from './detect'

/**
 * Builds the complete Preset 1/2/3 SemanticNode subtree for a Mixture-of-Experts FFN block.
 */
export function buildMoe2D(detected: MoeDetectedSpec, ctx: Block2DContext): SemanticNode {
  const { spec, layerIdx: L, component: comp, idPrefix, hiddenSize: h, helpers } = ctx
  const { tref, findAny, moeByLayer, resolveParamInfo, linearShapeStr, getShapeStr } = helpers

  const m = spec.moe!
  const routerTs = findAny('moe_router', comp)
  const layerMoeTs = moeByLayer ? moeByLayer() : []
  const expertTs = layerMoeTs.length
    ? layerMoeTs.filter(t => t.expert !== null || t.module.startsWith('moe_expert'))
    : findAny('moe_expert', comp)
  const sharedTs = layerMoeTs.length
    ? layerMoeTs.filter(t => t.module.startsWith('moe_shared'))
    : findAny('moe_shared', comp)

  const numExperts = detected.numExperts
  const topK = detected.expertsPerTok
  const moeI = m.moe_intermediate_size
  const isGated = spec.is_gated_mlp !== false
  const perExpertEst = isGated ? 3 * h * moeI : 2 * h * moeI
  const sharedInter = m.shared_expert_intermediate_size
    ? m.shared_expert_intermediate_size
    : m.shared_experts
      ? moeI * m.shared_experts
      : 0
  const sharedEst = sharedInter > 0 ? (isGated ? 3 * h * sharedInter : 2 * h * sharedInter) : 0

  const actRaw = (spec.activation || 'silu').toLowerCase()
  const actName = actRaw.includes('gelu') ? 'GELU' : 'SiLU'
  const actBadge = actName.toUpperCase()
  const expertGateTs = expertTs.filter(t => t.module === 'moe_expert_gate' || t.module === 'moe_expert_gate_up_fused')
  const expertDownTs = expertTs.filter(t => t.module === 'moe_expert_down')

  const moeChildren: SemanticNode[] = [
    {
      id: `${idPrefix}_router`,
      kind: 'moe_router',
      label: `Gating Router (Top-${topK} of ${numExperts})`,
      sublabel: `${h} → ${numExperts} routing`,
      badge: 'ROUTER',
      layerIndex: L,
      component: 'text',
      tensors: routerTs.map(tref),
      ...resolveParamInfo(routerTs, h * numExperts),
      in_dim: h,
      out_dim: numExperts,
      shape_str: linearShapeStr(routerTs, h, numExperts),
      dtype: routerTs[0]?.dtype || null,
      is_expandable: false,
      default_detail_level: 2,
      description: 'Computes gating scores to route each token to top-k active experts.',
      evidence: routerTs[0]?.name || `model.layers.${L}.mlp.gate.weight`,
    },
    {
      id: `${idPrefix}_routed_experts`,
      kind: 'moe_expert_group',
      label: `${numExperts} Routed Experts`,
      sublabel: `${topK} active per token · ${isGated ? 'SwiGLU' : 'MLP'} [${moeI}]`,
      badge: 'EXPERTS',
      layerIndex: L,
      component: 'text',
      tensors: expertTs.map(tref),
      ...resolveParamInfo(expertTs, numExperts * perExpertEst),
      in_dim: h,
      out_dim: moeI,
      shape_str: expertTs[0]?.shape ? getShapeStr(expertTs[0].shape) : `[${numExperts} × ${moeI} × ${h}]`,
      is_expandable: true,
      default_detail_level: 2,
      description: 'Sparse pool of routed experts; only top-k execute per token.',
    },
    {
      id: `${idPrefix}_moe_expert_gate_up`,
      kind: 'gate_proj',
      label: isGated ? `Active Gate & Up (${topK}× experts)` : `Active Up Proj (${topK}× experts)`,
      sublabel: `${topK}× [${h} → ${moeI}]`,
      badge: 'LINEAR',
      layerIndex: L,
      component: 'text',
      tensors: expertGateTs.map(tref),
      ...resolveParamInfo(expertGateTs, topK * (isGated ? 2 : 1) * h * moeI),
      in_dim: h,
      out_dim: moeI,
      shape_str: `[${topK}, ${h} → ${moeI}]`,
      is_expandable: false,
      default_detail_level: 3,
      description: `Only the ${topK} router-selected experts execute input projections per token.`,
    },
    {
      id: `${idPrefix}_moe_expert_act`,
      kind: 'act_op',
      label: isGated ? `${actName} Gate ⊙ Up` : `${actName} Activation`,
      sublabel: `[${topK}, S, ${moeI}] elementwise`,
      badge: actBadge,
      layerIndex: L,
      component: 'text',
      is_expandable: false,
      default_detail_level: 3,
      description: isGated
        ? `Applies ${actName} to the gate slice and multiplies element-wise with the up branch inside each active expert.`
        : `Applies ${actName} nonlinearity inside each active expert.`,
    },
    {
      id: `${idPrefix}_moe_expert_down`,
      kind: 'down_proj',
      label: `Active Expert Down (${topK}× experts)`,
      sublabel: `${topK}× [${moeI} → ${h}]`,
      badge: 'LINEAR',
      layerIndex: L,
      component: 'text',
      tensors: expertDownTs.map(tref),
      ...resolveParamInfo(expertDownTs, topK * moeI * h),
      in_dim: moeI,
      out_dim: h,
      shape_str: `[${topK}, ${moeI} → ${h}]`,
      is_expandable: false,
      default_detail_level: 3,
      description: `Projects each active expert hidden state back down to hidden dimension ${h}.`,
    },
    {
      id: `${idPrefix}_moe_combine`,
      kind: 'moe_expert',
      label: `Gate-Weighted Combine`,
      sublabel: m.shared_experts > 0 ? `Σ Top-${topK} g_e·E_e(x) + Shared(x)` : `Σ Top-${topK} g_e·E_e(x)`,
      badge: 'SUM',
      layerIndex: L,
      component: 'text',
      is_expandable: false,
      default_detail_level: 3,
      description: 'Combines the top-k expert outputs using softmax router weights.',
    },
  ]

  if (m.shared_experts > 0 || sharedTs.length > 0) {
    moeChildren.push({
      id: `${idPrefix}_shared_experts`,
      kind: 'moe_shared',
      label: 'Shared Experts (Always Active)',
      sublabel: sharedInter > 0 ? `Dense pathway [I=${sharedInter}]` : 'Always-on dense pathway',
      badge: 'SHARED',
      layerIndex: L,
      component: 'text',
      tensors: sharedTs.map(tref),
      ...resolveParamInfo(sharedTs, sharedEst || null),
      shape_str: sharedTs[0]?.shape ? getShapeStr(sharedTs[0].shape) : sharedInter > 0 ? `[${sharedInter} × ${h}]` : null,
      is_expandable: false,
      default_detail_level: 2,
      description: 'Always-active shared expert branch running alongside sparse routed experts.',
      evidence: sharedTs[0]?.name || `model.layers.${L}.mlp.shared_experts`,
    })
  }

  const allMoeTs = [...routerTs, ...expertTs, ...sharedTs]
  const totalMoeEst = h * numExperts + numExperts * perExpertEst + sharedEst

  return {
    id: `${idPrefix}_moe`,
    kind: 'moe',
    label: 'MoE',
    sublabel: `${numExperts} experts (top-${topK} active)`,
    badge: 'MOE',
    layerIndex: L,
    component: comp,
    tensors: allMoeTs.map(tref),
    ...resolveParamInfo(allMoeTs, totalMoeEst),
    in_dim: h,
    out_dim: h,
    is_expandable: true,
    default_detail_level: 1,
    children: moeChildren,
    description: `Sparse Mixture-of-Experts layer (${numExperts} routed, top-${topK}${m.shared_experts ? `, +${m.shared_experts} shared` : ''}).`,
    evidence: routerTs[0]?.name || `model.layers.${L}.mlp`,
  }
}
