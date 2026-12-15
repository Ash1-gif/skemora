/**
 * Level-1 Archetype: Encoder-Decoder Sequence-to-Sequence (`encoder_decoder`).
 * Handles T5, Flan-T5, BART, Whisper Seq2Seq, Florence-2, Switch-Transformers, Chronos.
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

export const ENCODER_DECODER_ARCHETYPE: ArchetypeEngine = {
  id: 'encoder_decoder',
  displayName: 'Encoder-Decoder Seq2Seq Transformer (T5 / BART / Whisper)',
  solverId: 'dual_column',
  matches(detection) {
    return detection.archetypeId === 'encoder_decoder'
  },
  refineSpec({ fusedSpec }) {
    if (fusedSpec.modality === 'encoder_decoder') return fusedSpec
    return {
      ...fusedSpec,
      modality: 'encoder_decoder',
      encoder_decoder: fusedSpec.encoder_decoder ?? {
        encoder_layers: fusedSpec.num_layers,
        decoder_layers: fusedSpec.num_layers,
        encoder_hidden_size: fusedSpec.hidden_size,
        decoder_hidden_size: fusedSpec.hidden_size,
        encoder_heads: fusedSpec.attention.num_heads,
        decoder_heads: fusedSpec.attention.num_heads,
        encoder_kv_heads: fusedSpec.attention.num_kv_heads,
        decoder_kv_heads: fusedSpec.attention.num_kv_heads,
        encoder_intermediate_size: fusedSpec.intermediate_size,
        decoder_intermediate_size: fusedSpec.intermediate_size,
      },
    }
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('dual_column', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
