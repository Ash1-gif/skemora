/**
 * Layer 3 Sharded Catalog Types (`src/catalog/types.ts`).
 */
import type { CuratedModelRecord } from '../core/ir'

export interface CatalogIndexEntry {
  repoId: string
  packId: string
  familyId: string
  subFamilyId: string
  displayName: string
  tags: string[]
}

export function defineModelPack(records: CuratedModelRecord[]): CuratedModelRecord[] {
  return records
}
