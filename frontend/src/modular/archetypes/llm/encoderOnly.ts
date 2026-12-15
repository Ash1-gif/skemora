/**
 * Level-1 Archetype: Bidirectional Encoder (`encoder_only`).
 * Handles BERT, RoBERTa, ModernBERT, DeBERTa, BGE/E5 dense text encoders.
 */
import type { ArchetypeEngine } from '../types'
import {
  buildNativeAtlas,
  buildPrimitiveEnrichedSteps,
  buildPrimitiveEnrichedTimeline,
  buildPrimitiveEnrichedTree,
  computeArchetypeSolverLayout,
  narratePrimitiveEnrichedStage,
} from './shared'

export const ENCODER_ONLY_ARCHETYPE: ArchetypeEngine = {
  id: 'encoder_only',
  displayName: 'Bidirectional Encoder Transformer (BERT / ModernBERT)',
  solverId: 'spine',
  matches(detection) {
    return detection.archetypeId === 'encoder_only'
  },
  refineSpec({ fusedSpec }) {
    if (fusedSpec.modality === 'encoder_only') return fusedSpec
    return {
      ...fusedSpec,
      modality: 'encoder_only',
      encoder_head_type: fusedSpec.encoder_head_type ?? 'pooler',
    }
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('spine', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
