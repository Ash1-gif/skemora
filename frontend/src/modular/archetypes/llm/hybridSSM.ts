/**
 * Level-1 Archetype: Hybrid SSM / Linear Attention (`hybrid_ssm`).
 * Handles Jamba (Mamba+Attention+MoE), Qwen3-Next/Qwen3.5 (Gated DeltaNet + Full Attn),
 * Nemotron-H, Zamba, and RWKV via native Raschka layout + BlockScheduleIR cycle fusion.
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

export const HYBRID_SSM_ARCHETYPE: ArchetypeEngine = {
  id: 'hybrid_ssm',
  displayName: 'Hybrid Sequence Mixer (Mamba / DeltaNet / RWKV + Attention)',
  solverId: 'cycle',
  matches(detection, evidence) {
    return (
      detection.archetypeId === 'hybrid_ssm' ||
      evidence.schedule.pattern === 'periodic_cycle'
    )
  },
  refineSpec({ fusedSpec, evidence }) {
    const sch = evidence.schedule
    if (sch.pattern !== 'periodic_cycle' || !sch.cyclePeriod) {
      return fusedSpec
    }
    const inferredNote =
      fusedSpec.hybrid_note ??
      `Periodic ${sch.cyclePeriod}-layer hybrid schedule detected from SafeTensors (${sch.variants.length} structural block variants across ${sch.layerCount} layers)`

    let inferredLayerTypes = fusedSpec.layer_types ?? null
    if (!inferredLayerTypes && sch.layerCount > 0 && sch.variants.length >= 2) {
      inferredLayerTypes = Array.from({ length: sch.layerCount }, (_, idx) => {
        const vid = sch.variantMap[idx] ?? 0
        const v = sch.variants.find(cluster => cluster.variantId === vid)
        return v?.inferredLabel ?? `variant_${vid}`
      })
    }

    return {
      ...fusedSpec,
      hybrid_note: inferredNote,
      ...(inferredLayerTypes ? { layer_types: inferredLayerTypes } : {}),
    }
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('cycle', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage(ctx, stage, narrCtx) {
    const base = narratePrimitiveEnrichedStage(ctx, stage, narrCtx)
    const period = ctx.evidence.schedule.cyclePeriod
    if (period && (stage.id === 'attention' || stage.id === 'qkv_proj')) {
      return {
        ...base,
        analogy:
          base.analogy ??
          `Hybrid periodic block schedule (cycle period ${period}, ${ctx.evidence.schedule.variants.length} distinct layer variants).`,
      }
    }
    return base
  },
}
