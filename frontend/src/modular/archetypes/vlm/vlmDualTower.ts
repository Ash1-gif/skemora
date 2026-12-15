/**
 * Level-1 Archetype: Dual-Tower Multimodal VLM (`vlm_dual_tower`).
 *
 * Recursively composes:
 *   `VISION_BACKBONE_ARCHETYPE` (vision encoder)
 *   + `PROJECTOR_PRIMITIVE` (spatial merger / pixel-unshuffle / MLP adapter / M-RoPE)
 *   + `DECODER_LLM_ARCHETYPE` (language decoder trunk / GQA / MoE / hybrid schedule)
 * over the native `computeVlmLayout` renderer (preserving All/Vision/Projector/Text filter tabs
 * and separate Vision Layer selector).
 */
import type { ArchetypeEngine } from '../types'
import { DECODER_LLM_ARCHETYPE } from '../llm/decoderLLM'
import {
  buildNativeAtlas,
  buildPrimitiveEnrichedSteps,
  buildPrimitiveEnrichedTimeline,
  computeArchetypeSolverLayout,
  narratePrimitiveEnrichedStage,
} from '../llm/shared'
import { VISION_BACKBONE_ARCHETYPE } from '../vision/visionBackbone'

export const VLM_DUAL_TOWER_ARCHETYPE: ArchetypeEngine = {
  id: 'vlm_dual_tower',
  displayName: 'Dual-Tower Vision-Language Model (Vision + Projector + LLM)',
  solverId: 'dual_column',
  matches(detection) {
    return detection.archetypeId === 'vlm_dual_tower'
  },
  refineSpec(ctx) {
    const decoderRefined = DECODER_LLM_ARCHETYPE.refineSpec
      ? DECODER_LLM_ARCHETYPE.refineSpec(ctx)
      : ctx.fusedSpec
    // Preserve native dual-tower VLM layout (`computeVlmLayout`) without flattening into generic cards
    if (decoderRefined.modality === 'vlm' && decoderRefined.vision && decoderRefined.fusion) {
      return {
        ...decoderRefined,
        subfamilyGraph: null,
      }
    }
    return decoderRefined
  },
  buildSemanticTree(ctx, selectedLayer, selectedVisionLayer = 0) {
    // Shared Vision + Decoder primitive enrichment pass over the dual-tower semantic tree
    return VISION_BACKBONE_ARCHETYPE.buildSemanticTree(ctx, selectedLayer, selectedVisionLayer)
  },
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('dual_column', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
