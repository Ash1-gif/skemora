import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "VAST-AI/TripoSG",
  "archKey": "vast_ai_triposg_arch",
  "family": "spatial_3d",
  "subfamilyId": "spatial_3d.3d_shape_generation",
  "priority": "P3",
  "displayName": "TripoSG",
  "paperOrFamily": "VAST-AI - Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)",
  "summary": "TripoSG (VAST-AI/TripoSG) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via TripoSGPipeline (21 layers, D=1024; 17,577 HF downloads).",
  "mechanisms": [
    "TripoSGPipeline backbone (TripoSGPipeline)",
    "21 layers with D=1024, 16 heads",
    "Subfamily family grammar: Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 21,
    "heads": 16
  },
  "diagram2d": {
    "inputLabel": "Point clouds, voxels, meshes, or multi-view images",
    "outputLabel": "3D pointmaps, Gaussian splats, meshes, or radiance fields",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "TripoSGPipeline"
      }
    ],
    "rightCallouts": [
      {
        "title": "21 layers / 16 heads",
        "detail": "D=1024 - TripoSGPipeline"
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
            "sublabel": "D=1024",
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
    "focusLabel": "TripoSG Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "g3d_cond",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "g3d_time",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "g3d_slat",
        "archetype": "dit_adaln",
        "headCount": 16
      },
      {
        "stageId": "g3d_dec",
        "archetype": "point_triplane",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "TripoSG Live Walkthrough",
    "focusSummary": "Traces TripoSG across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (21 layers, D=1024).",
    "stageNarrations": {
      "g3d_cond": {
        "headline": "TripoSG: Single-Image DINOv2 / Text Conditioning Encoder",
        "summary": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on TripoSG (D=1024).",
        "formula": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
        "intuition": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_time": {
        "headline": "TripoSG: Rectified-Flow / Diffusion Denoising Step Schedule",
        "summary": "Schedules continuous rectified-flow velocity updates across coarse sparse structure and fine local 3D surface details. Configured on TripoSG (D=1024).",
        "formula": "t_emb = SinusoidMLP(t); S_t = (1-t)*eps + t*S_0",
        "intuition": "Transforms activations along 3D FLOW SCHEDULE inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_slat": {
        "headline": "TripoSG: Two-Stage Sparse Structure -> SLat Flow-DiT Generator (TRELLIS)",
        "summary": "First generates active occupied sparse 3D voxels (Stage 1), then runs Structured Latent (SLat) sparse-window DiT with image cross-attention (Stage 2). Configured on TripoSG (D=1024).",
        "formula": "O_t -> SparseOccupancy(64^3) -> SLat_Features = FlowDiT_XAttn(SparseAttn, C_img)",
        "intuition": "Transforms activations along SPARSE SLAT DIT inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_dec": {
        "headline": "TripoSG: Multi-Format Sparse 3D Decoder (Mesh / 3D Gaussians / Radiance)",
        "summary": "Decodes the unified Structured Latent cleanly into watertight textured meshes (FlexiCubes), 3D Gaussian Splats, or neural fields. Configured on TripoSG (D=1024).",
        "formula": "3DAsset = DecodeSLat(SLat) -> {TexturedGLB, 3DGS_Ply, RadianceGrid}",
        "intuition": "Transforms activations along MESH / 3DGS / NERF inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      }
    }
  }
})
