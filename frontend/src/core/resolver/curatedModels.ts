/**
 * Layer 3 Sparse Flagship Overrides (`src/core/resolver/curatedModels.ts`).
 * Re-exports the sparse overrides from `src/catalog/overrides/` as the single
 * source of truth for both sync (`resolveFromManifest`) and async resolution.
 */
import type { CuratedModelRecord } from '../ir'
import chattts from '../../catalog/overrides/chattts'
import deepseekV3 from '../../catalog/overrides/deepseek-v3'
import flux1Dev from '../../catalog/overrides/flux-1-dev'
import gemma34bIt from '../../catalog/overrides/gemma-3-4b-it'
import qwen2515bInstruct from '../../catalog/overrides/qwen2.5-1.5b-instruct'
import qwen306b from '../../catalog/overrides/qwen3-0.6b'
import qwen330bA3b from '../../catalog/overrides/qwen3-30b-a3b'
import qwen435bA3b from '../../catalog/overrides/qwen4-35b-a3b'
import smollm217b from '../../catalog/overrides/smollm2-1.7b'

export const CURATED_SHOWCASE_MODELS: CuratedModelRecord[] = [
  deepseekV3,
  qwen330bA3b,
  qwen306b,
  qwen2515bInstruct,
  smollm217b,
  gemma34bIt,
  qwen435bA3b,
  flux1Dev,
  chattts,
]

export function findCuratedModelRecord(repoId?: string): CuratedModelRecord | undefined {
  if (!repoId) return undefined
  const needle = repoId.trim().toLowerCase()
  return CURATED_SHOWCASE_MODELS.find(rec =>
    rec.repoIds.some(id => id.toLowerCase() === needle)
  )
}
