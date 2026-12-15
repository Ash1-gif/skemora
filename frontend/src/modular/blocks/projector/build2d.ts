import type { SemanticNode } from '../../../engine/semantic/types'
import type { Block2DContext } from '../types'
import type { ProjectorDetectedSpec } from './detect'

export function buildMmFusion2D(detected: ProjectorDetectedSpec, ctx: Block2DContext): SemanticNode | null {
  const fusion = detected.fusion
  if (!fusion) return null
  const proj = detected.projector
  const tokStr = proj?.tokens_per_image != null ? `${proj.tokens_per_image}` : 'N_img'
  const h = ctx.hiddenSize
  return {
    id: 'mm_fusion',
    kind: 'mm_fusion',
    label: '⊕ Multimodal Token Fusion',
    sublabel: fusion.image_token_bidirectional
      ? `Scatter ${tokStr} image tokens (prefix-bidir) + text [B, S_total, ${h}]`
      : `Scatter ${tokStr} visual tokens into <image> slots [B, S_total, ${h}]`,
    badge: 'FUSION',
    component: 'projector',
    in_dim: h,
    out_dim: h,
    shape_str: `[B, S_text + ${tokStr}, ${h}]`,
    is_expandable: false,
    default_detail_level: 1,
    description: fusion.image_token_bidirectional
      ? 'Inserts projected image tokens into the text stream as a prefix-bidirectional visual span before causal decoder layers.'
      : 'Replaces <image> placeholder embeddings in the text sequence with projected visual tokens.',
  }
}

