import type { ConcreteTopologyNode } from '../../../engine/domains/types'
import type { BlockDetectContext } from '../types'

export type UnetBlueprintKind = 'unet_down' | 'unet_bottleneck' | 'unet_up' | 'conv_pyramid'

export interface UnetDetectedSpec {
  baseChannels: number
  hasDown: boolean
  hasBottleneck: boolean
  hasUp: boolean
  isConvPyramidOnly: boolean
}

export function inferUnetComponentKind(
  node: Pick<ConcreteTopologyNode, 'id' | 'label' | 'badge' | 'summary' | 'componentKind' | 'opKind'>,
  subfamilyId = '',
): UnetBlueprintKind | null {
  if (
    node.componentKind === 'unet_down' ||
    node.componentKind === 'unet_bottleneck' ||
    node.componentKind === 'unet_up' ||
    node.componentKind === 'conv_pyramid'
  ) {
    return node.componentKind
  }
  const text = `${node.id} ${node.label} ${node.badge} ${node.summary} ${subfamilyId}`.toLowerCase()
  if (/down_block|down block|unet.*enc|unet.*down|conv_in/.test(text)) return 'unet_down'
  if (/mid_block|mid bottleneck|unet.*mid|bottleneck/.test(text)) return 'unet_bottleneck'
  if (/up_block|up block|skip.*concat|unet.*up|unet.*dec/.test(text)) return 'unet_up'
  if (node.opKind === 'conv' || /conv|resnet|resblock|downsample|pyramid/.test(text)) {
    return 'conv_pyramid'
  }
  return null
}

export function detectUnet(ctx: BlockDetectContext): UnetDetectedSpec | null {
  const { spec } = ctx
  const nodes = spec.subfamilyGraph?.nodes ?? []
  const sfId = spec.subfamilyGraph?.subfamilyId ?? ''
  let hasDown = false
  let hasBottleneck = false
  let hasUp = false
  let hasConv = false
  for (const node of nodes) {
    const k = inferUnetComponentKind(node, sfId)
    if (k === 'unet_down') hasDown = true
    if (k === 'unet_bottleneck') hasBottleneck = true
    if (k === 'unet_up') hasUp = true
    if (k === 'conv_pyramid') hasConv = true
  }
  const hasStructuralUnet = Boolean(spec.structural?.componentNames?.some(c => /\bunet\b/i.test(c)))
  if (!hasDown && !hasBottleneck && !hasUp && !hasConv && !hasStructuralUnet) {
    return null
  }
  return {
    baseChannels: spec.hidden_size || 320,
    hasDown: hasDown || hasStructuralUnet,
    hasBottleneck: hasBottleneck || hasStructuralUnet,
    hasUp: hasUp || hasStructuralUnet,
    isConvPyramidOnly: hasConv && !hasDown && !hasBottleneck && !hasUp && !hasStructuralUnet,
  }
}
