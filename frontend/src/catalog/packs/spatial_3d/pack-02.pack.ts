import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "tencent/Hunyuan3D-2.1"
    ],
    "displayName": "Hunyuan3D 2.1",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Hunyuan3D 2.1 (tencent/Hunyuan3D-2.1) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 171,454 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "tencent_hunyuan3d_2_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Hunyuan3D 2.1 (tencent/Hunyuan3D-2.1) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 171,454 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hunyuan3D 2.1 Live Walkthrough",
          "narration": "Traces Hunyuan3D 2.1 across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuan3d_2_1_ar.spotlight",
          "title": "Hunyuan3D 2.1: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Hunyuan3D 2.1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Hunyuan3D 2.1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/Hunyuan3D-2"
    ],
    "displayName": "Hunyuan3D-2.0",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Hunyuan3D-2.0 (tencent/Hunyuan3D-2) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 475,183 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "tencent_hunyuan3d_2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Hunyuan3D-2.0 (tencent/Hunyuan3D-2) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 475,183 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hunyuan3D-2.0 Live Walkthrough",
          "narration": "Traces Hunyuan3D-2.0 across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuan3d_2_arch.spotlight",
          "title": "Hunyuan3D-2.0: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Hunyuan3D-2.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Hunyuan3D-2.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/Hunyuan3D-2mini"
    ],
    "displayName": "Hunyuan3D-2mini",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Hunyuan3D-2mini (tencent/Hunyuan3D-2mini) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 76,519 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "tencent_hunyuan3d_2mini_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Hunyuan3D-2mini (tencent/Hunyuan3D-2mini) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 76,519 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hunyuan3D-2mini Live Walkthrough",
          "narration": "Traces Hunyuan3D-2mini across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuan3d_2mini_.spotlight",
          "title": "Hunyuan3D-2mini: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Hunyuan3D-2mini (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Hunyuan3D-2mini",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "yyfz233/Pi3"
    ],
    "displayName": "Pi3",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Pi3 (yyfz233/Pi3) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 458,105 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "yyfz233_pi3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Pi3 (yyfz233/Pi3) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 458,105 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Pi3 Live Walkthrough",
          "narration": "Traces Pi3 across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "yyfz233_pi3_arch.spotlight",
          "title": "Pi3: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Pi3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Pi3",
          "importance": 3
        }
      }
    ]
  }
])
