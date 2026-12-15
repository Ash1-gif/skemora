/**
 * Solver 2: Heterogeneous & Periodic Layer Cycle (`cycle`).
 *
 * Composes `SPINE_SOLVER` while consuming `BlockScheduleIR` (staged dense->MoE warmups
 * or periodic Mamba / DeltaNet / Sliding+Full attention cycles) to annotate repeat boundaries
 * without altering Raschka vertical geometry or overlapping insets/callouts.
 */
import type { DiagramLayout } from '../../engine/semantic/types'
import { solveSpineLayout } from './spineSolver'
import type { LayoutSolver, LayoutSolverInput } from './types'

export function solveCycleLayout(input: LayoutSolverInput): DiagramLayout {
  const layout = solveSpineLayout(input)
  const schedule = input.schedule
  if (!schedule || input.state.focusedNodeId || !layout.repeatedBlockContainer) {
    return layout
  }

  const baseLabel = layout.repeatedBlockContainer.label ?? `${layout.repeatedBlockContainer.numLayers} × Blocks`
  let nextLabel = baseLabel

  if (
    schedule.pattern === 'periodic_cycle' &&
    schedule.cyclePeriod &&
    schedule.variants.length >= 2 &&
    !baseLabel.includes('cycle')
  ) {
    const periodTag = ` · ${schedule.cyclePeriod}-layer cycle (${schedule.variants.length} variants)`
    if (!baseLabel.includes('Hybrid') || !baseLabel.includes(String(schedule.cyclePeriod))) {
      nextLabel = `${baseLabel}${periodTag}`
    }
  } else if (
    schedule.pattern === 'staged_warmup' &&
    schedule.densePrefixCount > 0 &&
    !baseLabel.includes('warmup') &&
    !baseLabel.includes('Dense')
  ) {
    nextLabel = `${baseLabel} · Dense 0–${schedule.densePrefixCount - 1} + MoE ${schedule.densePrefixCount}–${Math.max(schedule.densePrefixCount, schedule.layerCount - 1)}`
  }

  if (nextLabel === baseLabel) return layout

  return {
    ...layout,
    repeatedBlockContainer: {
      ...layout.repeatedBlockContainer,
      label: nextLabel,
    },
  }
}

export const CYCLE_SOLVER: LayoutSolver = {
  id: 'cycle',
  displayName: 'Periodic Hybrid & Staged Cycle Solver',
  supportedModalities: ['llm'],
  solve: solveCycleLayout,
}
