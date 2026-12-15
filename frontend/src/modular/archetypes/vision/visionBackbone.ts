/**
 * Level-1 Archetype: Pure Vision Backbone (`vision_backbone`).
 * Handles ViT, SigLIP, CLIP-Vision, DINOv2, EVA-02, Swin via native `computePureVisionLayout`
 * and full `atlas.flows` parity (`image_input` -> `patch_embed` -> `vision_*` -> `vision_head`).
 */
import type { ArchetypeEngine } from '../types'
import {
  buildNativeAtlas,
  buildPrimitiveEnrichedSteps,
  buildPrimitiveEnrichedTimeline,
  buildPrimitiveEnrichedTree,
  computeArchetypeSolverLayout,
  narratePrimitiveEnrichedStage,
} from '../llm/shared'

export const VISION_BACKBONE_ARCHETYPE: ArchetypeEngine = {
  id: 'vision_backbone',
  displayName: 'Vision Transformer Backbone (ViT / SigLIP / DINOv2 / Swin)',
  solverId: 'spine',
  matches(detection) {
    return detection.archetypeId === 'vision_backbone'
  },
  refineSpec({ fusedSpec }) {
    // Keep pure vision layout crisp via native computePureVisionLayout unless explicitly non-native
    if (fusedSpec.modality === 'vision' && fusedSpec.vision) {
      return {
        ...fusedSpec,
        subfamilyGraph: null,
      }
    }
    return fusedSpec
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('spine', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
