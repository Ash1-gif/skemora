import { registerBlock3D } from '../atlas3dRegistry'
import type {
  BlockPlugin3D,
  ComposableBlock3DMotifContext,
  ComposableBlock3DMotifResult,
} from '../atlas3dTypes'
import { inferUnetComponentKind } from './detect'

export function buildUnetComposableMotif3D(
  _ctx: ComposableBlock3DMotifContext,
): ComposableBlock3DMotifResult {
  return { extraBlockIds: [], extraFocusIds: [], extraPairs: [] }
}

export const unet3dPlugin: BlockPlugin3D = {
  blockId: 'block.unet',
  ownedFlowIds: ['flow_down_stages', 'flow_mid_bottleneck', 'flow_up_stages', 'flow_conv_pyramid'],
  matchesComposableNode: node => {
    const k = inferUnetComponentKind(node)
    return k === 'unet_down' || k === 'unet_bottleneck' || k === 'unet_up'
  },
  buildComposableMotif3D: buildUnetComposableMotif3D,
}

registerBlock3D(unet3dPlugin)
