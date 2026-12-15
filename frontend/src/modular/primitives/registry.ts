/**
 * Expandable Foundation Component Registry (`src/modular/primitives/registry.ts`).
 */
import type { ArchSpec } from '../../engine/spec'
import type { ModelEvidence } from '../evidence/types'
import type { ComponentPrimitive } from './types'

const PRIMITIVES = new Map<string, ComponentPrimitive<any>>()

export function registerPrimitive(primitive: ComponentPrimitive<any>): void {
  PRIMITIVES.set(primitive.id, primitive)
}

export function getPrimitive(id: string): ComponentPrimitive<any> | undefined {
  return PRIMITIVES.get(id)
}

export function listPrimitives(): ComponentPrimitive<any>[] {
  return Array.from(PRIMITIVES.values())
}

export function resolveMatchingPrimitives(
  evidence: ModelEvidence,
  spec?: ArchSpec
): ComponentPrimitive<any>[] {
  return listPrimitives().filter(p => p.matchesEvidence(evidence, spec))
}
