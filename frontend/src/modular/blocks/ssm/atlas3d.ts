import { registerBlock3D } from '../atlas3dRegistry'
import type { BlockPlugin3D } from '../atlas3dTypes'
import { deltaSteps } from '../../../engine/semantic/delta'
import { ACT_COLOR, GAP_Y, featLen, fmtNum, type AtlasBlock } from '../../../visualization/diagram/atlas/core'
import { appendComposableSatellite3D } from '../../../visualization/diagram/atlas/domainFamilies'
import type { LayerCtx, MixerResult } from '../../../visualization/diagram/atlas/parts/context'

/** One state matrix per value head, shared across sequence positions. */
export function buildDelta3D(ctx: LayerCtx, input: AtlasBlock, top: number): MixerResult {
  const { b, cfg, H, T, WT, p, vecR, stream, layer, sk } = ctx
  const d = cfg.delta!
  const steps = deltaSteps(d, H)
  const projected = steps[0].width
  const weights = b.mk({
    id: `${p}w_delta_qkv`,
    name: 'W_QKV',
    desc: steps[0].subtitle,
    role: 'weight',
    right: vecR - WT - GAP_Y,
    w: featLen(H),
    top,
    h: featLen(projected),
    cells: [H, projected, 1],
    shape: `[${fmtNum(projected)}, ${fmtNum(H)}]`,
    stream,
    layer,
  })
  let y = top
  let prev = input
  // The standard output projection builder consumes the final gated activation.
  for (const step of steps.slice(0, -1)) {
    const state = step.id === 'delta_state'
    const qkv = step.id === 'delta_qkv'
    const block = b.mk({
      id: p + step.id,
      name: step.title,
      desc: step.subtitle,
      role: state ? 'agg' : 'act',
      right: vecR,
      w: state ? featLen(d.valueDim) : WT,
      top: y,
      h: featLen(state ? d.keyDim : step.width),
      d: state ? 6 : undefined,
      cells: state ? [d.valueDim, d.keyDim, d.valueHeads] : [T, step.width, 1],
      shape: state ? `[${d.valueHeads}, ${d.keyDim}, ${d.valueDim}]` : `[${T}, ${fmtNum(step.width)}]`,
      tokenAxis: state ? undefined : 'x',
      stream,
      layer,
    })
    b.flow(sk(step.id), qkv ? 'matmul' : 'map', [{ dst: block.id, a: prev.id, b: qkv ? weights.id : undefined }])
    b.flow(sk('attention'), 'focus', [], [block.id, weights.id])
    if (!qkv) b.arrow(`${p}to_${step.id}`, [prev.x, prev.y - prev.dy / 2], [block.x, y], ACT_COLOR, [sk(step.id)])
    prev = block
    y -= block.dy + GAP_Y
  }
  return { outputs: [prev], bottom: y + GAP_Y }
}

/** Fallback for layers without softmax attention (state-space / recurrent / conv token mixers). */
export function buildTokenMixer3D(ctx: LayerCtx, ln1: AtlasBlock, top: number): MixerResult {
  const { b, H, sk, stream, p, fH, vecR, layer } = ctx
  const y = top
  let bandBottom = ln1.y - ln1.dy / 2
  const vouts: AtlasBlock[] = []
  const mixer = b.mk({
    id: `${p}mixer`,
    name: 'Token mixer',
    desc: 'This layer mixes information across tokens without softmax attention (e.g. a state-space / recurrent block).',
    role: 'weight',
    right: vecR,
    w: fH,
    top: y,
    h: fH,
    cells: [H, H, 1],
    shape: `[${fmtNum(H)}, ${fmtNum(H)}]`,
    stream,
    layer,
  })
  vouts.push(mixer)
  b.flow(sk('attention'), 'focus', [], [mixer.id])
  bandBottom = Math.min(bandBottom, mixer.y - mixer.dy / 2)
  return { outputs: vouts, bottom: bandBottom }
}

export const ssm3dPlugin: BlockPlugin3D = {
  blockId: 'block.ssm',
  ownedFlowIds: ['delta_qkv', 'delta_conv', 'delta_state', 'delta_gate'],
  matchesMixer: cfg => Boolean(cfg.delta),
  labelMixer: () => 'Gated DeltaNet',
  buildMixer3D: buildDelta3D,
  matchesComposableNode: (node, spec) =>
    spec.subfamilyGraph?.domainFamily === 'text' && node.opKind === 'ssm',
  buildComposableMotif3D: ctx =>
    appendComposableSatellite3D(ctx, [
      {
        suffix: 'ssm_state',
        label: 'State h_t',
        desc: 'Fixed-size recurrent SSM hidden state',
        role: 'act',
        dxOff: -ctx.mainBlk.dx * 0.74,
        dyOff: 0,
        dzOff: -1.2,
        w: 7.6,
        h: 4.0,
        d: 1.2,
        cells: [8, 16, 1],
      },
    ]),
}

registerBlock3D(ssm3dPlugin)
