import { registerBlock3D } from '../atlas3dRegistry'
import type {
  BlockPlugin3D,
  ComposableBlock3DMotifContext,
  ComposableBlock3DMotifResult,
} from '../atlas3dTypes'
import { inferDitComponentKind } from './detect'

export function buildDitComposableMotif3D(
  _ctx: ComposableBlock3DMotifContext,
): ComposableBlock3DMotifResult {
  return { extraBlockIds: [], extraFocusIds: [], extraPairs: [] }
}

export const dit3dPlugin: BlockPlugin3D = {
  blockId: 'block.dit',
  ownedFlowIds: ['flow_dit_backbone', 'flow_mmdit_blocks'],
  matchesComposableNode: (node, spec) =>
    spec.subfamilyGraph?.domainFamily !== 'video' && inferDitComponentKind(node) !== null,
  buildComposableMotif3D: buildDitComposableMotif3D,
}

registerBlock3D(dit3dPlugin)
