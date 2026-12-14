import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Zhengyi/CRM",
  "archKey": "zhengyi_crm_arch",
  "family": "spatial_3d",
  "subfamilyId": "spatial_3d.3d_shape_generation",
  "priority": "P5",
  "displayName": "CRM (Convolutional Reconstruction Model)",
  "paperOrFamily": "Zhengyi - Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)",
  "summary": "CRM (Convolutional Reconstruction Model) (Zhengyi/CRM) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Structured 3D Asset Diffusion & backbone (3d_shape_generation)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)"
  ],
  "diagram2d": {
    "inputLabel": "Point clouds, voxels, meshes, or multi-view images",
    "outputLabel": "3D pointmaps, Gaussian splats, meshes, or radiance fields",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Structured 3D Asset Diffusion &"
      }
    ],
    "rightCallouts": [
      {
        "title": "Structured 3D Asset",
        "detail": "Structured 3D Asset Diffusion"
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
    "focusLabel": "CRM (Convolutional Reconstruction Model) Tensor Flow",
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
    "tourTitle": "CRM (Convolutional Reconstruction Model) Live Walkthrough",
    "focusSummary": "Traces CRM (Convolutional Reconstruction Model) across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "g3d_cond": {
        "headline": "CRM (Convolutional Reconstruction Model): Single-Image DINOv2 / Text Conditioning Encoder",
        "summary": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on CRM (Convolutional Reconstruction Model) (multi-stage latent tensor pipeline).",
        "formula": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
        "intuition": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_time": {
        "headline": "CRM (Convolutional Reconstruction Model): Rectified-Flow / Diffusion Denoising Step Schedule",
        "summary": "Schedules continuous rectified-flow velocity updates across coarse sparse structure and fine local 3D surface details. Configured on CRM (Convolutional Reconstruction Model) (multi-stage latent tensor pipeline).",
        "formula": "t_emb = SinusoidMLP(t); S_t = (1-t)*eps + t*S_0",
        "intuition": "Transforms activations along 3D FLOW SCHEDULE inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_slat": {
        "headline": "CRM (Convolutional Reconstruction Model): Two-Stage Sparse Structure -> SLat Flow-DiT Generator (TRELLIS)",
        "summary": "First generates active occupied sparse 3D voxels (Stage 1), then runs Structured Latent (SLat) sparse-window DiT with image cross-attention (Stage 2). Configured on CRM (Convolutional Reconstruction Model) (multi-stage latent tensor pipeline).",
        "formula": "O_t -> SparseOccupancy(64^3) -> SLat_Features = FlowDiT_XAttn(SparseAttn, C_img)",
        "intuition": "Transforms activations along SPARSE SLAT DIT inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      },
      "g3d_dec": {
        "headline": "CRM (Convolutional Reconstruction Model): Multi-Format Sparse 3D Decoder (Mesh / 3D Gaussians / Radiance)",
        "summary": "Decodes the unified Structured Latent cleanly into watertight textured meshes (FlexiCubes), 3D Gaussian Splats, or neural fields. Configured on CRM (Convolutional Reconstruction Model) (multi-stage latent tensor pipeline).",
        "formula": "3DAsset = DecodeSLat(SLat) -> {TexturedGLB, 3DGS_Ply, RadianceGrid}",
        "intuition": "Transforms activations along MESH / 3DGS / NERF inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)."
      }
    }
  }
})
