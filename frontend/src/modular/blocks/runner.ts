/**
 * Vertical BlockPlugin Execution Helpers (`src/modular/blocks/runner.ts`).
 *
 * Dispatches 2D tree building, FlowTimeline generation, Walkthrough steps,
 * Stage Narration, and Composable Sub-Step Blueprints directly to matching
 * `BlockPlugin` modules without duplicating logic inside legacy monoliths.
 */
import type { FlowStage } from '../../engine/semantic/flowSimulation'
import type { SemanticNode } from '../../engine/semantic/types'
import type { WalkthroughStep } from '../../engine/semantic/walkthroughSteps'
import type { SubStepBlueprint } from '../primitives/blueprintTypes'
import { findMatchingBlockPlugin, listBlockPlugins } from './registry'
import type {
  Block2DContext,
  BlockDetectContext,
  BlockFlowContext,
  BlockFlowStageInput,
  BlockNarrationContext,
  BlockPluginRole,
  BlockStageNarration,
  BlockWalkthroughContext,
} from './types'

export function runBlock2DForRole(
  role: BlockPluginRole,
  detectCtx: BlockDetectContext,
  buildCtx: Block2DContext,
): SemanticNode | null {
  const match = findMatchingBlockPlugin(role, detectCtx)
  if (!match || !match.plugin.build2D) return null
  return match.plugin.build2D(match.detected, buildCtx)
}

export function runBlockFlowStagesForRole(
  role: BlockPluginRole,
  detectCtx: BlockDetectContext,
  flowCtx: BlockFlowContext,
): FlowStage[] | null {
  const match = findMatchingBlockPlugin(role, detectCtx)
  if (!match || !match.plugin.buildFlowStages) return null
  return match.plugin.buildFlowStages(match.detected, flowCtx)
}

export function runBlockWalkthroughStepsForRole(
  role: BlockPluginRole,
  detectCtx: BlockDetectContext,
  walkCtx: BlockWalkthroughContext,
): WalkthroughStep[] | null {
  const match = findMatchingBlockPlugin(role, detectCtx)
  if (!match || !match.plugin.buildWalkthroughSteps) return null
  return match.plugin.buildWalkthroughSteps(match.detected, walkCtx)
}

export function runBlockNarration(
  stage: BlockFlowStageInput,
  ctx: BlockNarrationContext,
): BlockStageNarration | null {
  const detectCtx: BlockDetectContext = {
    spec: ctx.spec,
    layerIdx: ctx.layer,
  }
  for (const plugin of listBlockPlugins()) {
    if (!plugin.narrateStage) continue
    let detected = plugin.detect(detectCtx)
    if (detected === null && plugin.id === 'block.moe' && stage.id.startsWith('moe_')) {
      detected = plugin.detect({ spec: ctx.spec })
    }
    if (detected === null) continue
    const res = plugin.narrateStage(detected, stage, ctx)
    if (res) return res
  }
  return null
}

export function collectBlockComposableBlueprints(): Record<string, SubStepBlueprint[]> {
  const out: Record<string, SubStepBlueprint[]> = {}
  for (const plugin of listBlockPlugins()) {
    if (!plugin.composableBlueprints) continue
    Object.assign(out, plugin.composableBlueprints)
  }
  return out
}
