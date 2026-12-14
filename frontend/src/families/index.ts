/**
 * Layer 1 Family Skeletons Barrel Exports (`src/families/index.ts`).
 */
export { ALL_18_FAMILY_BLUEPRINTS } from './families'
export { createFamilyBlueprint, type FamilyBlueprintConfig } from './builder'
export {
  getFamilyBlueprint,
  inferFamilyIdFromTopology,
  listFamilyBlueprints,
  registerFamilyBlueprint,
} from './registry'