export function buildProjector2D(detected: ProjectorDetectedSpec, ctx: Block2DContext): SemanticNode {
  const proj = detected.projector
  const vision = detected.vision
  if (!proj || !vision) {
    return buildMmFusion2D(detected, ctx) ?? {
      id: 'vision_projector',
      kind: 'projector',
      label: 'Multimodal Projector',
      badge: 'PROJECTOR',
      component: 'projector',
      in_dim: ctx.hiddenSize,
      out_dim: ctx.hiddenSize,
      is_expandable: false,
      default_detail_level: 1,
    }
  }

  const { tref, findAny, resolveParamInfo, getShapeStr, linearShapeStr } = ctx.helpers
  const normTs = findAny('projector_norm', 'projector')
  const l1Ts = findAny('projector_linear1', 'projector')
  const l2Ts = findAny('projector_linear2', 'projector')
  const linTs = findAny('projector_linear', 'projector')
  const mergerTs = findAny('projector_merger', 'projector')
  const allProjTs = [...normTs, ...l1Ts, ...l2Ts, ...linTs, ...mergerTs]

  const children: SemanticNode[] = []
  let label = 'Multimodal Projector'
  let badge = 'PROJECTOR'
  const tokStr = proj.tokens_per_image != null ? `${proj.tokens_per_image} tokens` : 'N_merged'

  if (proj.kind === 'qwen_spatial_merger') {
    label = `${proj.spatial_merge_size}×${proj.spatial_merge_size} Spatial Merger`
    badge = 'MERGER'
    children.push(
      {
        id: 'proj_spatial_merge',
        kind: 'spatial_merge',
        label: `Concat ${proj.spatial_merge_size}×${proj.spatial_merge_size} Patches`,
        sublabel: `[N_p, ${vision.hidden_size}] → [N_p/${proj.spatial_merge_size ** 2}, ${proj.in_dim}]`,
        badge: 'RESHAPE',
        component: 'projector',
        shape_str: `[B, N_p/${proj.spatial_merge_size ** 2}, ${proj.in_dim}]`,
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_norm',
        kind: 'norm_1',
        label: 'Merger RMSNorm (ln_q)',
        sublabel: `[${vision.hidden_size}]`,
        badge: 'NORM',
        component: 'projector',
        tensors: normTs.map(tref),
        ...resolveParamInfo(normTs, vision.hidden_size),
        shape_str: normTs[0]?.shape ? getShapeStr(normTs[0].shape) : `[${vision.hidden_size}]`,
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_fc1',
        kind: 'fc1',
        label: 'Merger MLP 1 (mlp.0)',
        sublabel: `${proj.in_dim} → ${proj.hidden_dim ?? proj.in_dim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: l1Ts.map(tref),
        ...resolveParamInfo(l1Ts, proj.in_dim * (proj.hidden_dim ?? proj.in_dim)),
        shape_str: linearShapeStr(l1Ts, proj.in_dim, proj.hidden_dim ?? proj.in_dim),
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_act',
        kind: 'act_op',
        label: 'GELU Activation',
        badge: 'ACTIVATION',
        component: 'projector',
        shape_str: `[B, N_merged, ${proj.hidden_dim ?? proj.in_dim}]`,
        is_expandable: false,
        default_detail_level: 3,
      },
      {
        id: 'proj_fc2',
        kind: 'fc2',
        label: 'Merger MLP 2 (mlp.2)',
        sublabel: `${proj.hidden_dim ?? proj.in_dim} → ${proj.out_dim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: l2Ts.map(tref),
        ...resolveParamInfo(l2Ts, (proj.hidden_dim ?? proj.in_dim) * proj.out_dim),
        shape_str: linearShapeStr(l2Ts, proj.hidden_dim ?? proj.in_dim, proj.out_dim),
        is_expandable: false,
        default_detail_level: 2,
      },
    )
  } else if (proj.kind === 'pixel_unshuffle_mlp') {
    label = `Pixel-Unshuffle (${proj.downsample_ratio ?? 0.5}) + MLP1`
    badge = 'UNSHUFFLE'
    children.push(
      {
        id: 'proj_pixel_unshuffle',
        kind: 'pixel_unshuffle',
        label: '2×2 Pixel-Unshuffle',
        sublabel: `${vision.hidden_size} → ${proj.in_dim} (${tokStr})`,
        badge: 'RESHAPE',
        component: 'projector',
        shape_str: `[B, ${tokStr}, ${proj.in_dim}]`,
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_norm',
        kind: 'norm_1',
        label: 'Projector LayerNorm (mlp1.0)',
        sublabel: `[${proj.in_dim}]`,
        badge: 'NORM',
        component: 'projector',
        tensors: normTs.map(tref),
        ...resolveParamInfo(normTs, 2 * proj.in_dim),
        shape_str: normTs[0]?.shape ? getShapeStr(normTs[0].shape) : `[${proj.in_dim}]`,
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_fc1',
        kind: 'fc1',
        label: 'Projector Linear 1 (mlp1.1)',
        sublabel: `${proj.in_dim} → ${proj.hidden_dim ?? proj.out_dim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: l1Ts.map(tref),
        ...resolveParamInfo(l1Ts, proj.in_dim * (proj.hidden_dim ?? proj.out_dim)),
        shape_str: linearShapeStr(l1Ts, proj.in_dim, proj.hidden_dim ?? proj.out_dim),
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_act',
        kind: 'act_op',
        label: 'GELU Activation',
        badge: 'ACTIVATION',
        component: 'projector',
        is_expandable: false,
        default_detail_level: 3,
      },
      {
        id: 'proj_fc2',
        kind: 'fc2',
        label: 'Projector Linear 2 (mlp1.3)',
        sublabel: `${proj.hidden_dim ?? proj.out_dim} → ${proj.out_dim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: l2Ts.map(tref),
        ...resolveParamInfo(l2Ts, (proj.hidden_dim ?? proj.out_dim) * proj.out_dim),
        shape_str: linearShapeStr(l2Ts, proj.hidden_dim ?? proj.out_dim, proj.out_dim),
        is_expandable: false,
        default_detail_level: 2,
      },
    )
  } else if (proj.kind === 'gemma3_avg_pool_proj') {
    label = `AvgPool2d + Linear (${tokStr})`
    badge = 'POOL+PROJ'
    children.push(
      {
        id: 'proj_avg_pool',
        kind: 'avg_pool_2d',
        label: `AvgPool2d (${proj.spatial_merge_size}×${proj.spatial_merge_size})`,
        sublabel: `${vision.num_patches ?? 'N_p'} → ${tokStr}`,
        badge: 'POOL',
        component: 'projector',
        shape_str: `[B, ${tokStr}, ${proj.in_dim}]`,
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_norm',
        kind: 'norm_1',
        label: 'mm_soft_emb_norm',
        sublabel: `[${proj.in_dim}]`,
        badge: 'NORM',
        component: 'projector',
        tensors: normTs.map(tref),
        ...resolveParamInfo(normTs, proj.in_dim),
        shape_str: normTs[0]?.shape ? getShapeStr(normTs[0].shape) : `[${proj.in_dim}]`,
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_linear',
        kind: 'fc1',
        label: 'mm_input_projection',
        sublabel: `${proj.in_dim} → ${proj.out_dim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: linTs.map(tref),
        ...resolveParamInfo(linTs, proj.in_dim * proj.out_dim),
        shape_str: linearShapeStr(linTs, proj.in_dim, proj.out_dim),
        is_expandable: false,
        default_detail_level: 2,
      },
    )
  } else if (proj.kind === 'pixtral_patch_merger') {
    label = `Pixtral Patch Merger (${proj.spatial_merge_size}×${proj.spatial_merge_size})`
    badge = 'MERGER'
    const hasMlp = l1Ts.length > 0 || l2Ts.length > 0
    const mergerOutDim = hasMlp ? vision.hidden_size : proj.out_dim
    if (normTs.length > 0) {
      children.push({
        id: 'proj_norm',
        kind: 'norm_1',
        label: 'Projector RMSNorm',
        sublabel: `[${vision.hidden_size}]`,
        badge: 'NORM',
        component: 'projector',
        tensors: normTs.map(tref),
        ...resolveParamInfo(normTs, vision.hidden_size),
        shape_str: normTs[0]?.shape ? getShapeStr(normTs[0].shape) : `[${vision.hidden_size}]`,
        is_expandable: false,
        default_detail_level: 2,
      })
    }
    children.push(
      {
        id: 'proj_spatial_merge',
        kind: 'spatial_merge',
        label: `Patch Merge (${proj.spatial_merge_size}×${proj.spatial_merge_size})`,
        sublabel: `${vision.hidden_size} → ${proj.in_dim}`,
        badge: 'RESHAPE',
        component: 'projector',
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_linear',
        kind: 'fc1',
        label: 'Merging Projection',
        sublabel: `${proj.in_dim} → ${mergerOutDim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: mergerTs.map(tref),
        ...resolveParamInfo(mergerTs, proj.in_dim * mergerOutDim),
        shape_str: linearShapeStr(mergerTs, proj.in_dim, mergerOutDim),
        is_expandable: false,
        default_detail_level: 2,
      },
    )
    if (l1Ts.length > 0) {
      children.push({
        id: 'proj_fc1',
        kind: 'fc1',
        label: 'Projector Linear 1',
        sublabel: `${vision.hidden_size} → ${proj.out_dim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: l1Ts.map(tref),
        ...resolveParamInfo(l1Ts, vision.hidden_size * proj.out_dim),
        shape_str: linearShapeStr(l1Ts, vision.hidden_size, proj.out_dim),
        is_expandable: false,
        default_detail_level: 2,
      })
    }
    if (l1Ts.length > 0 && l2Ts.length > 0) {
      children.push({
        id: 'proj_act',
        kind: 'act_op',
        label: 'GELU Activation',
        badge: 'ACTIVATION',
        component: 'projector',
        is_expandable: false,
        default_detail_level: 3,
      })
    }
    if (l2Ts.length > 0) {
      children.push({
        id: 'proj_fc2',
        kind: 'fc2',
        label: 'Projector Linear 2',
        sublabel: `${proj.out_dim} → ${proj.out_dim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: l2Ts.map(tref),
        ...resolveParamInfo(l2Ts, proj.out_dim * proj.out_dim),
        shape_str: linearShapeStr(l2Ts, proj.out_dim, proj.out_dim),
        is_expandable: false,
        default_detail_level: 2,
      })
    }
  } else if (proj.kind === 'mlp2x_gelu') {
    label = '2-Layer MLP Projector'
    badge = 'MLP PROJ'
    const hProj = proj.hidden_dim ?? proj.out_dim
    children.push(
      {
        id: 'proj_fc1',
        kind: 'fc1',
        label: 'Projector Linear 1',
        sublabel: `${proj.in_dim} → ${hProj}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: l1Ts.map(tref),
        ...resolveParamInfo(l1Ts, proj.in_dim * hProj),
        shape_str: linearShapeStr(l1Ts, proj.in_dim, hProj),
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: 'proj_act',
        kind: 'act_op',
        label: `${(proj.activation || 'gelu').toUpperCase()} Activation`,
        badge: 'ACTIVATION',
        component: 'projector',
        is_expandable: false,
        default_detail_level: 3,
      },
      {
        id: 'proj_fc2',
        kind: 'fc2',
        label: 'Projector Linear 2',
        sublabel: `${hProj} → ${proj.out_dim}`,
        badge: 'LINEAR',
        component: 'projector',
        tensors: l2Ts.map(tref),
        ...resolveParamInfo(l2Ts, hProj * proj.out_dim),
        shape_str: linearShapeStr(l2Ts, hProj, proj.out_dim),
        is_expandable: false,
        default_detail_level: 2,
      },
    )
  } else {
    label = vision.intermediate_layers_indices?.length ? 'Multi-Layer Concat + Linear' : 'Linear Projector'
    badge = 'PROJECTOR'
    if (vision.intermediate_layers_indices?.length) {
      children.push({
        id: 'proj_multilayer_concat',
        kind: 'spatial_merge',
        label: `Concat Layers [${vision.intermediate_layers_indices.join(',')}]`,
        sublabel: `${vision.hidden_size} × ${1 + vision.intermediate_layers_indices.length} = ${proj.in_dim}`,
        badge: 'CONCAT',
        component: 'projector',
        shape_str: `[B, N_tiles·N_tok, ${proj.in_dim}]`,
        is_expandable: false,
        default_detail_level: 2,
      })
    }
    children.push({
      id: 'proj_linear',
      kind: 'fc1',
      label: 'Linear Projection',
      sublabel: `${proj.in_dim} → ${proj.out_dim}`,
      badge: 'LINEAR',
      component: 'projector',
      tensors: linTs.map(tref),
      ...resolveParamInfo(linTs, proj.in_dim * proj.out_dim),
      shape_str: linearShapeStr(linTs, proj.in_dim, proj.out_dim),
      is_expandable: false,
      default_detail_level: 2,
    })
  }

  return {
    id: 'vision_projector',
    kind: 'projector',
    label,
    sublabel: `${proj.in_dim} → ${proj.out_dim} (${tokStr})`,
    badge,
    component: 'projector',
    tensors: allProjTs.map(tref),
    ...resolveParamInfo(allProjTs, proj.estimated_params),
    in_dim: proj.in_dim,
    out_dim: proj.out_dim,
    shape_str: `[B, ${tokStr}, ${proj.out_dim}]`,
    dtype: allProjTs[0]?.dtype || null,
    is_expandable: children.length > 0,
    default_detail_level: 1,
    children,
    description: `Projects and aligns visual features (${proj.kind}) into the LLM hidden dimension ${proj.out_dim}.`,
    evidence: allProjTs[0]?.name || `projector (${proj.kind})`,
  }
}
