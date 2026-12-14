/**
 * Layer 0 Graph & Spatial 3D Domain Atomic Traits (`src/traits/graph_spatial.ts`):
 * gnn_message_passing, graph_attention, pointnet_set_abstraction, nerf_mlp_field,
 * gaussian_splat_head, geospatial_patch_encoder.
 */
import type { AtomicTrait } from '../core/ir'
import { makeDomainTrait } from './domainHelpers'

export const GRAPH_SPATIAL_TRAITS: AtomicTrait[] = [
  makeDomainTrait({
    id: 'gnn_message_passing',
    category: 'graph_spatial',
    displayName: 'Graph Message-Passing Aggregation (GCN / GraphSAGE / GIN)',
    role: 'mixer',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:gcn|sage|gin|mpnn|edge_conv|message_pass|lin_rel|lin_root).*weight'],
      optionalPatterns: ['(?:edge_encoder|node_encoder).*weight'],
    },
    formulaLatex: 'h_v^{(k)} = \\phi\\left(h_v^{(k-1)},\\, \\bigoplus_{u \\in \\mathcal{N}(v)} \\psi(h_v^{(k-1)}, h_u^{(k-1)}, e_{uv})\\right)',
    stageKind: 'graph_mp',
    preset2ChildLabel: 'Sparse Edge Gather + Permutation-Invariant Neighborhood Reduce',
    preset3OpLabel: 'Degree-Normalized Neighbor Message Combine',
    contrastTag: 'Sparse Topology O(|E|)',
    defaultBadge: 'Message Passing',
    tensorInLabel: s => (s.channelsIn ? `[|V|, ${s.channelsIn}] + Adj(|E|)` : '[|V|, D] + Adj'),
    tensorOutLabel: s => (s.channelsOut ? `[|V|, ${s.channelsOut}]` : '[|V|, D]'),
    buildNarration: s =>
      `Aggregates neighbor features strictly along observed graph edges (${s.primaryShapeText}, ${s.tensorCount} SafeTensors) rather than dense all-pairs token matrices.`,
    buildInsightCallout: () =>
      'Runtime scales O(|E|) with sparse edges rather than quadratic O(|V|^2), handling irregular graphs with millions of nodes.',
  }),
  makeDomainTrait({
    id: 'graph_attention',
    category: 'graph_spatial',
    displayName: 'Edge-Conditioned Graph Attention (GAT / Graphormer)',
    role: 'attention',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:gat|att_src|att_dst|att_l|att_r|spatial_pos_encoder).*weight'],
      optionalPatterns: ['(?:edge_attr_proj|centrality_encoder).*weight'],
    },
    formulaLatex: '\\alpha_{uv} = \\text{Softmax}_{u \\in \\mathcal{N}(v)}\\left(\\text{LeakyReLU}(a^T [Wh_v \\| Wh_u \\| e_{uv}])\\right)',
    stageKind: 'graph_attn',
    preset2ChildLabel: 'Node-Pair Score Bias + Edge Feature Injection',
    preset3OpLabel: 'Neighborhood Softmax Reweighting',
    contrastTag: 'Adaptive Edge Weights',
    defaultBadge: 'Graph Attention',
    tensorInLabel: s => (s.channelsIn ? `[|V|, ${s.channelsIn}]` : '[|V|, D]'),
    tensorOutLabel: s => (s.channelsOut ? `[|V|, ${s.channelsOut}]` : '[|V|, D]'),
    buildNarration: s =>
      `Computes learned importance coefficients across graph neighbors (${s.primaryShapeText}, ${s.tensorCount} SafeTensors) biased by shortest-path or bond edge descriptors.`,
    buildInsightCallout: () =>
      'Replaces uniform 1/deg(v) graph averaging with learned dynamic edge weighting over critical chemical or citation links.',
  }),
  makeDomainTrait({
    id: 'pointnet_set_abstraction',
    category: 'graph_spatial',
    displayName: 'Point-Cloud Set Abstraction / FPS Sampling',
    role: 'embedding',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:pointnet|sa\\d+|fps|ball_query|pt_transformer).*weight'],
      optionalPatterns: ['(?:xyz_proj).*weight'],
    },
    formulaLatex: 'f(S) = \\gamma\\left(\\max_{x_i \\in \\mathcal{B}(x_c)} h([x_i - x_c \\| f_i])\\right)',
    stageKind: 'spatial_pointcloud',
    preset2ChildLabel: 'Farthest-Point Sampling + Ball-Query Local Max-Pool',
    preset3OpLabel: 'Symmetric Max-Aggregation over Permutation',
    contrastTag: 'Unordered 3D Points',
    defaultBadge: 'PointNet SA',
    tensorInLabel: () => '[B, N_pts, 3 + C]',
    tensorOutLabel: s => (s.channelsOut ? `[B, N_cent, ${s.channelsOut}]` : '[B, N_cent, D]'),
    buildNarration: s =>
      `Applies shared per-point MLPs (${s.primaryShapeText}) inside local 3D ball neighborhoods followed by symmetric max pooling, ensuring output invariance to arbitrary point ordering.`,
    buildInsightCallout: () =>
      'Directly processes sparse XYZ point clouds without voxelizing empty 3D space into dense cubic grids.',
  }),
  makeDomainTrait({
    id: 'nerf_mlp_field',
    category: 'graph_spatial',
    displayName: 'Implicit Coordinate Radiance Field (NeRF / HashGrid)',
    role: 'ffn',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:nerf|density_net|sigma_net|rgb_net|hash_table|triplane).*weight'],
      optionalPatterns: ['(?:direction_enc).*weight'],
    },
    formulaLatex: '(\\sigma, c) = \\text{MLP}(\\gamma(x), d),\\; C(r) = \\sum_i T_i (1 - \\exp(-\\sigma_i \\delta_i)) c_i',
    stageKind: 'spatial_field',
    preset2ChildLabel: 'Fourier/Hash Coordinate Encoding + Volume Ray Marching',
    preset3OpLabel: 'Alpha Transmittance Ray Integrator',
    contrastTag: 'Continuous 3D Field',
    defaultBadge: 'Radiance Field',
    tensorInLabel: () => '[N_rays, N_samples, 3]',
    tensorOutLabel: () => '[N_rays, RGB + Density]',
    buildNarration: s =>
      `Evaluates continuous (x, y, z, view_dir) coordinates across ${s.tensorCount} field weights (${s.primaryShapeText}) to integrate volume density sigma and view-dependent color along camera rays.`,
    buildInsightCallout: () =>
      'Stores a whole 3D scene continuously in compact hash/MLP weights at sub-voxel resolution.',
  }),
  makeDomainTrait({
    id: 'gaussian_splat_head',
    category: 'graph_spatial',
    displayName: '3D Gaussian Splat Covariance & SH Head',
    role: 'head',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:gaussian|splat|sh_head|rotation_head|scaling_head|opacity_head).*weight'],
      optionalPatterns: ['(?:cov_head).*weight'],
    },
    formulaLatex: 'G(x) = \\exp\\left(-\\tfrac{1}{2}(x - \\mu)^T \\Sigma^{-1} (x - \\mu)\\right),\\; \\Sigma = R S S^T R^T',
    stageKind: 'spatial_splat',
    preset2ChildLabel: 'Gaussian Means, Quaternion Rotations, Opacity & SH Coeffs',
    preset3OpLabel: 'Differentiable 2D Tile Rasterization Covariance',
    contrastTag: 'Real-Time 100+ FPS 3D',
    defaultBadge: '3D Gaussian Splat',
    tensorInLabel: s => (s.channelsIn ? `[B, N_tokens, ${s.channelsIn}]` : '[B, N_tokens, D]'),
    tensorOutLabel: () => '[B, N_gaussians, 14+3*SH]',
    buildNarration: s =>
      `Regresses explicit anisotropic 3D Gaussians (${s.primaryShapeText}, ${s.tensorCount} splat parameter tensors: position, scale, rotation quaternion, opacity, spherical harmonics).`,
    buildInsightCallout: () =>
      'Rasterizes explicit 3D splats in a single pass (~100 FPS) instead of marching hundreds of MLP ray samples per pixel.',
  }),
  makeDomainTrait({
    id: 'geospatial_patch_encoder',
    category: 'graph_spatial',
    displayName: 'Multi-Spectral / Geo-Coordinate Earth Encoder',
    role: 'embedding',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:band_embed|spectral_proj|geo_embed|sat_patch|temporal_patch_embed).*weight'],
      optionalPatterns: ['(?:gsd_embed).*weight'],
    },
    formulaLatex: 'z = \\text{PatchEmbed}_{C_{bands}}(X) + \\text{PosEmbed}(\\text{GSD}, \\text{lat}, \\text{lon}, t)',
    stageKind: 'geospatial',
    preset2ChildLabel: 'Variable-Band Spectral Tokenizer + Ground-Sample-Distance Emb',
    preset3OpLabel: 'Lat/Lon Spherical Harmonic & Season Conditioning',
    contrastTag: 'Multi-Band Earth Obs',
    defaultBadge: 'Geo-Spectral Encoder',
    tensorInLabel: () => '[B, C_bands, T, H, W]',
    tensorOutLabel: s => (s.channelsOut ? `[B, N_patches, ${s.channelsOut}]` : '[B, N_patches, D]'),
    buildNarration: s =>
      `Adapts dynamically across 3–13+ multispectral/SAR satellite bands (${s.primaryShapeText}, ${s.tensorCount} geo tensors) conditioned on spatial GSD meters/pixel and acquisition coordinates.`,
    buildInsightCallout: () =>
      'Unifies Sentinel-2, Landsat, and SAR sensors into one backbone despite varying channel counts and pixel resolutions.',
  }),
]
