/**
 * Level-1 Archetype: Causal Decoder LLM (`decoder_llm`).
 * Handles Dense (Llama/Qwen2.5/SmolLM/Gemma), Sparse MoE (Qwen3-MoE/Mixtral),
 * and MLA + Shared-Routed MoE (DeepSeek-V2/V3) via native Raschka layout + primitives.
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

export const DECODER_LLM_ARCHETYPE: ArchetypeEngine = {
  id: 'decoder_llm',
  displayName: 'Causal Decoder Transformer (Dense / MoE / MLA)',
  solverId: 'spine',
  matches(detection) {
    return detection.archetypeId === 'decoder_llm'
  },
  refineSpec({ fusedSpec, evidence }) {
    if (fusedSpec.modality === 'llm') return fusedSpec
    if (evidence.rawConfig?.is_encoder_decoder || fusedSpec.modality === 'encoder_decoder') return fusedSpec
    return fusedSpec
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('spine', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
