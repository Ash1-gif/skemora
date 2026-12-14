/**
 * Layer 0 Selective SSM & Linear Recurrent Mixers (`src/traits/ssmHybrid.ts`):
 * mixer.mamba1, mixer.mamba2, mixer.rwkv, mixer.hyena, mixer.short_conv.
 */
import type { AtomicTrait, GraphNode, TensorPatternSpec } from '../core/ir'
import { claimAnyMatchingTensors, findFirstTensor, fmtDimList, hasFp8Scales, mkBeat, mkPresetSubgraph, toClaimedRefs } from './helpers'

function makeMixerTrait(cfg: {
  id: string
  displayName: string
  importanceWeight: 1 | 2 | 3
  formulaLatex: string
  summary: string
  tensorPatterns: TensorPatternSpec
}): AtomicTrait {
  return {
    id: cfg.id,
    category: 'ssm_hybrid',
    displayName: cfg.displayName,
    importanceWeight: cfg.importanceWeight,
    tensorPatterns: cfg.tensorPatterns,
    claimTensors(tensors) {
      return claimAnyMatchingTensors(
        tensors,
        [...cfg.tensorPatterns.requiredPatterns, ...(cfg.tensorPatterns.optionalPatterns ?? [])],
        cfg.tensorPatterns.forbiddenPatterns ?? []
      )
    },
    extractMetrics(ctx) {
      const inProj = findFirstTensor(ctx.matchedTensors, /(?:in_proj|receptance|conv1d)/)
      const outProj = findFirstTensor(ctx.matchedTensors, /(?:out_proj|output)/)
      return {
        dModel: outProj?.shape?.[0] ?? inProj?.shape?.[1] ?? null,
        hasConv1d: Boolean(findFirstTensor(ctx.matchedTensors, /conv1d|short_conv/)),
        hasFp8: hasFp8Scales(ctx.matchedTensors),
        tensorCount: Object.keys(ctx.matchedTensors).length,
      }
    },
    buildSubgraph(ctx) {
      const m = this.extractMetrics(ctx)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const claimed = toClaimedRefs(ctx.matchedTensors)
      const rootNode: GraphNode = {
        id: rootId,
        role: 'mixer',
        label: cfg.displayName,
        sublabel: m.dModel ? `D=${m.dModel} · O(1) State` : `O(1) State (${claimed.length} tensors)`,
        minPreset: 1,
        collapsible: true,
        formulaLatex: cfg.formulaLatex,
        safeTensorPatterns: cfg.tensorPatterns.requiredPatterns,
        claimedTensors: claimed,
        badges: ['O(1) State', ...(m.hasConv1d ? ['Conv1d'] : []), ...(m.hasFp8 ? ['FP8'] : [])],
      }
      const inT = findFirstTensor(ctx.matchedTensors, /(?:in_proj|receptance)/)
      const convT = findFirstTensor(ctx.matchedTensors, /conv1d|short_conv/)
      const outT = findFirstTensor(ctx.matchedTensors, /out_proj|output/)
      const kids: GraphNode[] = [
        { id: `${rootId}.in_proj`, parentId: rootId, role: 'mixer', label: 'State Input Projection', sublabel: fmtDimList(inT?.shape), minPreset: 2 },
        { id: `${rootId}.scan`, parentId: rootId, role: 'activation', label: 'Recurrent Scan / State Update', sublabel: fmtDimList(convT?.shape), minPreset: 3 },
        { id: `${rootId}.out_proj`, parentId: rootId, role: 'mixer', label: 'Output Gate & Projection', sublabel: fmtDimList(outT?.shape), minPreset: 2 },
      ]
      return mkPresetSubgraph(ctx, rootNode, kids, [
        { id: `${rootId}.e1`, source: kids[0].id, target: kids[1].id, kind: 'data', minPreset: 3 },
        { id: `${rootId}.e2`, source: kids[1].id, target: kids[2].id, kind: 'data', minPreset: 3 },
        { id: `${rootId}.e3`, source: kids[0].id, target: kids[2].id, kind: 'data', minPreset: 2 },
      ])
    },
    buildExplanationBeats(ctx) {
      const m = this.extractMetrics(ctx)
      const highlightTensors = Object.keys(ctx.matchedTensors).slice(0, 6)
      return [
        mkBeat(ctx, 'overview', {
          title: cfg.displayName,
          subtitle: m.dModel ? `D=${m.dModel} · O(1) State` : `${highlightTensors.length} state tensors`,
          preset: 3,
          expandNodeIds: [`${ctx.prefix}${ctx.slotId}`],
          focusNodeIds: [`${ctx.prefix}${ctx.slotId}`],
          formulaLatex: cfg.formulaLatex,
          narration: `${cfg.summary}${m.dModel ? ` Operates on D=${m.dModel} channels` : ''}${m.hasConv1d ? ' with short causal Conv1d gating' : ''} in linear O(S) sequence time with constant O(1) decode memory.`,
          insightCallout: 'Constant-size recurrent state avoids quadratic attention and growing KV caches at long sequence lengths.',
          contrastTag: 'O(1) Recurrent State',
          highlightTensors,
          stageKind: 'ssm_scan',
          importance: cfg.importanceWeight,
        }),
      ]
    },
  }
}

