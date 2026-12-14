/**
 * Layer 3 Sparse Flagship Override Types (`src/catalog/types.ts`).
 */
import type { CuratedModelRecord } from '../core/ir'

export interface CatalogIndexEntry {
  repoId: string
  overrideId: string
  familyId: string
  subFamilyId: string
  displayName: string
  tags: string[]
}

export interface FeaturedModelHint {
  repoId: string
  displayName: string
  familyId: string
  categoryTag: string
}

export function defineModelOverride(record: CuratedModelRecord): CuratedModelRecord {
  return record
}
