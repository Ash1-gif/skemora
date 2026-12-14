/**
 * SafeTensors Manifest Contract (`src/core/ir/manifest.ts`).
 * Single source of truth for model weights layout driven by `model.safetensors.index.json`
 * or single-file `model.safetensors` JSON header (with optional HTTP Range tensor metadata).
 * Zero `config.json` dependencies.
 */
import type { ValidationResult } from './graph'

export type SafeTensorsManifestSource =
  | 'index_json'
  | 'single_header'
  | 'multi_component_index'
  | 'declarative_classical'

export interface TensorShapeMeta {
  shape: number[]
  dtype: string
}

export interface SafeTensorsManifest {
  modelId?: string
  source: SafeTensorsManifestSource
  weightMap: Record<string, string>
  totalSizeBytes?: number
  tensorMeta?: Record<string, TensorShapeMeta>
  probedShards?: string[]
}

export function validateSafeTensorsManifest(raw: unknown): ValidationResult<SafeTensorsManifest> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['SafeTensorsManifest must be an object'] }
  }
  const m = raw as Record<string, unknown>
  if (
    m.source !== 'index_json' &&
    m.source !== 'single_header' &&
    m.source !== 'multi_component_index' &&
    m.source !== 'declarative_classical'
  ) {
    errors.push(`manifest.source '${String(m.source)}' must be a valid SafeTensorsManifestSource`)
  }
  if (!m.weightMap || typeof m.weightMap !== 'object' || Array.isArray(m.weightMap)) {
    errors.push('manifest.weightMap must be a Record<string, string>')
  } else if (Object.keys(m.weightMap).length === 0) {
    errors.push('manifest.weightMap must contain at least one tensor entry')
  }
  if (m.totalSizeBytes !== undefined && (typeof m.totalSizeBytes !== 'number' || m.totalSizeBytes < 0)) {
    errors.push('manifest.totalSizeBytes must be a non-negative number')
  }
  return errors.length === 0 ? { ok: true, value: raw as SafeTensorsManifest, errors: [] } : { ok: false, errors }
}
