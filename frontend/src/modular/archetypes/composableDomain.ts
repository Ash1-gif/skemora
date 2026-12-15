/**
 * Level-1 Archetype: Composable Domain-Graph Archetype (`composable_domain`).
 * Covers all remaining non-text families (Video, Spatial-3D, Time-Series, Graph, Tabular,
 * Recommendation, Science/Physics, Bio/Omics, Robotics/Control, World Models, Geospatial,
 * Medical, Biosignal, Classical ML) preserving multi-column stages, innerBlocks & 3D motifs.
 */
import type { ArchetypeEngine } from './types'
import {
  buildNativeAtlas,
  buildPrimitiveEnrichedSteps,
  buildPrimitiveEnrichedTimeline,
  buildPrimitiveEnrichedTree,
  computeArchetypeSolverLayout,
  narratePrimitiveEnrichedStage,
} from './llm/shared'

export const COMPOSABLE_DOMAIN_ARCHETYPE: ArchetypeEngine = {
  id: 'composable_domain',
  displayName: 'Composable Multi-Column Domain Architecture Engine (18 Domains)',
  solverId: 'multi_branch',
  matches(detection) {
    return detection.archetypeId === 'composable_domain' || detection.archetypeId === 'structural'
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('multi_branch', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
