import { registerBlock3D } from '../atlas3dRegistry'
import type {
  BlockPlugin3D,
  ComposableBlock3DMotifContext,
  ComposableBlock3DMotifResult,
} from '../atlas3dTypes'
import {
  appendComposableSatellite3D,
  type ComposableSatelliteSpec,
} from '../../../visualization/diagram/atlas/domainFamilies'

function collectSpecializedSatellites(ctx: ComposableBlock3DMotifContext): ComposableSatelliteSpec[] {
  const { domainFamily: family, subfamilyId, node, mainBlk, nodeIndex, totalNodes } = ctx
  const isMidStage = nodeIndex === Math.floor(totalNodes / 2)
  const isHeadStage = nodeIndex === totalNodes - 1

  if ((family === 'spatial_3d' && (isMidStage || node.opKind === 'renderer')) || subfamilyId.includes('triplane')) {
    return [
      {
        suffix: 'tri_xy',
        label: 'Triplane XY',
        desc: 'Spatial X-Y planar feature sheet',
        role: 'vision',
        dxOff: -mainBlk.dx * 0.72,
        dyOff: 1.5,
        dzOff: -2.8,
        w: 7.5,
        h: 5.2,
        d: 0.5,
        cells: [16, 16, 1],
      },
      {
        suffix: 'tri_xz',
        label: 'Triplane XZ',
        desc: 'Orthogonal X-Z depth plane',
        role: 'adapter',
        dxOff: -mainBlk.dx * 0.72,
        dyOff: -4.6,
        dzOff: -5.2,
        w: 7.5,
        h: 2.2,
        d: 5.2,
        cells: [16, 1, 16],
      },
    ]
  }
  if ((family === 'video' || family === 'world_models') && (node.opKind === 'attention' || node.opKind === 'sampler' || isMidStage)) {
    const sats: ComposableSatelliteSpec[] = [
      {
        suffix: 'frame_t1',
        label: 'Frame t+1',
        desc: 'Next spatiotemporal frame latent slice',
        role: 'vision',
        dxOff: -mainBlk.dx * 0.75,
        dyOff: 0.5,
        dzOff: -3.5,
        w: 7.2,
        h: 5.0,
        d: 1.1,
        cells: [8, 8, 2],
      },
    ]
    if (family === 'world_models') {
      sats.push({
        suffix: 'action_rollout',
        label: 'Action z_{t+1}',
        desc: 'Closed-loop action-conditioned latent transition',
        role: 'adapter',
        dxOff: -mainBlk.dx * 0.75,
        dyOff: -5.8,
        dzOff: -1.5,
        w: 8.0,
        h: 3.2,
        d: 1.4,
        cells: [4, 16, 1],
      })
    }
    return sats
  }
  if (family === 'bio_omics' && (isMidStage || /pair|fold|structure/i.test(`${node.label} ${subfamilyId}`))) {
    return [
      {
        suffix: 'pairformer',
        label: '2D Pair Matrix',
        desc: 'Square [L, L, D_pair] residue-residue triangle update',
        role: 'agg',
        dxOff: -mainBlk.dx * 0.76,
        dyOff: 0.5,
        dzOff: -1.4,
        w: 8.6,
        h: 6.8,
        d: 1.0,
        cells: [12, 12, 1],
      },
    ]
  }
  if (family === 'science_physics' && isMidStage) {
    return [
      {
        suffix: 'fft_modes',
        label: 'FFT Modes k_x,k_y',
        desc: 'Truncated low-frequency Fourier spectral convolution',
        role: 'agg',
        dxOff: -mainBlk.dx * 0.76,
        dyOff: 0.5,
        dzOff: -1.6,
        w: 8.4,
        h: 5.6,
        d: 1.4,
        cells: [12, 12, 1],
      },
    ]
  }
  if (family === 'geospatial' && (nodeIndex === 0 || isMidStage)) {
    return [
      {
        suffix: 'bands',
        label: 'Spectral Bands',
        desc: 'Multispectral optical/SAR wavelength stack',
        role: 'vision',
        dxOff: -mainBlk.dx * 0.76,
        dyOff: 0.2,
        dzOff: -2.0,
        w: 8.2,
        h: 5.2,
        d: 2.4,
        cells: [6, 16, 4],
      },
    ]
  }
  if (family === 'graph' && isMidStage) {
    return [
      {
        suffix: 'nbr_l',
        label: 'Neighbor h_u',
        desc: '1-hop neighborhood message aggregation',
        role: 'act',
        dxOff: -mainBlk.dx * 0.78,
        dyOff: 1.0,
        dzOff: -1.5,
        w: 6.8,
        h: 3.8,
        d: 1.2,
        cells: [6, 16, 1],
      },
      {
        suffix: 'nbr_r',
        label: 'Edge e_{uv}',
        desc: 'Pairwise edge feature update',
        role: 'agg',
        dxOff: -mainBlk.dx * 0.78,
        dyOff: -4.0,
        dzOff: -2.5,
        w: 6.8,
        h: 3.8,
        d: 1.2,
        cells: [6, 16, 1],
      },
    ]
  }
  if ((family === 'classical_ml' || family === 'tabular') && isMidStage) {
    return [
      {
        suffix: 'leaf_l',
        label: 'Split <= tau',
        desc: 'Axis-aligned feature threshold left branch',
        role: 'act',
        dxOff: -mainBlk.dx * 0.78,
        dyOff: -0.5,
        dzOff: -1.2,
        w: 6.6,
        h: 3.4,
        d: 1.0,
        cells: [4, 8, 1],
      },
      {
        suffix: 'leaf_r',
        label: 'Split > tau',
        desc: 'Axis-aligned feature threshold right branch',
        role: 'agg',
        dxOff: -mainBlk.dx * 0.78,
        dyOff: -5.0,
        dzOff: -1.2,
        w: 6.6,
        h: 3.4,
        d: 1.0,
        cells: [4, 8, 1],
      },
    ]
  }
  if (family === 'robotics_control' && isHeadStage) {
    return [
      {
        suffix: 'horizon',
        label: 'Chunk H=50',
        desc: 'Continuous multi-step motor trajectory horizon',
        role: 'adapter',
        dxOff: -mainBlk.dx * 0.76,
        dyOff: 0,
        dzOff: -1.2,
        w: 10.2,
        h: 3.8,
        d: 1.5,
        cells: [16, 7, 1],
      },
    ]
  }
  if (family === 'time_series' && isHeadStage) {
    return [
      {
        suffix: 'quantiles',
        label: 'q10 / q50 / q90',
        desc: 'Probabilistic forecast distribution quantiles',
        role: 'agg',
        dxOff: -mainBlk.dx * 0.76,
        dyOff: 0,
        dzOff: -1.4,
        w: 9.2,
        h: 4.4,
        d: 1.4,
        cells: [12, 9, 1],
      },
    ]
  }
  if (family === 'recommendation' && (isMidStage || isHeadStage)) {
    return [
      {
        suffix: 'ann_score',
        label: 'Dot(u, v)',
        desc: 'Sublinear top-K MIPS candidate similarity',
        role: 'adapter',
        dxOff: -mainBlk.dx * 0.76,
        dyOff: 0,
        dzOff: -1.2,
        w: 7.6,
        h: 4.2,
        d: 1.2,
        cells: [8, 16, 1],
      },
    ]
  }
  if (family === 'medical' && nodeIndex === 0) {
    return [
      {
        suffix: 'ct_slices',
        label: 'Axial Slices D',
        desc: 'Volumetric CT/MRI slice progression',
        role: 'vision',
        dxOff: -mainBlk.dx * 0.76,
        dyOff: 0,
        dzOff: -2.6,
        w: 8.0,
        h: 5.4,
        d: 2.2,
        cells: [8, 8, 4],
      },
    ]
  }
  if (family === 'biosignal' && nodeIndex === 0) {
    return [
      {
        suffix: 'leads',
        label: 'Multi-Lead Bank',
        desc: 'Spatially mapped physiological channels (12-64ch)',
        role: 'act',
        dxOff: -mainBlk.dx * 0.76,
        dyOff: 0,
        dzOff: -1.4,
        w: 8.6,
        h: 4.2,
        d: 1.2,
        cells: [12, 8, 1],
      },
    ]
  }
  return []
}

export function buildSpecializedComposableMotif3D(
  ctx: ComposableBlock3DMotifContext,
): ComposableBlock3DMotifResult {
  const sats = collectSpecializedSatellites(ctx)
  if (sats.length === 0) {
    return { extraBlockIds: [], extraFocusIds: [], extraPairs: [] }
  }
  return appendComposableSatellite3D(ctx, sats)
}

export const specialized3dPlugin: BlockPlugin3D = {
  blockId: 'block.specialized',
  ownedFlowIds: [
    'flow_graph_mp',
    'flow_spatial_3d',
    'flow_sci_operator',
    'flow_ts_forecast',
    'flow_tabular',
    'flow_world_rollout',
  ],
  matchesComposableNode: (_node, spec) => {
    const family = spec.subfamilyGraph?.domainFamily
    return Boolean(
      family &&
        family !== 'text' &&
        family !== 'audio' &&
        family !== 'multimodal' &&
        family !== 'vision',
    )
  },
  buildComposableMotif3D: buildSpecializedComposableMotif3D,
}

registerBlock3D(specialized3dPlugin)
