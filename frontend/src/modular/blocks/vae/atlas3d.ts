import { registerBlock3D } from '../atlas3dRegistry'
import type {
  BlockPlugin3D,
  ComposableBlock3DMotifContext,
  ComposableBlock3DMotifResult,
} from '../atlas3dTypes'
import { WEIGHT_COLOR, type AtlasBlock, type FlowPair } from '../../../visualization/diagram/atlas/core'
import { inferVaeComponentKind } from './detect'

/**
 * 3D Composable Motif Builder for Latent VAE Encoder/Decoder (`block.vae`).
 * Renders a 3-level multi-scale spatial resolution pyramid along Z with bidirectional
 * data-flow arrows and latent reparameterization channel cues.
 */
export function buildVaeComposableMotif3D(
  ctx: ComposableBlock3DMotifContext,
): ComposableBlock3DMotifResult {
  const { b, node, mainBlk, opBlk, stageId, xc, y } = ctx
  const isEncoder = inferVaeComponentKind(node) === 'vae_encoder'
  const scales = isEncoder ? [1.05, 0.72, 0.44] : [0.44, 0.72, 1.05]
  const extraBlockIds: string[] = []
  const extraFocusIds: string[] = []
  const extraPairs: FlowPair[] = []

  let prev: AtlasBlock = mainBlk
  scales.forEach((scale, idx) => {
    const pyrId = `${node.id}__vae_lvl_${idx}`
    const zPos = -(idx + 1) * 2.4
    const pyrBlk = b.mk({
      id: pyrId,
      name: `${node.label} · Scale ${idx + 1}/3`,
      desc: isEncoder
        ? `VAE Encoder downsample stage ${idx + 1} (${Math.round(scale * 100)}% spatial footprint)`
        : `VAE Decoder upsample stage ${idx + 1} (${Math.round(scale * 100)}% spatial footprint)`,
      role: idx === scales.length - 1 ? (isEncoder ? 'act' : 'vision') : 'weight',
      xc: xc - 11 - idx * 1.4,
      top: y - idx * 2.4,
      z: zPos,
      w: Math.max(8, mainBlk.dx * scale),
      h: Math.max(3.2, mainBlk.dy * (0.52 + 0.14 * (2 - idx))),
      d: 1.5,
      cells: [Math.max(4, Math.round(mainBlk.cx * scale)), Math.min(256, 64 * (idx + 1)), 2],
      shape: `Scale ${idx + 1} (${Math.round(scale * 100)}% spatial)`,
      tokenAxis: 'x',
      stream: 'vision',
      meta: isEncoder ? `down_${idx + 1}` : `up_${idx + 1}`,
      label: idx === scales.length - 1 ? (isEncoder ? 'Latent z' : 'RGB Out') : null,
      labelSize: 0.65,
    })
    b.arrow(
      `arr_${pyrId}`,
      [prev.x - prev.dx / 2, prev.y],
      [pyrBlk.x + pyrBlk.dx / 2, pyrBlk.y],
      WEIGHT_COLOR,
      [stageId],
      0.8,
    )
    extraBlockIds.push(pyrId)
    extraFocusIds.push(pyrId)
    extraPairs.push({ dst: pyrId, a: prev.id, b: opBlk.id })
    prev = pyrBlk
  })

  return { extraBlockIds, extraFocusIds, extraPairs }
}

export const vae3dPlugin: BlockPlugin3D = {
  blockId: 'block.vae',
  ownedFlowIds: ['flow_vae_enc', 'flow_vae_dec'],
  matchesComposableNode: node => inferVaeComponentKind(node) !== null,
  buildComposableMotif3D: buildVaeComposableMotif3D,
}

registerBlock3D(vae3dPlugin)
