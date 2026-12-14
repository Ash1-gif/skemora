/**
 * Phase 1 Core IR: Layer 1 Family Blueprints & Layer 2 Sub-Family Recipes (`src/core/ir/taxonomy.ts`).
 * Enforces declarative sub-family composition over inheritance or UI coupling.
 */
import type { NormalizedConfig, ValidationResult } from './graph'
import { isNonEmptyString } from './graph'
import type { ExplanationBeat } from './storyboard'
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
  config: NormalizedConfig
  verifiedShapes?: Record<string, number[]>
  variantCount: number
}

export interface FamilyBlueprint {
  id: string
  displayName: string
  description: string
  macroLayout: MacroLayoutKind
  requiredSlots: string[]
  optionalSlots: string[]
  buildSkeleton(ctx: FamilyBlueprintContext): SubgraphFragment
  buildMacroBeats(ctx: FamilyBlueprintContext): ExplanationBeat[]
}

export type SlotAssignment =
  | string
  | {
      traitId: string
      options?: Record<string, unknown>
    }

export interface LayerScheduleRule {
  kind: 'homogeneous' | 'dense_prefix' | 'alternating_pattern' | 'explicit_layer_types'
  densePrefixKey?: string
  defaultDensePrefix?: number
  patternPeriod?: number
  periodKey?: string
  layerTypesKey?: string
  slotOverridesByVariant?: Record<string, Record<string, SlotAssignment>>
}

export interface SubFamilyRecipe {
  id: string
  familyId: string
  displayName: string
  match: {
    modelTypes?: string[]
    architectures?: string[]
    safeTensorSignatures?: string[]
  }
  slots: Record<string, SlotAssignment>
  layerSchedule?: LayerScheduleRule
  configMap: Record<string, string>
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
  if (!r.match || typeof r.match !== 'object') {
    errors.push('recipe.match must be an object')
  } else {
    const m = r.match as Record<string, unknown>
    const hasMatchRule =
      (Array.isArray(m.modelTypes) && m.modelTypes.length > 0) ||
      (Array.isArray(m.architectures) && m.architectures.length > 0) ||
      (Array.isArray(m.safeTensorSignatures) && m.safeTensorSignatures.length > 0)
    if (!hasMatchRule) {
      errors.push('recipe.match must declare at least one modelTypes, architectures, or safeTensorSignatures entry')
    }
  }
  if (!r.slots || typeof r.slots !== 'object' || Object.keys(r.slots).length === 0) {
    errors.push('recipe.slots must declare at least one slot assignment')
  }
  if (!r.configMap || typeof r.configMap !== 'object') {
    errors.push('recipe.configMap must be an object')
  }
  return errors.length === 0 ? { ok: true, value: raw as SubFamilyRecipe, errors: [] } : { ok: false, errors }
}
