import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/map-anything-apache",
  "archKey": "facebook_map_anything_apache_arch",
  "family": "spatial_3d",
  "subfamilyId": "spatial_3d.multiview_reconstruction",
  "priority": "P3",
  "displayName": "MapAnything Apache",
  "paperOrFamily": "facebook - Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT)",
  "summary": "MapAnything Apache (facebook/map-anything-apache) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 110,212 HF downloads).",
  "mechanisms": [
    "Feed-Forward Multi-View 3D backbone (multiview_reconstruction)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT)"
  ],
  "diagram2d": {
    "inputLabel": "Point clouds, voxels, meshes, or multi-view images",
    "outputLabel": "3D pointmaps, Gaussian splats, meshes, or radiance fields",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Feed-Forward Multi-View 3D"
      }
    ],
    "rightCallouts": [
      {
        "title": "Feed-Forward Multi-View 3D",
        "detail": "Feed-Forward Multi-View 3D"
      }
    ],
    "stageOverrides": {
      "mv3d_xview": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Cross-View Alternating Frame & Global Epipolar Attention (DUSt3R / VGGT)",
            "sublabel": "[B, N_views*N_p, D]",
            "kind": "cross_attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "MapAnything Apache Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "mv3d_enc",
        "archetype": "point_triplane"
      },
      {
        "stageId": "mv3d_xview",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "mv3d_geo",
        "archetype": "point_triplane"
      },
      {
        "stageId": "mv3d_head",
        "archetype": "point_triplane"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "MapAnything Apache Live Walkthrough",
    "focusSummary": "Traces MapAnything Apache across Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mv3d_enc": {
        "headline": "MapAnything Apache: Multi-View Shared ViT Geometric Patch Encoder (CroCo / DINO)",
        "summary": "Extracts rich dense visual descriptors from unposed RGB camera frames independently using shared ViT weights. Configured on MapAnything Apache (multi-stage latent tensor pipeline).",
        "formula": "F_i = SharedViT(Image_i) + CamRayPos_i",
        "intuition": "Transforms activations along MULTI-VIEW VIT inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT)."
      },
      "mv3d_xview": {
        "headline": "MapAnything Apache: Cross-View Alternating Frame & Global Epipolar Attention (DUSt3R / VGGT)",
        "summary": "Matches corresponding pixels across multiple camera viewpoints via alternating intra-frame and global cross-view self-attention without camera poses. Configured on MapAnything Apache (multi-stage latent tensor pipeline).",
        "formula": "H_i, H_j = CrossAttn(H_i, H_j); GlobalFrameAttn(Concat_v H_v)",
        "intuition": "Transforms activations along CROSS-VIEW ATTN inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT)."
      },
      "mv3d_geo": {
        "headline": "MapAnything Apache: Canonical World Pointmap & Camera Pose Metric Estimator",
        "summary": "Aligns all views into a shared metric coordinate system (canonical View-1 frame) predicting dense 3D coordinates per pixel. Configured on MapAnything Apache (multi-stage latent tensor pipeline).",
        "formula": "X_world_i, Conf_i, Pose_i = DPT_3D(H_i)",
        "intuition": "Transforms activations along POINTMAP 3D inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT)."
      },
      "mv3d_head": {
        "headline": "MapAnything Apache: Dense Pointmaps (XYZ + Confidence) & 3D Mesh/Pose Output",
        "summary": "Outputs calibrated camera intrinsics, 6-DoF extrinsics, and dense colored 3D geometry in a single feed-forward pass. Configured on MapAnything Apache (multi-stage latent tensor pipeline).",
        "formula": "PointCloud = UnprojectConf(X_world_i, Conf_i > tau)",
        "intuition": "Transforms activations along 3D RECON OUT inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT)."
      }
    }
  }
})
