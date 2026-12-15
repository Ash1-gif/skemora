import { registerBlock3D } from '../atlas3dRegistry'
import type { BlockPlugin3D } from '../atlas3dTypes'
import { WEIGHT_COLOR, fmtNum, type AtlasBlock } from '../../../visualization/diagram/atlas/core'
import type { LayerCtx, MixerResult } from '../../../visualization/diagram/atlas/parts/context'
import { buildSoftmaxAttention3D } from '../attention/atlas3d'

/**
 * 3D Atlas builder for Multi-Head Latent Attention (`block.mla`).
 * Wraps the shared attention head stack and attaches MLA's compressed KV latent
 * callout + `mla_latent_proj` / `mla_up_proj` / `rope` 3D flow bindings.
 */
export function buildMlaAttention3D(ctx: LayerCtx, ln1: AtlasBlock, top: number): MixerResult {
  const res = buildSoftmaxAttention3D(ctx, ln1, top)
  const { b, WT, sk, p, fH, wR, cfg } = ctx
  const ropePairs: Array<{ dst: string; a: string }> = []
  const latentPairs: Array<{ dst: string; a: string; b: string }> = []
  const upPairs: Array<{ dst: string; a: string }> = []

  for (let s = cfg.headsShown - 1; s >= 0; s--) {
    const hp = `${p}h${s}_`
    const hq = b.blockById.get(`${hp}q`)
    const hk = b.blockById.get(`${hp}k`)
    const hv = b.blockById.get(`${hp}v`)
    const hwq = b.blockById.get(`${hp}wq`)
    if (hq && hk) ropePairs.push({ dst: hq.id, a: hq.id }, { dst: hk.id, a: hk.id })
    if (hq && hwq) latentPairs.push({ dst: hq.id, a: ln1.id, b: hwq.id })
    if (hk && hv) upPairs.push({ dst: hk.id, a: hk.id }, { dst: hv.id, a: hv.id })
  }

  if (ropePairs.length > 0) b.flow(sk('rope'), 'map', ropePairs)
  if (latentPairs.length > 0) b.flow(sk('mla_latent_proj'), 'matmul', latentPairs)
  if (upPairs.length > 0) b.flow(sk('mla_up_proj'), 'map', upPairs)

  const h0q = b.blockById.get(`${p}h0_q`)
  if (h0q) {
    b.text({
      id: `${p}mla_badge`,
      text: `MLA: latent KV compression (${cfg.nh} heads, d_qk=${fmtNum(cfg.dh)})`,
      x: wR - fH,
      y: top + 6.4,
      z: 0.5,
      size: 1.05,
      weight: 650,
      color: WEIGHT_COLOR,
      stages: [sk('mla_latent_proj'), sk('mla_up_proj'), sk('attention')],
    })
  }
  void WT
  return res
}

export const mla3dPlugin: BlockPlugin3D = {
  blockId: 'block.mla',
  ownedFlowIds: ['mla_latent_proj', 'mla_up_proj', 'rope', 'attn_scores_softmax', 'attn_context'],
  adjustTextLayerCfg: (cfg, spec) => {
    const m = spec.attention?.mla
    if (!m || spec.attention?.kind !== 'MLA') return cfg
    return { ...cfg, mla: true, dh: m.qk_nope_head_dim + m.qk_rope_head_dim }
  },
  matchesMixer: cfg => cfg.hasAttention && Boolean(cfg.mla),
  labelMixer: cfg => `MLA (${cfg.nh} heads · latent KV)`,
  buildMixer3D: buildMlaAttention3D,
}

registerBlock3D(mla3dPlugin)
