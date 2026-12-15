import type { ModelEvidence } from '../evidence/types'
import type { DeclarativeArchitectureSpec, DeclarativeBranchSpec } from './types'

export const DECLARATIVE_ARCH_REGISTRY = new Map<string, DeclarativeArchitectureSpec>()

export function defineArchitecture(spec: DeclarativeArchitectureSpec): DeclarativeArchitectureSpec {
  const normalized: DeclarativeArchitectureSpec = {
    ...spec,
    match: {
      modelTypes: spec.match.modelTypes?.map(m => m.toLowerCase()),
      requiredTensors: spec.match.requiredTensors,
      optionalTensors: spec.match.optionalTensors,
      forbiddenTensors: spec.match.forbiddenTensors,
    },
    branches: spec.branches ? [...spec.branches] : undefined,
  }
  DECLARATIVE_ARCH_REGISTRY.set(spec.id, normalized)
  return normalized
}

export function getDeclarativeArchitecture(id: string): DeclarativeArchitectureSpec | undefined {
  return DECLARATIVE_ARCH_REGISTRY.get(id)
}

export function listDeclarativeArchitectures(): DeclarativeArchitectureSpec[] {
  return Array.from(DECLARATIVE_ARCH_REGISTRY.values())
}

export function matchDeclarativeArchitecture(evidence: ModelEvidence): DeclarativeArchitectureSpec | null {
  const modelType = String(evidence.rawConfig?.model_type ?? '').trim().toLowerCase()
  const tensorKeys = evidence.schedule.allTensors.map(t => t.key)

  let best: DeclarativeArchitectureSpec | null = null
  let bestScore = -1

  for (const spec of DECLARATIVE_ARCH_REGISTRY.values()) {
    const { modelTypes, requiredTensors, optionalTensors, forbiddenTensors } = spec.match

    if (forbiddenTensors?.some(pat => tensorKeys.some(k => new RegExp(pat, 'i').test(k)))) {
      continue
    }

    const typeMatched = Boolean(modelTypes?.length && modelType && modelTypes.includes(modelType))
    const hasRequiredRule = Boolean(requiredTensors?.length)
    const reqMatched = hasRequiredRule
      ? requiredTensors!.every(pat => tensorKeys.some(k => new RegExp(pat, 'i').test(k)))
      : false

    if (hasRequiredRule && !reqMatched) continue
    if (!typeMatched && !reqMatched) continue

    let score = (typeMatched ? 10 : 0) + (reqMatched ? requiredTensors!.length * 4 : 0)
    if (optionalTensors?.length) {
      score += optionalTensors.filter(pat => tensorKeys.some(k => new RegExp(pat, 'i').test(k))).length
    }

    if (score > bestScore) {
      bestScore = score
      best = spec
    }
  }

  return best
}

export function collectDeclarativeBranches(
  declarative: DeclarativeArchitectureSpec | null,
  showcaseBranches?: DeclarativeBranchSpec[],
): DeclarativeBranchSpec[] {
  const byId = new Map<string, DeclarativeBranchSpec>()
  for (const b of declarative?.branches ?? []) {
    byId.set(b.id, b)
  }
  for (const b of showcaseBranches ?? []) {
    byId.set(b.id, b)
  }
  return Array.from(byId.values())
}
