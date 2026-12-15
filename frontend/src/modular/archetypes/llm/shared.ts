/**
 * Shared Primitive-Enriched Pipeline Helpers (`src/modular/archetypes/llm/shared.ts`).
 *
 * Wraps the native 2D semantic layout, 3D Atlas, FlowTimeline, Walkthrough, and Narration
 * engines while letting matched Level-0 `ComponentPrimitive`s enrich nodes, stages, steps, and prose.
 */
import { buildFlowTimeline, type FlowStage, type FlowTimelineOptions, type VisionPatchGrid } from '../../../engine/semantic/flowSimulation'
import { buildSemanticTree } from '../../../engine/semantic/tree'
import type { DetailPreset, DiagramLayout, SemanticNode, WorkspaceState } from '../../../engine/semantic/types'
import { getWalkthroughSteps, type WalkthroughStep } from '../../../engine/semantic/walkthroughSteps'
import type { AtlasLayout, AtlasOptions } from '../../../visualization/diagram/atlas/core'
import type { ArchSpec } from '../../../engine/spec'
import { narrateStage, type StageNarration } from '../../../visualization/diagram/scene3dNarration'
import { getLayoutSolver, mountDeclarativeSideBranches, solveDiagramLayout, type SolverId } from '../../solvers'
import type { ArchetypeContext } from '../types'

export type AtlasBuilderFn = (spec: ArchSpec, opts: AtlasOptions) => AtlasLayout

let registeredAtlasBuilder: AtlasBuilderFn | null = null

export function registerAtlasBuilder(fn: AtlasBuilderFn): void {
  registeredAtlasBuilder = fn
}

export function getRegisteredAtlasBuilder(): AtlasBuilderFn | null {
  return registeredAtlasBuilder
}

export async function preloadAtlasBuilder(): Promise<AtlasBuilderFn> {
  if (!registeredAtlasBuilder) {
    const mod = await import('../../../visualization/diagram/atlas/buildAtlas')
    registeredAtlasBuilder = mod.buildModelAtlas
  }
  return registeredAtlasBuilder
}

function enrichTreeWithPrimitives(node: SemanticNode, ctx: ArchetypeContext, layer: number): SemanticNode {
  let current = node
  for (const prim of ctx.primitives) {
    if (prim.enrichSemanticNode) {
      current = prim.enrichSemanticNode({
        node: current,
        spec: ctx.fusedSpec,
        evidence: ctx.evidence,
        layer,
      })
    }
  }
  if (!current.children?.length) return current
  return {
    ...current,
    children: current.children.map(ch => enrichTreeWithPrimitives(ch, ctx, layer)),
  }
}

export function buildPrimitiveEnrichedTree(
  ctx: ArchetypeContext,
  selectedLayer: number,
  selectedVisionLayer = 0
): SemanticNode {
  const tree = buildSemanticTree(ctx.fusedSpec, ctx.evidence.inventory.tensors, selectedLayer, selectedVisionLayer)
  return enrichTreeWithPrimitives(tree, ctx, selectedLayer)
}

export function computeArchetypeSolverLayout(
  solverId: SolverId,
  tree: SemanticNode,
  ctx: ArchetypeContext,
  state: WorkspaceState
): DiagramLayout {
  const base = getLayoutSolver(solverId).solve({
    root: tree,
    spec: ctx.fusedSpec,
    state,
    schedule: ctx.evidence.schedule,
    archetypeId: ctx.detection.archetypeId,
  })
  return mountDeclarativeSideBranches(base, ctx.fusedSpec, state)
}

export function computeNativeLayout(tree: SemanticNode, ctx: ArchetypeContext, state: WorkspaceState): DiagramLayout {
  return solveDiagramLayout({
    root: tree,
    spec: ctx.fusedSpec,
    state,
    schedule: ctx.evidence.schedule,
    archetypeId: ctx.detection.archetypeId,
  })
}

export function buildSpecAtlas(spec: ArchSpec, opts: AtlasOptions): AtlasLayout {
  if (!registeredAtlasBuilder) {
    throw new Error('3D Atlas builder not registered yet. Mount Scene3DCanvas or await preloadAtlasBuilder() first.')
  }
  return registeredAtlasBuilder(spec, opts)
}

export function buildNativeAtlas(ctx: ArchetypeContext, opts: AtlasOptions): AtlasLayout {
  return buildSpecAtlas(ctx.fusedSpec, opts)
}

export function buildPrimitiveEnrichedTimeline(
  ctx: ArchetypeContext,
  tree: SemanticNode,
  layout: DiagramLayout,
  opts: FlowTimelineOptions
): FlowStage[] {
  const rawStages = buildFlowTimeline(ctx.fusedSpec, tree, layout, opts)
  return rawStages.map(stage => {
    let next = stage
    for (const prim of ctx.primitives) {
      if (prim.enrichFlowStage) {
        next = prim.enrichFlowStage(next, {
          spec: ctx.fusedSpec,
          evidence: ctx.evidence,
          selectedLayer: opts.selectedLayer,
          selectedVisionLayer: opts.selectedVisionLayer,
        })
      }
    }
    return next
  })
}

export function buildPrimitiveEnrichedSteps(
  ctx: ArchetypeContext,
  tree: SemanticNode,
  layout: DiagramLayout,
  preset: DetailPreset,
  selectedLayer: number,
  selectedVisionLayer: number
): WalkthroughStep[] {
  const steps = getWalkthroughSteps(ctx.fusedSpec, tree, layout, preset, selectedLayer, selectedVisionLayer)
  return steps.map(step => {
    let next = step
    for (const prim of ctx.primitives) {
      if (prim.enrichWalkthroughStep) {
        next = prim.enrichWalkthroughStep({
          step: next,
          spec: ctx.fusedSpec,
          evidence: ctx.evidence,
        })
      }
    }
    return next
  })
}

export function narratePrimitiveEnrichedStage(
  ctx: ArchetypeContext,
  stage: FlowStage,
  narrCtx: { tokens: string[]; grid: VisionPatchGrid | null; layer: number; visionLayer: number; seqLen?: number }
): StageNarration {
  let narration = narrateStage(stage, { spec: ctx.fusedSpec, ...narrCtx })
  for (const prim of ctx.primitives) {
    if (prim.narrate) {
      narration = prim.narrate(stage, narration, {
        spec: ctx.fusedSpec,
        evidence: ctx.evidence,
        layer: narrCtx.layer,
        visionLayer: narrCtx.visionLayer,
        tokens: narrCtx.tokens,
      })
    }
  }
  return narration
}
