/**
 * Phase 1 Core IR: Decoupled Storyboard Contracts (`src/core/ir/storyboard.ts`).
 * Drives both 3D Walkthrough and 2D Step Cards directly from ModelGraphIR node & edge IDs.
 */
import { isDetailPreset, isNonEmptyString, type DetailPreset, type ValidationResult } from './graph'

export interface TraceEdgeSpec {
  edgeId: string
  tensorShapeLabel: string
}

export interface ExplanationBeat {
  id: string
  title: string
  subtitle?: string
  preset: DetailPreset
  expandNodeIds?: string[]
  focusNodeIds: string[]
  traceEdges?: TraceEdgeSpec[]
  formulaLatex?: string
  narration: string
  insightCallout?: string
  contrastTag?: string
  highlightTensors?: string[]
  stageKind?: string
  cameraHint?: { target: [number, number, number]; offset?: [number, number, number] }
  variantLayerIndex?: number
  importance: 1 | 2 | 3
}

export interface StoryboardIR {
  modelId: string
  totalEstimatedSeconds: number
  beats: ExplanationBeat[]
}

export function isImportanceWeight(v: unknown): v is 1 | 2 | 3 {
  return v === 1 || v === 2 || v === 3
}

const PLACEHOLDER_LEAK_RE = /\b(?:NaN|undefined|null)\b|\[object Object\]|\?x\b|\[\]|\{\{|\$\{/

function hasPlaceholderLeak(s: unknown): boolean {
  return typeof s === 'string' && PLACEHOLDER_LEAK_RE.test(s)
}

export interface ValidateStoryboardOptions {
  minBeats?: number
}

export function validateExplanationBeat(raw: unknown, idx = 0): ValidationResult<ExplanationBeat> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: [`beats[${idx}] must be an object`] }
  }
  const b = raw as Record<string, unknown>
  if (!isNonEmptyString(b.id)) errors.push(`beats[${idx}].id must be a non-empty string`)
  if (!isNonEmptyString(b.title)) errors.push(`beats[${idx}].title must be a non-empty string`)
  if (!isNonEmptyString(b.narration)) {
    errors.push(`beats[${idx}].narration must be a non-empty string`)
  } else if (b.narration.trim().length < 35) {
    errors.push(`beats[${idx}].narration must be at least 35 chars (got ${b.narration.trim().length})`)
  }
  if (hasPlaceholderLeak(b.title)) errors.push(`beats[${idx}].title contains unresolved placeholder`)
  if (hasPlaceholderLeak(b.narration)) errors.push(`beats[${idx}].narration contains unresolved placeholder`)
  if (hasPlaceholderLeak(b.insightCallout)) errors.push(`beats[${idx}].insightCallout contains unresolved placeholder`)
  if (hasPlaceholderLeak(b.contrastTag)) errors.push(`beats[${idx}].contrastTag contains unresolved placeholder`)
  if (!isDetailPreset(b.preset)) errors.push(`beats[${idx}].preset must be 1, 2, or 3`)
  if (!isImportanceWeight(b.importance)) errors.push(`beats[${idx}].importance must be 1, 2, or 3`)
  if (!Array.isArray(b.focusNodeIds) || b.focusNodeIds.length === 0) {
    errors.push(`beats[${idx}].focusNodeIds must be a non-empty array`)
  }
  if (b.traceEdges !== undefined) {
    if (!Array.isArray(b.traceEdges)) {
      errors.push(`beats[${idx}].traceEdges must be an array when provided`)
    } else {
      for (const tr of b.traceEdges as Array<Record<string, unknown>>) {
        if (hasPlaceholderLeak(tr?.tensorShapeLabel)) {
          errors.push(`beats[${idx}].traceEdges contains unresolved placeholder tensorShapeLabel`)
        }
      }
    }
  }
  return errors.length === 0 ? { ok: true, value: raw as ExplanationBeat, errors: [] } : { ok: false, errors }
}

export function validateStoryboardIR(
  raw: unknown,
  validNodeIds?: ReadonlySet<string>,
  validEdgeIds?: ReadonlySet<string>,
  options?: ValidateStoryboardOptions
): ValidationResult<StoryboardIR> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['StoryboardIR must be an object'] }
  }
  const sb = raw as Record<string, unknown>
  if (!isNonEmptyString(sb.modelId)) errors.push('modelId must be a non-empty string')
  if (typeof sb.totalEstimatedSeconds !== 'number' || sb.totalEstimatedSeconds < 0) {
    errors.push('totalEstimatedSeconds must be a non-negative number')
  }
  if (!Array.isArray(sb.beats)) {
    errors.push('beats must be an array')
  } else {
    const requiredMin = options?.minBeats ?? (validNodeIds && validEdgeIds ? 5 : 1)
    if (sb.beats.length < requiredMin) {
      errors.push(`StoryboardIR must produce at least ${requiredMin} beats (got ${sb.beats.length})`)
    }
    const beatIds = new Set<string>()
    sb.beats.forEach((beat, i) => {
      const res = validateExplanationBeat(beat, i)
      if (!res.ok) {
        errors.push(...res.errors)
        return
      }
      if (beatIds.has(res.value!.id)) {
        errors.push(`duplicate beat id '${res.value!.id}'`)
      } else {
        beatIds.add(res.value!.id)
      }
      if (validNodeIds) {
        for (const nid of res.value!.focusNodeIds) {
          if (!validNodeIds.has(nid)) {
            errors.push(`beats[${i}].focusNodeIds references missing node '${nid}'`)
          }
        }
        for (const nid of res.value!.expandNodeIds ?? []) {
          if (!validNodeIds.has(nid)) {
            errors.push(`beats[${i}].expandNodeIds references missing node '${nid}'`)
          }
        }
      }
      if (validEdgeIds) {
        for (const tr of res.value!.traceEdges ?? []) {
          if (!validEdgeIds.has(tr.edgeId)) {
            errors.push(`beats[${i}].traceEdges references missing edge '${tr.edgeId}'`)
          }
        }
      }
    })
  }
  return errors.length === 0 ? { ok: true, value: raw as StoryboardIR, errors: [] } : { ok: false, errors }
}