export const SSM_HYBRID_TRAITS: AtomicTrait[] = [
  makeMixerTrait({
    id: 'mixer.mamba1',
    displayName: 'Mamba-1 Selective SSM (S6)',
    importanceWeight: 3,
    formulaLatex: 'h_t = exp(Delta_t A) h_{t-1} + Delta_t B_t x_t',
    summary: 'Diagonal selective state-space scan conditioned dynamically on token inputs.',
    tensorPatterns: { requiredPatterns: ['(?:x_proj|dt_proj)', 'A_log'], optionalPatterns: ['in_proj', 'conv1d', 'D', 'out_proj'] },
  }),
  makeMixerTrait({
    id: 'mixer.mamba2',
    displayName: 'Mamba-2 State-Space Duality (SSD)',
    importanceWeight: 3,
    formulaLatex: 'Y = (L o Q K^T) V via structured SSD block matmul',
    summary: 'Multi-head scalar-identity SSM exploiting structured semiseparable duality.',
    tensorPatterns: { requiredPatterns: ['(?:mixer\\.in_proj|ssm\\.in_proj)', 'A_log'], optionalPatterns: ['conv1d', 'dt_bias', 'D', 'norm', 'out_proj'] },
  }),
  makeMixerTrait({
    id: 'mixer.rwkv',
    displayName: 'RWKV WKV Linear Recurrence',
    importanceWeight: 3,
    formulaLatex: 'wkv_t = (exp(u+k_t) v_t + S_{t-1}) / (exp(u+k_t) + Z_{t-1})',
    summary: 'Matrix-valued time-decay recurrent token mixer without quadratic attention.',
    tensorPatterns: { requiredPatterns: ['(?:time_mix|att\\.(?:receptance|key|value))'], optionalPatterns: ['time_decay', 'time_first', 'ln_x', 'output'] },
  }),
  makeMixerTrait({
    id: 'mixer.hyena',
    displayName: 'Hyena Long Convolution Mixer',
    importanceWeight: 3,
    formulaLatex: 'y_t = x_t * FFT_Conv(h_filter) * gate',
    summary: 'Implicitly parameterized long-range FFT convolution filter modulated by input projections.',
    tensorPatterns: { requiredPatterns: ['(?:hyena|long_conv|filter\\.p)'], optionalPatterns: ['in_proj', 'short_filter', 'out_proj'] },
  }),
  makeMixerTrait({
    id: 'mixer.short_conv',
    displayName: 'Short Depthwise Causal Conv Mixer',
    importanceWeight: 2,
    formulaLatex: 'y_t = out_proj(DepthwiseConv1d(in_proj(x)))',
    summary: 'Lightweight causal local convolution token mixer interleaving attention layers (e.g. LFM2).',
    tensorPatterns: { requiredPatterns: ['(?:conv\\.(?:conv|in_proj|out_proj)|short_conv)'], optionalPatterns: ['conv.in_proj', 'conv.out_proj'] },
  }),
]
