/**
 * Core IR: Layer 1 Family Blueprints & Layer 2 Sub-Family Recipes (`src/core/ir/taxonomy.ts`).
 * Pure SafeTensors-driven declarative recipes with zero `config.json` or UI dependencies.
 */
import type { ValidationResult } from './graph'
import { isNonEmptyString } from './graph'
import type { SafeTensorsManifest } from './manifest'
import type { ExplanationBeat } from './storyboard'
import type { TensorTopology } from './topology'
import type { SubgraphFragment } from './traits'

export type MacroLayoutKind =
  | 'vertical_spine'
  | 'encoder_decoder_dual'
  | 'dual_tower_vlm'
  | 'hourglass_unet'
  | 'flow_trajectory'
  | 'codec_cascade'
  | 'hybrid_schedule'

export interface FamilyBlueprintContext {
  modelId: string
  manifest: SafeTensorsManifest
  topology: TensorTopology
  variantCount: number
}

export interface FamilyBlueprint {
  id: string
  displayName: string
  description: string
  macroLayout: MacroLayoutKind
  requiredSlots: string[]
  optionalSlots: string[]
  defaultGlobalSlots?: Record<string, string>
  layerPrefixPatterns?: string[]
  buildSkeleton(ctx: FamilyBlueprintContext): SubgraphFragment
  buildMacroBeats(ctx: FamilyBlueprintContext): ExplanationBeat[]
}

export type SlotAssignment =
  | string
  | {
      traitId: string
      options?: Record<string, unknown>
    }

export interface TensorMatchRule {
  requiredPatterns: string[]
  optionalPatterns?: string[]
  forbiddenPatterns?: string[]
  layerPrefixPatterns: string[]
}

export interface SubFamilyRecipe {
  id: string
  familyId: string
  displayName: string
  tensorMatch: TensorMatchRule
  variantSlots: Record<string, Record<string, SlotAssignment>>
  defaultPacing?: {
    maxBeats?: number
    autoExpandTraitIds?: string[]
  }
  tags?: string[]
}

const VALID_MACRO_LAYOUTS: ReadonlySet<MacroLayoutKind> = new Set([
  'vertical_spine',
  'encoder_decoder_dual',
  'dual_tower_vlm',
  'hourglass_unet',
  'flow_trajectory',
  'codec_cascade',
  'hybrid_schedule',
])

export function validateFamilyBlueprint(raw: unknown): ValidationResult<FamilyBlueprint> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['FamilyBlueprint must be an object'] }
  }
  const f = raw as Record<string, unknown>
  if (!isNonEmptyString(f.id)) errors.push('family.id must be a non-empty string')
  if (!isNonEmptyString(f.displayName)) errors.push('family.displayName must be a non-empty string')
  if (!isNonEmptyString(f.description)) errors.push('family.description must be a non-empty string')
  if (!VALID_MACRO_LAYOUTS.has(f.macroLayout as MacroLayoutKind)) {
    errors.push(`family.macroLayout '${String(f.macroLayout)}' is invalid`)
  }
  if (!Array.isArray(f.requiredSlots)) errors.push('family.requiredSlots must be an array')
  if (!Array.isArray(f.optionalSlots)) errors.push('family.optionalSlots must be an array')
  if (typeof f.buildSkeleton !== 'function') errors.push('family.buildSkeleton must be a function')
  if (typeof f.buildMacroBeats !== 'function') errors.push('family.buildMacroBeats must be a function')
  return errors.length === 0 ? { ok: true, value: raw as FamilyBlueprint, errors: [] } : { ok: false, errors }
}

export function validateSubFamilyRecipe(raw: unknown): ValidationResult<SubFamilyRecipe> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['SubFamilyRecipe must be an object'] }
  }
  const r = raw as Record<string, unknown>
  if (!isNonEmptyString(r.id)) errors.push('recipe.id must be a non-empty string')
  if (!isNonEmptyString(r.familyId)) errors.push('recipe.familyId must be a non-empty string')
  if (!isNonEmptyString(r.displayName)) errors.push('recipe.displayName must be a non-empty string')
  if (!r.tensorMatch || typeof r.tensorMatch !== 'object') {
    errors.push('recipe.tensorMatch must be an object')
  } else {
    const tm = r.tensorMatch as Record<string, unknown>
    if (!Array.isArray(tm.requiredPatterns) || tm.requiredPatterns.length === 0) {
      errors.push('recipe.tensorMatch.requiredPatterns must be a non-empty array')
    }
    if (!Array.isArray(tm.layerPrefixPatterns) || tm.layerPrefixPatterns.length === 0) {
      errors.push('recipe.tensorMatch.layerPrefixPatterns must be a non-empty array')
    }
  }
  if (!r.variantSlots || typeof r.variantSlots !== 'object' || Object.keys(r.variantSlots).length === 0) {
    errors.push('recipe.variantSlots must declare at least one variant slot map (e.g. main)')
  }
  return errors.length === 0 ? { ok: true, value: raw as SubFamilyRecipe, errors: [] } : { ok: false, errors }
}
