/**
 * Phase 1 Core IR: Layer 3 Curated Model Patch Contracts (`src/core/ir/patches.ts`).
 * Built to scale cleanly to 1,200 curated models without raw SVG, JSX, or coordinates.
 */
import type { GraphEdge, GraphNode, ValidationResult } from './graph'
import { isNonEmptyString, validateGraphEdge, validateGraphNode } from './graph'
import type { ExplanationBeat } from './storyboard'
import { validateExplanationBeat } from './storyboard'
import type { LayerScheduleRule } from './taxonomy'

export type GraphPatchOp =
  | {
      op: 'attachTrait'
      targetNodeId: string
      placement: 'before' | 'after' | 'inside' | 'branch'
      traitId: string
      options?: Record<string, unknown>
      badge?: string
    }
  | {
      op: 'swapTrait'
      slotId: string
      traitId: string
      options?: Record<string, unknown>
    }
  | {
      op: 'addNode'
      node: GraphNode
    }
  | {
      op: 'removeNode'
      nodeId: string
    }
  | {
      op: 'addEdge'
      edge: GraphEdge
    }
  | {
      op: 'removeEdge'
      edgeId: string
    }
  | {
      op: 'annotateNode'
      targetNodeId: string
      badge?: string
      tooltip?: string
      formulaLatex?: string
      sublabel?: string
    }
  | {
      op: 'overrideLayerSchedule'
      schedule: LayerScheduleRule
    }

export type ExplanationPatchOp =
  | {
      op: 'replaceBeat'
      beatId: string
      patch: Partial<Omit<ExplanationBeat, 'id'>>
    }
  | {
      op: 'injectBeatAfter'
      anchorBeatId: string
      beat: ExplanationBeat
    }
  | {
      op: 'injectBeatBefore'
      anchorBeatId: string
      beat: ExplanationBeat
    }
  | {
      op: 'removeBeat'
      beatId: string
    }
  | {
      op: 'setPacing'
      maxBeats: number
      autoExpandTraitIds?: string[]
    }

export interface CuratedModelRecord {
  repoIds: string[]
  displayName: string
  extendsSubFamily: string
  releaseYear?: number
  paperUrl?: string
  curatedSummary: string
  verifiedSpecs?: Record<string, string | number | boolean>
  graphPatches?: GraphPatchOp[]
  explanationPatches?: ExplanationPatchOp[]
}

export function defineModelRecord(record: CuratedModelRecord): CuratedModelRecord {
  return record
}

export function validateGraphPatchOp(raw: unknown, idx = 0): ValidationResult<GraphPatchOp> {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: [`graphPatches[${idx}] must be an object`] }
  }
  const p = raw as Record<string, unknown>
  switch (p.op) {
    case 'attachTrait': {
      const errs: string[] = []
      if (!isNonEmptyString(p.targetNodeId)) errs.push(`graphPatches[${idx}].targetNodeId required`)
      if (!['before', 'after', 'inside', 'branch'].includes(String(p.placement))) {
        errs.push(`graphPatches[${idx}].placement invalid`)
      }
      if (!isNonEmptyString(p.traitId)) errs.push(`graphPatches[${idx}].traitId required`)
      return errs.length ? { ok: false, errors: errs } : { ok: true, value: raw as GraphPatchOp, errors: [] }
    }
    case 'swapTrait': {
      const errs: string[] = []
      if (!isNonEmptyString(p.slotId)) errs.push(`graphPatches[${idx}].slotId required`)
      if (!isNonEmptyString(p.traitId)) errs.push(`graphPatches[${idx}].traitId required`)
      return errs.length ? { ok: false, errors: errs } : { ok: true, value: raw as GraphPatchOp, errors: [] }
    }
    case 'addNode': {
      const nodeRes = validateGraphNode(p.node, idx)
      return nodeRes.ok ? { ok: true, value: raw as GraphPatchOp, errors: [] } : { ok: false, errors: nodeRes.errors }
    }
    case 'removeNode':
      return isNonEmptyString(p.nodeId)
        ? { ok: true, value: raw as GraphPatchOp, errors: [] }
        : { ok: false, errors: [`graphPatches[${idx}].nodeId required`] }
    case 'addEdge': {
      const edgeRes = validateGraphEdge(p.edge, idx)
      return edgeRes.ok ? { ok: true, value: raw as GraphPatchOp, errors: [] } : { ok: false, errors: edgeRes.errors }
    }
    case 'removeEdge':
      return isNonEmptyString(p.edgeId)
        ? { ok: true, value: raw as GraphPatchOp, errors: [] }
        : { ok: false, errors: [`graphPatches[${idx}].edgeId required`] }
    case 'annotateNode':
      return isNonEmptyString(p.targetNodeId)
        ? { ok: true, value: raw as GraphPatchOp, errors: [] }
        : { ok: false, errors: [`graphPatches[${idx}].targetNodeId required`] }
    case 'overrideLayerSchedule':
      return p.schedule && typeof p.schedule === 'object'
        ? { ok: true, value: raw as GraphPatchOp, errors: [] }
        : { ok: false, errors: [`graphPatches[${idx}].schedule must be an object`] }
    default:
      return { ok: false, errors: [`graphPatches[${idx}].op '${String(p.op)}' is unknown`] }
  }
}

