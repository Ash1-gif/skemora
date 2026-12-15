/**
 * Choreography Mapper (`src/modular/choreography/mapper.ts`).
 *
 * Maps `FlowStage[]` + `BlockGraphIR` into synchronized `ChoreographyStep[]`
 * with semantic `MotionPrimitive`s and typed `SceneCommand[]`.
 */
import type { FlowStage } from '../../engine/semantic/flowSimulation'
import type { BlockGraphIR, BlockGraphNode } from '../graph/types'
import type { ChoreographyStep, MotionPrimitive, SceneCommand } from './types'

function resolveBlockForStage(stage: FlowStage, graph: BlockGraphIR): BlockGraphNode | null {
  const byFlow = graph.nodes.find(n => n.atlasFlowIds.includes(stage.id))
  if (byFlow) return byFlow

  for (const tid of stage.targetNodeIds) {
    const exact = graph.nodes.find(n => n.id === tid)
    if (exact) return exact
  }

  if (stage.id.startsWith('flow_')) {
    const rest = stage.id.slice('flow_'.length)
    const match = graph.nodes.find(n => rest === n.id || rest.startsWith(`${n.id}_`))
    if (match) return match
  }

  return null
}

export function inferMotionPrimitive(
  stage: FlowStage,
  matchedNode: BlockGraphNode | null
): MotionPrimitive {
  const sid = stage.id.toLowerCase()
  const vkind = stage.richMeta?.visualKind
  const ckind = stage.richMeta?.componentKind ?? matchedNode?.componentKind

  if (sid.includes('mla_') || vkind === 'vae_reparam' || vkind === 'vae_spatial' || matchedNode?.role === 'mla') {
    return 'compress_latent'
  }
  if (sid.includes('moe') || Boolean(stage.moeRouting) || ckind === 'moe_router' || matchedNode?.role === 'moe') {
    return 'route_topk'
  }
  if (vkind === 'adaln_mod' || ckind === 'dit_block' || ckind === 'timestep_schedule') {
    return 'adaln_modulate'
  }
  if (vkind === 'unet_skip' || ckind === 'unet_down' || ckind === 'unet_up' || matchedNode?.role === 'unet_down' || matchedNode?.role === 'unet_up') {
    return 'skip_bridge'
  }
  if (vkind === 'ssm_scan' || ckind === 'ssm_scan' || sid.startsWith('delta_') || matchedNode?.role === 'ssm') {
    return 'ssm_recurrence'
  }
  if (sid.includes('cross_attention') || sid.includes('enc_attention')) {
    return 'cross_attend'
  }
  if (sid.includes('patch_embed') || sid.includes('image_input') || vkind === 'conv_scan' || stage.animationKind === 'patchify') {
    return 'patchify'
  }
  if (stage.animationKind === 'softmax' || sid.includes('softmax') || sid.includes('scores')) {
    return 'softmax_select'
  }
  if (stage.animationKind === 'qkv' || sid.includes('attn_context') || sid.includes('qkv') || sid.includes('o_proj')) {
    return 'split_heads'
  }
  if (stage.animationKind === 'norm' || stage.animationKind === 'rope' || sid.includes('norm') || sid.includes('rope')) {
    return 'norm_scale'
  }
  if (stage.animationKind === 'residual' || sid.includes('residual') || sid === 'mm_fusion') {
    return 'residual_add'
  }
  return 'stream'
}

export function deriveChoreographyForTimeline(
  stages: FlowStage[],
  graph: BlockGraphIR
): ChoreographyStep[] {
  return stages.map(stage => {
    const matchedNode = resolveBlockForStage(stage, graph)
    const motion = inferMotionPrimitive(stage, matchedNode)
    const focusIds = stage.targetNodeIds.length > 0
      ? stage.targetNodeIds
      : matchedNode
        ? [matchedNode.id]
        : [graph.nodes[0]?.id ?? stage.id]

    const commands: SceneCommand[] = [
      {
        type: 'focusBlocks',
        blockIds: focusIds,
        dimOthers: true,
      },
      {
        type: 'animateMotion',
        flowId: stage.id,
        primitive: motion,
        fromPort: matchedNode?.ports.in[0],
        toPort: matchedNode?.ports.out[0],
        tensorShapeLabel: stage.tensorShape,
      },
    ]

    if (stage.layerRange && stage.layerRange.length >= 2) {
      commands.push({
        type: 'switchLayer',
        layerIndex: stage.layerRange[0],
        towerRole: stage.role === 'vision' ? 'vision' : 'text',
      })
    }

    const boundTensors = matchedNode?.claimedTensors ?? []
    if (boundTensors.length > 0) {
      commands.push({
        type: 'inspectTensors',
        tensorNames: boundTensors.slice(0, 4).map(t => t.name),
      })
    }

    return {
      stageId: stage.id,
      atlasFlowId: stage.id,
      motion,
      commands,
    }
  })
}
