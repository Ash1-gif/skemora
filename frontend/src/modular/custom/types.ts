/**
 * Level-3 Sparse Custom Showcase Contracts (`src/modular/custom/types.ts`).
 *
 * Replaces 1,203 copy-pasted manifests with thin, high-signal flagship showcases
 * supporting `mode: 'polish' | 'bespoke'` while keeping full `CustomArchitectureSpec` compatibility.
 */
import type { DomainFamilyId } from '../../engine/domains/types'
import type { ArchSpec } from '../../engine/spec'
import type { ArchetypeContext } from '../archetypes/types'
import type { DeclarativeBranchSpec } from '../grammar/types'

export type CustomShowcaseMode = 'polish' | 'bespoke'

export interface CustomStageDelta {
  label?: string
  badge?: string
  formula?: string
  summary?: string
  callout?: string
}

export interface CustomInnerBlockSpec {
  idSuffix: string
  label: string
  sublabel?: string
  kind: string
  expandable?: boolean
}

export interface CustomStageOverride extends CustomStageDelta {
  innerBlocks?: CustomInnerBlockSpec[]
}

export interface CustomArchitectureSpec {
  archKey: string
  displayName: string
  family: DomainFamilyId
  paperOrFamily: string
  architectureSummary: string
  distinctiveMechanisms: string[]
  accentColor?: string
  stageDeltas?: Record<string, CustomStageDelta>
  liveExplanationFocus?: string
  isCustomCurated: boolean
}

export interface CustomShowcaseRecord {
  id: string
  repoIds: string[]
  mode: CustomShowcaseMode
  family: DomainFamilyId
  subfamilyId: string
  archetypeId?: string
  displayName: string
  paperOrFamily: string
  architectureSummary: string
  distinctiveMechanisms: string[]
  accentColor?: string
  leftCallouts?: Array<{ title: string; detail: string }>
  rightCallouts?: Array<{ title: string; detail: string }>
  branches?: DeclarativeBranchSpec[]
  stageOverrides?: Record<string, CustomStageOverride>
  liveExplanationFocus?: string
  narrationOverrides?: Record<
    string,
    { headline?: string; summary?: string; formula?: string; analogy?: string }
  >
  customBuild?: (ctx: ArchetypeContext) => Partial<ArchSpec>
}

export function showcaseToCustomSpec(rec: CustomShowcaseRecord): CustomArchitectureSpec {
  const stageDeltas: Record<string, CustomStageDelta> | undefined = rec.stageOverrides
    ? Object.fromEntries(
        Object.entries(rec.stageOverrides).map(([k, v]) => [
          k,
          {
            label: v.label,
            badge: v.badge,
            formula: v.formula,
            summary: v.summary,
            callout: v.callout,
          },
        ])
      )
    : undefined
  return {
    archKey: rec.id,
    displayName: rec.displayName,
    family: rec.family,
    paperOrFamily: rec.paperOrFamily,
    architectureSummary: rec.architectureSummary,
    distinctiveMechanisms: rec.distinctiveMechanisms,
    accentColor: rec.accentColor,
    stageDeltas,
    liveExplanationFocus: rec.liveExplanationFocus,
    isCustomCurated: true,
  }
}
