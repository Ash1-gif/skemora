/**
 * Layer 0 Feed-Forward & Mixture-of-Experts Atomic Traits (`src/traits/ffn.ts`):
 * ffn.dense_mlp, ffn.swiglu, ffn.geglu, ffn.moe_sparse, ffn.moe_shared_routed, ffn.moe_fine_grained.
 */
import type { AtomicTrait, GraphEdge, GraphNode, TensorPatternSpec, TraitContext } from '../core/ir'
import {
  claimAnyMatchingTensors,
  deriveFfnTensorStats,
  fmtDimList,
  mkBeat,
  mkPresetSubgraph,
  toClaimedRefs,
} from './helpers'

function makeFfnTrait(spec: {
  id: string
  displayName: string
  mode: 'dense' | 'swiglu' | 'geglu' | 'moe_sparse' | 'moe_shared' | 'moe_fine'
  importanceWeight: 1 | 2 | 3
  formulaLatex: string
  tensorPatterns: TensorPatternSpec
}): AtomicTrait {
  const isMoe = spec.mode.startsWith('moe')
  return {
    id: spec.id,
    category: 'ffn',
    displayName: spec.displayName,
    importanceWeight: spec.importanceWeight,
    tensorPatterns: spec.tensorPatterns,
    claimTensors(tensors) {
      return claimAnyMatchingTensors(
        tensors,
        [...spec.tensorPatterns.requiredPatterns, ...(spec.tensorPatterns.optionalPatterns ?? [])],
        spec.tensorPatterns.forbiddenPatterns ?? []
      )
    },
    extractMetrics(ctx) {
      const s = deriveFfnTensorStats(ctx.matchedTensors)
      return {
        dModel: s.dModel,
        intermediateSize: s.intermediate,
        expansionRatio: s.expansionRatio,
        routedExperts: s.routedExperts || null,
        sharedExperts: s.hasSharedExpert ? 1 : 0,
        hasSharedExpert: s.hasSharedExpert,
        hasBias: s.hasBias,
        hasFp8: s.hasFp8,
      }
    },
    buildSubgraph(ctx: TraitContext) {
      const s = deriveFfnTensorStats(ctx.matchedTensors)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const claimed = toClaimedRefs(ctx.matchedTensors)
      const expLabel = isMoe
        ? `${s.routedExperts || 'N'} routed${s.hasSharedExpert ? ' + shared' : ''}`
        : s.expansionRatio
          ? `${s.expansionRatio}x expansion`
          : `${claimed.length} tensors`

      const rootNode: GraphNode = {
        id: rootId,
        role: isMoe ? 'router' : 'ffn',
        label: spec.displayName,
        sublabel: expLabel,
        minPreset: 1,
        collapsible: true,
        tensorIn: s.dModel ? `[B, S, ${s.dModel}]` : '[B, S, D]',
        tensorOut: s.dModel ? `[B, S, ${s.dModel}]` : '[B, S, D]',
        formulaLatex: spec.formulaLatex,
        safeTensorPatterns: spec.tensorPatterns.requiredPatterns,
        claimedTensors: claimed,
        badges: [expLabel, ...(s.hasFp8 ? ['FP8'] : []), ...(s.hasBias ? ['Bias'] : [])],
      }

      const kids: GraphNode[] = []
      const edges: GraphEdge[] = []

      if (isMoe) {
        const router: GraphNode = {
          id: `${rootId}.router`,
          parentId: rootId,
          role: 'router',
          label: 'Token Gating Router (Softmax/Sigmoid)',
          sublabel: fmtDimList(s.router?.shape),
          minPreset: 2,
        }
        const routed: GraphNode = {
          id: `${rootId}.experts`,
          parentId: rootId,
          role: 'ffn',
          label: `${s.routedExperts || 'E'} Routed Expert SwiGLU MLPs`,
          sublabel: fmtDimList(s.gate?.shape ?? s.down?.shape),
          minPreset: 2,
        }
        const combine: GraphNode = {
          id: `${rootId}.combine`,
          parentId: rootId,
          role: 'activation',
          label: 'Top-K Weighted Combine',
          sublabel: 'Sum p_i * E_i(x)',
          minPreset: 3,
        }
        kids.push(router, routed, combine)
        edges.push(
          { id: `${rootId}.e_rr`, source: router.id, target: routed.id, kind: 'routing', minPreset: 2 },
          { id: `${rootId}.e_rc`, source: routed.id, target: combine.id, kind: 'data', minPreset: 3 }
        )
        if (s.hasSharedExpert) {
          const shared: GraphNode = {
            id: `${rootId}.shared`,
            parentId: rootId,
            role: 'ffn',
            label: 'Always-Active Shared Expert',
            sublabel: fmtDimList(s.shared?.shape),
            minPreset: 2,
          }
          kids.push(shared)
          edges.push({ id: `${rootId}.e_sc`, source: shared.id, target: combine.id, kind: 'residual', minPreset: 3 })
        }
      } else if (spec.mode === 'dense') {
        const fc1: GraphNode = { id: `${rootId}.fc1`, parentId: rootId, role: 'ffn', label: 'Up Projection (fc1)', sublabel: fmtDimList((s.up ?? s.gate)?.shape), minPreset: 2 }
        const act: GraphNode = { id: `${rootId}.act`, parentId: rootId, role: 'activation', label: 'Nonlinearity (GELU/ReLU)', minPreset: 3 }
        const fc2: GraphNode = { id: `${rootId}.fc2`, parentId: rootId, role: 'ffn', label: 'Down Projection (fc2)', sublabel: fmtDimList(s.down?.shape), minPreset: 2 }
        kids.push(fc1, act, fc2)
        edges.push(
          { id: `${rootId}.e1`, source: fc1.id, target: act.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.e2`, source: act.id, target: fc2.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.e3`, source: fc1.id, target: fc2.id, kind: 'data', minPreset: 2 }
        )
      } else {
        const gate: GraphNode = { id: `${rootId}.gate`, parentId: rootId, role: 'ffn', label: 'Gate Projection (W_gate)', sublabel: fmtDimList(s.gate?.shape), minPreset: 2 }
        const up: GraphNode = { id: `${rootId}.up`, parentId: rootId, role: 'ffn', label: 'Up Projection (W_up)', sublabel: fmtDimList(s.up?.shape), minPreset: 2 }
        const act: GraphNode = { id: `${rootId}.act`, parentId: rootId, role: 'activation', label: spec.mode === 'geglu' ? 'GELU(gate) * up' : 'SiLU(gate) * up', minPreset: 3 }
        const down: GraphNode = { id: `${rootId}.down`, parentId: rootId, role: 'ffn', label: 'Down Projection (W_down)', sublabel: fmtDimList(s.down?.shape), minPreset: 2 }
        kids.push(gate, up, act, down)
        edges.push(
          { id: `${rootId}.eg`, source: gate.id, target: act.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.eu`, source: up.id, target: act.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.ed`, source: act.id, target: down.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.eo`, source: up.id, target: down.id, kind: 'data', minPreset: 2 }
        )
      }
      if (s.hasFp8) {
        kids.push({ id: `${rootId}.fp8`, parentId: rootId, role: 'auxiliary', label: 'FP8 Weight Scale Dequant', sublabel: 'weight_scale_inv', minPreset: 3 })
      }
      return mkPresetSubgraph(ctx, rootNode, kids, edges)
    },
    buildExplanationBeats(ctx) {
      const m = this.extractMetrics(ctx)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const highlightTensors = Object.keys(ctx.matchedTensors).slice(0, 6)
      const expStr = m.expansionRatio ? `${m.expansionRatio}x` : 'expanded'
      const dimInfo = m.dModel && m.intermediateSize ? ` (D=${m.dModel} -> I=${m.intermediateSize})` : ''
      const msg = isMoe
        ? `Routes each token cleanly across ${m.routedExperts ?? 'sparse'} routed experts${m.hasSharedExpert ? ' plus an always-active shared expert pathway' : ''}${dimInfo}, scaling parameter capacity without proportional FLOPs.`
        : `Projects hidden states${dimInfo} (${expStr} width${m.hasFp8 ? ', FP8 scale tensors' : ''}) through ${spec.displayName} to inject token-wise nonlinear mixing.`
      const insightCallout = isMoe
        ? `Sparse routing across ${m.routedExperts ?? 'E'} experts decouples total memory from active per-token compute${m.hasSharedExpert ? ' while shared experts anchor common knowledge' : ''}.`
        : spec.mode === 'swiglu' || spec.mode === 'geglu'
          ? `Multiplicative gating (${expStr} ratio) improves perplexity over standard dense 2-layer MLPs at matched parameter budgets.`
          : `Standard 2-matrix dense MLP expansion (${expStr} ratio) with single elementwise activation.`

      return [
        mkBeat(ctx, 'overview', {
          title: spec.displayName,
          subtitle: isMoe ? `${m.routedExperts ?? 'E'} experts` : m.intermediateSize ? `I=${m.intermediateSize} (${expStr})` : `${highlightTensors.length} tensors`,
          preset: spec.importanceWeight === 3 ? 3 : 2,
          expandNodeIds: [rootId],
          focusNodeIds: [rootId],
          formulaLatex: spec.formulaLatex,
          narration: msg,
          insightCallout,
          contrastTag: isMoe ? `${m.routedExperts ?? 'Sparse'} Experts` : m.expansionRatio ? `${m.expansionRatio}x Width` : spec.displayName,
          highlightTensors,
          stageKind: isMoe ? 'moe' : 'swiglu',
          importance: spec.importanceWeight,
        }),
      ]
    },
  }
}

export const FFN_TRAITS: AtomicTrait[] = [
  makeFfnTrait({
    id: 'ffn.dense_mlp',
    displayName: 'Classic Two-Layer MLP',
    mode: 'dense',
    importanceWeight: 1,
    formulaLatex: 'W_fc2 @ Act(W_fc1 @ x)',
    tensorPatterns: { requiredPatterns: ['(?:fc1|up_proj|dense_h_to_4h|c_fc|wi)'], optionalPatterns: ['fc2', 'dense_4h_to_h', 'down_proj', 'c_proj', 'wo'], forbiddenPatterns: ['gate_proj', 'experts\\.\\d+'] },
  }),
  makeFfnTrait({
    id: 'ffn.swiglu',
    displayName: 'Gated SwiGLU Feed-Forward',
    mode: 'swiglu',
    importanceWeight: 2,
    formulaLatex: 'W_down @ (SiLU(W_gate @ x) * (W_up @ x))',
    tensorPatterns: { requiredPatterns: ['(?:gate_proj|gate_up_proj|w1|wi_0)', '(?:down_proj|w2|wo)'], optionalPatterns: ['up_proj', 'w3', 'wi_1'], forbiddenPatterns: ['experts\\.\\d+'] },
  }),
  makeFfnTrait({
    id: 'ffn.geglu',
    displayName: 'Gated GeGLU Feed-Forward',
    mode: 'geglu',
    importanceWeight: 2,
    formulaLatex: 'W_down @ (GELU(W_gate @ x) * (W_up @ x))',
    tensorPatterns: { requiredPatterns: ['(?:Wi|up_gate_proj|gate_proj|ff\\.net\\.0|proj_mlp)', '(?:Wo|down_proj|ff\\.net\\.2|proj_mlp)'], optionalPatterns: ['up_proj', 'ff\\.net'], forbiddenPatterns: ['experts\\.\\d+'] },
  }),
  makeFfnTrait({
    id: 'ffn.moe_sparse',
    displayName: 'Sparse Routed MoE',
    mode: 'moe_sparse',
    importanceWeight: 3,
    formulaLatex: 'Sum_{i in Top-K(W_r x)} Softmax(r)_i * Expert_i(x)',
    tensorPatterns: { requiredPatterns: ['(?:block_sparse_moe|mlp\\.experts|mlp\\.gate\\.weight)'], optionalPatterns: ['experts\\.\\d+\\.(?:w1|w2|w3|gate_proj|up_proj|down_proj)', 'gate_up_proj'], forbiddenPatterns: ['shared_expert'] },
  }),
  makeFfnTrait({
    id: 'ffn.moe_shared_routed',
    displayName: 'Shared + Routed Sparse MoE',
    mode: 'moe_shared',
    importanceWeight: 3,
    formulaLatex: 'SharedFFN(x) + Sum_{i in Top-K} p_i Expert_i(x)',
    tensorPatterns: { requiredPatterns: ['shared_expert', '(?:experts\\.|gate\\.weight)'], optionalPatterns: ['e_score_correction_bias', 'shared_expert_gate', 'gate_up_proj', 'down_proj'] },
  }),
  makeFfnTrait({
    id: 'ffn.moe_fine_grained',
    displayName: 'Fine-Grained High-K MoE',
    mode: 'moe_fine',
    importanceWeight: 3,
    formulaLatex: 'Sum_{i in Top-8(Sigmoid(W_r x))} Expert_i(x)',
    tensorPatterns: { requiredPatterns: ['(?:experts\\.gate_up_proj|experts\\.\\d+\\.)', 'router|gate'], optionalPatterns: ['e_score_correction_bias', 'shared_expert'] },
  }),
]
