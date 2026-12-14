/**
 * Shared Factory for Non-Text Domain Layer-0 Atomic Traits (`src/traits/domainHelpers.ts`).
 * Generates self-claiming SafeTensors patterns, numeric/contrastive metrics (`extractMetrics` & `computeInsights`),
 * Preset 1/2/3 progressive-disclosure subgraphs, and quantitative Storyboard beats with zero NaN.
 */
import type {
  AtomicTrait,
  GraphEdge,
  GraphNode,
  NodeRole,
  TensorPatternSpec,
  TensorRecord,
  TraitCategory,
  TraitContext,
  TraitInsights,
} from '../core/ir'
import { claimAnyMatchingTensors, fmtDimList, mkBeat, mkPresetSubgraph, toClaimedRefs } from './helpers'

export interface DomainTraitMetricsSummary {
  tensorCount: number
  totalNumel: number
  primaryShape: number[] | null
  primaryShapeText: string
  channelsOut: number | null
  channelsIn: number | null
  kernelShape: string | null
  dtype: string | null
  hasFp8: boolean
  codebookCount: number | null
}

export function deriveDomainTensorStats(matched: Record<string, TensorRecord>): DomainTraitMetricsSummary {
  const recs = Object.values(matched)
  let totalNumel = 0
  let primary: TensorRecord | undefined
  let codebookCount: number | null = null

  for (const r of recs) {
    if (typeof r.numel === 'number' && Number.isFinite(r.numel)) totalNumel += r.numel
    if (!primary && r.shape && r.shape.length >= 2) primary = r
    const rvqM = /(?:codebook|quantizer|rvq|layers)\.(\d+)\./i.exec(r.key)
    if (rvqM) {
      const idx = Number(rvqM[1]) + 1
      if (codebookCount === null || idx > codebookCount) codebookCount = idx
    }
  }
  if (!primary) primary = recs[0]

  const sh = primary?.shape ?? null
  const kernelShape = sh && sh.length === 4 ? `${sh[2]}x${sh[3]}` : sh && sh.length === 5 ? `${sh[2]}x${sh[3]}x${sh[4]}` : sh && sh.length === 3 ? `k=${sh[2]}` : null

  return {
    tensorCount: recs.length,
    totalNumel,
    primaryShape: sh,
    primaryShapeText: fmtDimList(sh ?? undefined),
    channelsOut: sh && sh.length >= 1 ? sh[0] : null,
    channelsIn: sh && sh.length >= 2 ? sh[1] : null,
    kernelShape,
    dtype: primary?.dtype ?? null,
    hasFp8: recs.some(r => typeof r.dtype === 'string' && r.dtype.toUpperCase().startsWith('F8')),
    codebookCount,
  }
}

export interface DomainTraitSpec {
  id: string
  category: TraitCategory
  displayName: string
  role: NodeRole
  importanceWeight: 1 | 2 | 3
  tensorPatterns: TensorPatternSpec
  formulaLatex: string
  stageKind: string
  preset2ChildLabel: string
  preset3OpLabel: string
  contrastTag: string
  defaultBadge: string
  tensorInLabel: (stats: DomainTraitMetricsSummary) => string
  tensorOutLabel: (stats: DomainTraitMetricsSummary) => string
  buildNarration: (stats: DomainTraitMetricsSummary, ctx: TraitContext) => string
  buildInsightCallout: (stats: DomainTraitMetricsSummary) => string
}

export function makeDomainTrait(spec: DomainTraitSpec): AtomicTrait {
  const compute = (ctx: TraitContext): TraitInsights => {
    const s = deriveDomainTensorStats(ctx.matchedTensors)
    return {
      tensorCount: s.tensorCount,
      totalNumel: s.totalNumel,
      channelsOut: s.channelsOut,
      channelsIn: s.channelsIn,
      kernelShape: s.kernelShape,
      codebookCount: s.codebookCount,
      dtype: s.dtype,
      hasFp8: s.hasFp8,
    }
  }

  return {
    id: spec.id,
    category: spec.category,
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
    extractMetrics: compute,
    computeInsights: compute,
    buildSubgraph(ctx) {
      const s = deriveDomainTensorStats(ctx.matchedTensors)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const claimed = toClaimedRefs(ctx.matchedTensors)
      const paramBadge =
        s.totalNumel > 0
          ? s.totalNumel >= 1e6
            ? `${(s.totalNumel / 1e6).toFixed(1)}M weights`
            : `${(s.totalNumel / 1e3).toFixed(1)}K weights`
          : `${s.tensorCount} SafeTensors`

      const rootNode: GraphNode = {
        id: rootId,
        role: spec.role,
        label: spec.displayName,
        sublabel: s.channelsOut ? `${spec.defaultBadge} · ${s.primaryShapeText}` : `${spec.defaultBadge} · ${paramBadge}`,
        minPreset: 1,
        collapsible: true,
        tensorIn: spec.tensorInLabel(s),
        tensorOut: spec.tensorOutLabel(s),
        formulaLatex: spec.formulaLatex,
        safeTensorPatterns: spec.tensorPatterns.requiredPatterns,
        claimedTensors: claimed,
        badges: [
          spec.defaultBadge,
          ...(s.kernelShape ? [s.kernelShape] : []),
          ...(s.codebookCount ? [`${s.codebookCount} codebooks`] : []),
          ...(s.hasFp8 ? ['FP8'] : []),
        ],
      }

      const p2Node: GraphNode = {
        id: `${rootId}.stage`,
        parentId: rootId,
        role: spec.role,
        label: spec.preset2ChildLabel,
        sublabel: s.primaryShape ? `Shape ${s.primaryShapeText}${s.dtype ? ` (${s.dtype})` : ''}` : `${s.tensorCount} matched tensors`,
        minPreset: 2,
        tensorIn: spec.tensorInLabel(s),
        tensorOut: spec.tensorOutLabel(s),
        claimedTensors: claimed.slice(0, 6),
      }

      const p3Node: GraphNode = {
        id: `${rootId}.kernel_op`,
        parentId: rootId,
        role: 'activation',
        label: spec.preset3OpLabel,
        sublabel: spec.contrastTag,
        minPreset: 3,
        formulaLatex: spec.formulaLatex,
      }

      const edges: GraphEdge[] = [
        { id: `${rootId}.e23`, source: p2Node.id, target: p3Node.id, kind: 'data', minPreset: 3 },
      ]
      return mkPresetSubgraph(ctx, rootNode, [p2Node, p3Node], edges)
    },
    buildExplanationBeats(ctx) {
      const s = deriveDomainTensorStats(ctx.matchedTensors)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const highlightTensors = Object.keys(ctx.matchedTensors).slice(0, 6)
      return [
        mkBeat(ctx, 'overview', {
          title: spec.displayName,
          subtitle: s.primaryShape ? `Shape ${s.primaryShapeText}` : `${s.tensorCount} checkpoint tensors`,
          preset: spec.importanceWeight === 3 ? 3 : 2,
          expandNodeIds: [rootId],
          focusNodeIds: [rootId, `${rootId}.stage`],
          traceEdges: [{ edgeId: `${rootId}.e23`, tensorShapeLabel: spec.tensorOutLabel(s) }],
          formulaLatex: spec.formulaLatex,
          narration: spec.buildNarration(s, ctx),
          insightCallout: spec.buildInsightCallout(s),
          contrastTag: spec.contrastTag,
          highlightTensors,
          stageKind: spec.stageKind,
          importance: spec.importanceWeight,
        }),
      ]
    },
  }
}
