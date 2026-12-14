import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ashawkey/LGM",
  "archKey": "ashawkey_lgm_arch",
  "family": "spatial_3d",
  "subfamilyId": "spatial_3d.gaussian_splatting",
  "priority": "P5",
  "displayName": "LGM",
  "paperOrFamily": "ashawkey - Explicit Anisotropic 3D Gaussian Splatting (3DGS)",
  "summary": "LGM (ashawkey/LGM) implements Explicit Anisotropic 3D Gaussian Splatting (3DGS) via Explicit Anisotropic 3D Gaussian (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Explicit Anisotropic 3D Gaussian backbone (gaussian_splatting)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Explicit Anisotropic 3D Gaussian Splatting (3DGS)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Point clouds, voxels, meshes, or multi-view images",
    "outputLabel": "3D pointmaps, Gaussian splats, meshes, or radiance fields",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Explicit Anisotropic 3D Gaussian"
      }
    ],
    "rightCallouts": [
      {
        "title": "Explicit Anisotropic 3D",
        "detail": "Explicit Anisotropic 3D"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LGM Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "gs_cloud",
        "archetype": "point_triplane"
      },
      {
        "stageId": "gs_proj",
        "archetype": "point_triplane"
      },
      {
        "stageId": "gs_sort",
        "archetype": "point_triplane"
      },
      {
        "stageId": "gs_rast",
        "archetype": "point_triplane"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "LGM Live Walkthrough",
    "focusSummary": "Traces LGM across Explicit Anisotropic 3D Gaussian Splatting (3DGS) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "gs_cloud": {
        "headline": "LGM: Anisotropic 3D Gaussian Primitive Cloud (XYZ, Cov, Opacity, SH)",
        "summary": "Stores explicit learnable 3D ellipsoids parameterized by centroids, quaternion rotation, scale, sigmoid opacity, and Spherical Harmonics view color. Configured on LGM (multi-stage latent tensor pipeline).",
        "formula": "G_i = (mu_i, R_i, s_i, alpha_i, SH_{0..3}); Sigma_i = R_i S_i S_i^T R_i^T",
        "intuition": "Transforms activations along 3D GAUSSIAN CLOUD inside Explicit Anisotropic 3D Gaussian Splatting (3DGS)."
      },
      "gs_proj": {
        "headline": "LGM: EWA Jacobian 3D -> 2D Screen Covariance Projection & Tile Cull",
        "summary": "Applies affine EWA splatting projection into camera view frustum and culls invisible splats per 16x16 screen tile. Configured on LGM (multi-stage latent tensor pipeline).",
        "formula": "Sigma' = J * W * Sigma_i * W^T * J^T [screen-space ellipse]",
        "intuition": "Transforms activations along EWA 2D PROJECTION inside Explicit Anisotropic 3D Gaussian Splatting (3DGS)."
      },
      "gs_sort": {
        "headline": "LGM: Per-Tile Radix Depth Sort & Parallel Visibility Dispatch",
        "summary": "Sorts Gaussian-tile intersections strictly front-to-back in GPU shared memory for exact order-dependent alpha compositing. Configured on LGM (multi-stage latent tensor pipeline).",
        "formula": "SortedIDs = GPURadixSort((tile_id << 32) | depth_f32)",
        "intuition": "Transforms activations along RADIX DEPTH SORT inside Explicit Anisotropic 3D Gaussian Splatting (3DGS)."
      },
      "gs_rast": {
        "headline": "LGM: Tile-Based Differentiable Alpha-Blending Pixel Rasterizer",
        "summary": "Evaluates directional SH color and composites ordered transparent splats at 100+ FPS with exact analytical splat gradients. Configured on LGM (multi-stage latent tensor pipeline).",
        "formula": "C(p) = sum_{i=1..N} c_i(view) * alpha_i * prod_{j=1..i-1}(1 - alpha_j)",
        "intuition": "Transforms activations along ALPHA RASTERIZER inside Explicit Anisotropic 3D Gaussian Splatting (3DGS)."
      }
    }
  }
})