export function validateExplanationPatchOp(raw: unknown, idx = 0): ValidationResult<ExplanationPatchOp> {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: [`explanationPatches[${idx}] must be an object`] }
  }
  const p = raw as Record<string, unknown>
  switch (p.op) {
    case 'replaceBeat':
      if (!isNonEmptyString(p.beatId)) return { ok: false, errors: [`explanationPatches[${idx}].beatId required`] }
      if (!p.patch || typeof p.patch !== 'object') return { ok: false, errors: [`explanationPatches[${idx}].patch required`] }
      return { ok: true, value: raw as ExplanationPatchOp, errors: [] }
    case 'injectBeatAfter':
    case 'injectBeatBefore': {
      if (!isNonEmptyString(p.anchorBeatId)) {
        return { ok: false, errors: [`explanationPatches[${idx}].anchorBeatId required`] }
      }
      const beatRes = validateExplanationBeat(p.beat, idx)
      return beatRes.ok ? { ok: true, value: raw as ExplanationPatchOp, errors: [] } : { ok: false, errors: beatRes.errors }
    }
    case 'removeBeat':
      return isNonEmptyString(p.beatId)
        ? { ok: true, value: raw as ExplanationPatchOp, errors: [] }
        : { ok: false, errors: [`explanationPatches[${idx}].beatId required`] }
    case 'setPacing':
      return typeof p.maxBeats === 'number' && p.maxBeats > 0
        ? { ok: true, value: raw as ExplanationPatchOp, errors: [] }
        : { ok: false, errors: [`explanationPatches[${idx}].maxBeats must be > 0`] }
    default:
      return { ok: false, errors: [`explanationPatches[${idx}].op '${String(p.op)}' is unknown`] }
  }
}

export function validateCuratedModelRecord(raw: unknown): ValidationResult<CuratedModelRecord> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['CuratedModelRecord must be an object'] }
  }
  const r = raw as Record<string, unknown>
  if (!Array.isArray(r.repoIds) || r.repoIds.length === 0 || !r.repoIds.every(isNonEmptyString)) {
    errors.push('repoIds must be a non-empty array of Hugging Face repo IDs')
  }
  if (!isNonEmptyString(r.displayName)) errors.push('displayName must be a non-empty string')
  if (!isNonEmptyString(r.extendsSubFamily)) errors.push('extendsSubFamily must be a non-empty string')
  if (!isNonEmptyString(r.curatedSummary)) errors.push('curatedSummary must be a non-empty string')

  if (Array.isArray(r.graphPatches)) {
    r.graphPatches.forEach((op, i) => {
      const res = validateGraphPatchOp(op, i)
      if (!res.ok) errors.push(...res.errors)
    })
  }
  if (Array.isArray(r.explanationPatches)) {
    r.explanationPatches.forEach((op, i) => {
      const res = validateExplanationPatchOp(op, i)
      if (!res.ok) errors.push(...res.errors)
    })
  }
  return errors.length === 0 ? { ok: true, value: raw as CuratedModelRecord, errors: [] } : { ok: false, errors }
}
