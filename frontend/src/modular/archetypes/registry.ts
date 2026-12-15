/**
 * Level-1 Archetype Registry (`src/modular/archetypes/registry.ts`).
 */
import type { DetectionResult, ModelEvidence } from '../evidence/types'
import type { ArchetypeEngine } from './types'

const ARCHETYPES = new Map<string, ArchetypeEngine>()

export function registerArchetypeEngine(engine: ArchetypeEngine): void {
  ARCHETYPES.set(engine.id, engine)
}

export function getArchetypeEngine(id: string): ArchetypeEngine | undefined {
  return ARCHETYPES.get(id)
}

export function listArchetypeEngines(): ArchetypeEngine[] {
  return Array.from(ARCHETYPES.values())
}

export function resolveArchetypeForEvidence(
  evidence: ModelEvidence,
  detection: DetectionResult
): ArchetypeEngine | undefined {
  const direct = ARCHETYPES.get(detection.archetypeId)
  if (direct) return direct
  return listArchetypeEngines().find(a => a.matches(detection, evidence))
}
