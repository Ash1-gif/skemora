import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/TRELLIS-image-large",
  "archKey": "microsoft_trellis_image_large_arch",
  "family": "spatial_3d",
  "subfamilyId": "spatial_3d.3d_shape_generation",
  "priority": "P1",
  "displayName": "Microsoft TRELLIS",
  "paperOrFamily": "Microsoft Research (TRELLIS Structured 3D Latents)",
  "summary": "TRELLIS generates 3D assets in two rectified-flow stages: first synthesizing coarse sparse 64^3 voxel occupancy, then denoising DINOv2-conditioned Structured Latents (SLat) across active surface voxels into 3D Gaussians, Radiance Fields, or Textured Meshes.",
  "mechanisms": [
    "DINOv2 ViT-L image / text conditioning tokens feeding cross-attention",
    "Stage 1: Sparse 3D Structure Rectified-Flow DiT over 16^3 -> 64^3 occupancy",
    "Stage 2: Sparse Windowed SLat Flow Transformer on active surface voxels",
    "Multi-format 3D decoders (3D Gaussian Splats, NeRF, FlexiCubes Mesh)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "resolution": "64^3 sparse voxel SLat"
  },
  "diagram2d": {
    "inputLabel": "Point clouds, voxels, meshes, or multi-view images",
    "outputLabel": "3D pointmaps, Gaussian splats, meshes, or radiance fields",
    "leftCallouts": [
      {
        "title": "DINOv2 Conditioning",
        "detail": "Dense visual patch K/V cross-attn"
      },
      {
        "title": "Sparse SLat Voxels",
        "detail": "64^3 surface-only active tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 SLat Flow-DiT Layers",
        "detail": "D=1,024 · 16 heads · 3D Window Attn"
      },
      {
        "title": "Multi-Rep Decoders",
        "detail": "3DGS / Radiance Field / Mesh"
      }
    ],
    "stageOverrides": {
      "g3d_slat": {
        "innerBlocks": [
          {
            "idSuffix": "adaln1",
            "label": "AdaLN-Zero (t + cond)",
            "sublabel": "gamma_1, beta_1, alpha_1",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Two-Stage Sparse Structure -> SLat Flow-DiT Generator (TRELLIS)",
            "sublabel": "[N_active_voxels, D]",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "xattn",
            "label": "Prompt / Cond Cross-Attn",
            "sublabel": "K, V from conditioner",
            "kind": "cross_attn"
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "AdaLN Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "SwiGLU / GeGLU FFN",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res3",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Microsoft TRELLIS Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "g3d_cond",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "g3d_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "g3d_slat",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "g3d_dec",
        "archetype": "point_triplane"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Microsoft TRELLIS Live Walkthrough",
    "focusSummary": "Traces Microsoft TRELLIS across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "g3d_cond": {
        "headline": "Microsoft TRELLIS: Single-Image DINOv2 / Text Conditioning Encoder",
        "summary": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Microsoft TRELLIS (multi-stage latent tensor pipeline).",
        "formula": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
        "intuition": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_time": {
        "headline": "Microsoft TRELLIS: Rectified-Flow / Diffusion Denoising Step Schedule",
        "summary": "Schedules continuous rectified-flow velocity updates across coarse sparse structure and fine local 3D surface details. Configured on Microsoft TRELLIS (multi-stage latent tensor pipeline).",
        "formula": "t_emb = SinusoidMLP(t); S_t = (1-t)*eps + t*S_0",
        "intuition": "Transforms activations along 3D FLOW SCHEDULE inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_slat": {
        "headline": "Microsoft TRELLIS: Two-Stage Sparse Structure -> SLat Flow-DiT Generator (TRELLIS)",
        "summary": "First generates active occupied sparse 3D voxels (Stage 1), then runs Structured Latent (SLat) sparse-window DiT with image cross-attention (Stage 2). Configured on Microsoft TRELLIS (multi-stage latent tensor pipeline).",
        "formula": "O_t -> SparseOccupancy(64^3) -> SLat_Features = FlowDiT_XAttn(SparseAttn, C_img)",
        "intuition": "Transforms activations along SPARSE SLAT DIT inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_dec": {
        "headline": "Microsoft TRELLIS: Multi-Format Sparse 3D Decoder (Mesh / 3D Gaussians / Radiance)",
        "summary": "Decodes the unified Structured Latent cleanly into watertight textured meshes (FlexiCubes), 3D Gaussian Splats, or neural fields. Configured on Microsoft TRELLIS (multi-stage latent tensor pipeline).",
        "formula": "3DAsset = DecodeSLat(SLat) -> {TexturedGLB, 3DGS_Ply, RadianceGrid}",
        "intuition": "Transforms activations along MESH / 3DGS / NERF inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      }
    }
  }
})
