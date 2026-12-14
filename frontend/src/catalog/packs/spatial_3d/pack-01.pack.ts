import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "Ruicheng/moge-2-vitl"
    ],
    "displayName": "moge-2-vitl",
    "extendsSubFamily": "spatial_3d.multiview_reconstruction",
    "curatedSummary": "moge-2-vitl (Ruicheng/moge-2-vitl) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ruicheng_moge_2_vitl_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Feed-Forward Multi-View 3D",
        "tooltip": "moge-2-vitl (Ruicheng/moge-2-vitl) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "moge-2-vitl Live Walkthrough",
          "narration": "Traces moge-2-vitl across Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ruicheng_moge_2_vitl_arc.spotlight",
          "title": "moge-2-vitl: Multi-View Shared ViT Geometric Patch Encoder (CroCo / DINO)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_i = SharedViT(Image_i) + CamRayPos_i",
          "narration": "Extracts rich dense visual descriptors from unposed RGB camera frames independently using shared ViT weights. Configured on moge-2-vitl (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-VIEW VIT inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT).",
          "contrastTag": "moge-2-vitl",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Stable-X/trellis-normal-v0-1"
    ],
    "displayName": "Hi3DGen",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Hi3DGen (Stable-X/trellis-normal-v0-1) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 19,240 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stable_x_trellis_normal_v0_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Hi3DGen (Stable-X/trellis-normal-v0-1) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 19,240 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hi3DGen Live Walkthrough",
          "narration": "Traces Hi3DGen across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stable_x_trellis_normal_.spotlight",
          "title": "Hi3DGen: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Hi3DGen (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Hi3DGen",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "TencentARC/InstantMesh"
    ],
    "displayName": "TencentARC InstantMesh",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "TencentARC InstantMesh (TencentARC/InstantMesh) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 550,042 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "tencentarc_instantmesh_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "TencentARC InstantMesh (TencentARC/InstantMesh) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 550,042 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "TencentARC InstantMesh Live Walkthrough",
          "narration": "Traces TencentARC InstantMesh across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencentarc_instantmesh_a.spotlight",
          "title": "TencentARC InstantMesh: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on TencentARC InstantMesh (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "TencentARC InstantMesh",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "VAST-AI/DetailGen3D"
    ],
    "displayName": "DetailGen3D",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "DetailGen3D (VAST-AI/DetailGen3D) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via DetailGen3DPipeline (24 layers, D=1024; 328 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "vast_ai_detailgen3d_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 12
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 12 heads",
        "tooltip": "DetailGen3D (VAST-AI/DetailGen3D) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via DetailGen3DPipeline (24 layers, D=1024; 328 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DetailGen3D Live Walkthrough",
          "narration": "Traces DetailGen3D across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "vast_ai_detailgen3d_arch.spotlight",
          "title": "DetailGen3D: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on DetailGen3D (D=1024).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "DetailGen3D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "VAST-AI/TripoSG"
    ],
    "displayName": "TripoSG",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "TripoSG (VAST-AI/TripoSG) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via TripoSGPipeline (21 layers, D=1024; 17,577 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "vast_ai_triposg_arch",
      "hidden": 1024,
      "layers": 21,
      "heads": 16
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "21 layers / 16 heads",
        "tooltip": "TripoSG (VAST-AI/TripoSG) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via TripoSGPipeline (21 layers, D=1024; 17,577 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "TripoSG Live Walkthrough",
          "narration": "Traces TripoSG across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (21 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "vast_ai_triposg_arch.spotlight",
          "title": "TripoSG: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on TripoSG (D=1024).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "TripoSG",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Yiwen-ntu/MeshAnythingV2"
    ],
    "displayName": "MeshAnything V2",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "MeshAnything V2 (Yiwen-ntu/MeshAnythingV2) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via OPTForCausalLM (24 layers, D=1024; 2,086 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "yiwen_ntu_meshanythingv2_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 132,
      "contextLength": 10340
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "MeshAnything V2 (Yiwen-ntu/MeshAnythingV2) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via OPTForCausalLM (24 layers, D=1024; 2,086 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MeshAnything V2 Live Walkthrough",
          "narration": "Traces MeshAnything V2 across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "yiwen_ntu_meshanythingv2.spotlight",
          "title": "MeshAnything V2: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on MeshAnything V2 (D=1024).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "MeshAnything V2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Zhengyi/CRM"
    ],
    "displayName": "CRM (Convolutional Reconstruction Model)",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "CRM (Convolutional Reconstruction Model) (Zhengyi/CRM) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "zhengyi_crm_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "CRM (Convolutional Reconstruction Model) (Zhengyi/CRM) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CRM (Convolutional Reconstruction Model) Live Walkthrough",
          "narration": "Traces CRM (Convolutional Reconstruction Model) across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "zhengyi_crm_arch.spotlight",
          "title": "CRM (Convolutional Reconstruction Model): Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on CRM (Convolutional Reconstruction Model) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "CRM (Convolutional Recon",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "apple/Sharp"
    ],
    "displayName": "SHARP",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "SHARP (apple/Sharp) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 23,515 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "apple_sharp_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "SHARP (apple/Sharp) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 23,515 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SHARP Live Walkthrough",
          "narration": "Traces SHARP across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "apple_sharp_arch.spotlight",
          "title": "SHARP: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on SHARP (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "SHARP",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ashawkey/LGM"
    ],
    "displayName": "LGM",
    "extendsSubFamily": "spatial_3d.gaussian_splatting",
    "curatedSummary": "LGM (ashawkey/LGM) implements Explicit Anisotropic 3D Gaussian Splatting (3DGS) via Explicit Anisotropic 3D Gaussian (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ashawkey_lgm_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Explicit Anisotropic 3D",
        "tooltip": "LGM (ashawkey/LGM) implements Explicit Anisotropic 3D Gaussian Splatting (3DGS) via Explicit Anisotropic 3D Gaussian (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LGM Live Walkthrough",
          "narration": "Traces LGM across Explicit Anisotropic 3D Gaussian Splatting (3DGS) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ashawkey_lgm_arch.spotlight",
          "title": "LGM: Anisotropic 3D Gaussian Primitive Cloud (XYZ, Cov, Opacity, SH)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "G_i = (mu_i, R_i, s_i, alpha_i, SH_{0..3}); Sigma_i = R_i S_i S_i^T R_i^T",
          "narration": "Stores explicit learnable 3D ellipsoids parameterized by centroids, quaternion rotation, scale, sigmoid opacity, and Spherical Harmonics view color. Configured on LGM (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 3D GAUSSIAN CLOUD inside Explicit Anisotropic 3D Gaussian Splatting (3DGS).",
          "contrastTag": "LGM",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ashawkey/zero123-xl-diffusers"
    ],
    "displayName": "Zero-1-to-3",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Zero-1-to-3 (ashawkey/zero123-xl-diffusers) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Zero123Pipeline (2 layers, D=768; 1,939 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ashawkey_zero123_xl_diffusers_arch",
      "hidden": 768,
      "layers": 2,
      "resolution": "32x32"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "Zero-1-to-3 (ashawkey/zero123-xl-diffusers) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Zero123Pipeline (2 layers, D=768; 1,939 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Zero-1-to-3 Live Walkthrough",
          "narration": "Traces Zero-1-to-3 across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (2 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ashawkey_zero123_xl_diff.spotlight",
          "title": "Zero-1-to-3: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Zero-1-to-3 (D=768).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Zero-1-to-3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/VGGT-1B"
    ],
    "displayName": "VGGT 1B",
    "extendsSubFamily": "spatial_3d.multiview_reconstruction",
    "curatedSummary": "VGGT 1B (facebook/VGGT-1B) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 857,303 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebook_vggt_1b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Feed-Forward Multi-View 3D",
        "tooltip": "VGGT 1B (facebook/VGGT-1B) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 857,303 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "VGGT 1B Live Walkthrough",
          "narration": "Traces VGGT 1B across Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_vggt_1b_arch.spotlight",
          "title": "VGGT 1B: Multi-View Shared ViT Geometric Patch Encoder (CroCo / DINO)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_i = SharedViT(Image_i) + CamRayPos_i",
          "narration": "Extracts rich dense visual descriptors from unposed RGB camera frames independently using shared ViT weights. Configured on VGGT 1B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-VIEW VIT inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT).",
          "contrastTag": "VGGT 1B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/map-anything-apache"
    ],
    "displayName": "MapAnything Apache",
    "extendsSubFamily": "spatial_3d.multiview_reconstruction",
    "curatedSummary": "MapAnything Apache (facebook/map-anything-apache) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 110,212 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_map_anything_apache_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Feed-Forward Multi-View 3D",
        "tooltip": "MapAnything Apache (facebook/map-anything-apache) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 110,212 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MapAnything Apache Live Walkthrough",
          "narration": "Traces MapAnything Apache across Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_map_anything_ap.spotlight",
          "title": "MapAnything Apache: Multi-View Shared ViT Geometric Patch Encoder (CroCo / DINO)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_i = SharedViT(Image_i) + CamRayPos_i",
          "narration": "Extracts rich dense visual descriptors from unposed RGB camera frames independently using shared ViT weights. Configured on MapAnything Apache (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-VIEW VIT inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT).",
          "contrastTag": "MapAnything Apache",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/map-anything"
    ],
    "displayName": "Meta MapAnything",
    "extendsSubFamily": "spatial_3d.multiview_reconstruction",
    "curatedSummary": "Meta MapAnything (facebook/map-anything) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 26,014 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_map_anything_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Feed-Forward Multi-View 3D",
        "tooltip": "Meta MapAnything (facebook/map-anything) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 26,014 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Meta MapAnything Live Walkthrough",
          "narration": "Traces Meta MapAnything across Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_map_anything_ar.spotlight",
          "title": "Meta MapAnything: Multi-View Shared ViT Geometric Patch Encoder (CroCo / DINO)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_i = SharedViT(Image_i) + CamRayPos_i",
          "narration": "Extracts rich dense visual descriptors from unposed RGB camera frames independently using shared ViT weights. Configured on Meta MapAnything (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-VIEW VIT inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT).",
          "contrastTag": "Meta MapAnything",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "flamehaze1115/wonder3d-v1.0"
    ],
    "displayName": "Wonder3D",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Wonder3D (flamehaze1115/wonder3d-v1.0) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via MVDiffusionImagePipeline (2 layers, D=768; 1,967 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "flamehaze1115_wonder3d_v1_0_arch",
      "hidden": 768,
      "layers": 2,
      "resolution": "32x32"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "Wonder3D (flamehaze1115/wonder3d-v1.0) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via MVDiffusionImagePipeline (2 layers, D=768; 1,967 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wonder3D Live Walkthrough",
          "narration": "Traces Wonder3D across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (2 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "flamehaze1115_wonder3d_v.spotlight",
          "title": "Wonder3D: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Wonder3D (D=768).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Wonder3D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/TRELLIS-image-large"
    ],
    "displayName": "Microsoft TRELLIS",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "TRELLIS generates 3D assets in two rectified-flow stages: first synthesizing coarse sparse 64^3 voxel occupancy, then denoising DINOv2-conditioned Structured Latents (SLat) across active surface voxels into 3D Gaussians, Radiance Fields, or Textured Meshes.",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "microsoft_trellis_image_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "resolution": "64^3 sparse voxel SLat"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 SLat Flow-DiT Layers",
        "tooltip": "TRELLIS generates 3D assets in two rectified-flow stages: first synthesizing coarse sparse 64^3 voxel occupancy, then denoising DINOv2-conditioned Structured Latents (SLat) across active surface voxels into 3D Gaussians, Radiance Fields, or Textured Meshes."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Microsoft TRELLIS Live Walkthrough",
          "narration": "Traces Microsoft TRELLIS across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_trellis_image_.spotlight",
          "title": "Microsoft TRELLIS: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Microsoft TRELLIS (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Microsoft TRELLIS",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/TRELLIS.2-4B"
    ],
    "displayName": "Microsoft TRELLIS.2-4B",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Microsoft TRELLIS.2-4B (microsoft/TRELLIS.2-4B) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 2,623,134 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "microsoft_trellis_2_4b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Microsoft TRELLIS.2-4B (microsoft/TRELLIS.2-4B) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 2,623,134 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Microsoft TRELLIS.2-4B Live Walkthrough",
          "narration": "Traces Microsoft TRELLIS.2-4B across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_trellis_2_4b_a.spotlight",
          "title": "Microsoft TRELLIS.2-4B: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Microsoft TRELLIS.2-4B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Microsoft TRELLIS.2-4B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "naver/DUSt3R_ViTLarge_BaseDecoder_512_dpt"
    ],
    "displayName": "DUSt3R",
    "extendsSubFamily": "spatial_3d.multiview_reconstruction",
    "curatedSummary": "DUSt3R (naver/DUSt3R_ViTLarge_BaseDecoder_512_dpt) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 10,281 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "naver_dust3r_vitlarge_basedecoder_512_dpt_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Feed-Forward Multi-View 3D",
        "tooltip": "DUSt3R (naver/DUSt3R_ViTLarge_BaseDecoder_512_dpt) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 10,281 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DUSt3R Live Walkthrough",
          "narration": "Traces DUSt3R across Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "naver_dust3r_vitlarge_ba.spotlight",
          "title": "DUSt3R: Multi-View Shared ViT Geometric Patch Encoder (CroCo / DINO)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_i = SharedViT(Image_i) + CamRayPos_i",
          "narration": "Extracts rich dense visual descriptors from unposed RGB camera frames independently using shared ViT weights. Configured on DUSt3R (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-VIEW VIT inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT).",
          "contrastTag": "DUSt3R",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "naver/MASt3R_ViTLarge_BaseDecoder_512_catmlpdpt_metric"
    ],
    "displayName": "MASt3R",
    "extendsSubFamily": "spatial_3d.multiview_reconstruction",
    "curatedSummary": "MASt3R (naver/MASt3R_ViTLarge_BaseDecoder_512_catmlpdpt_metric) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 77,262 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "naver_mast3r_vitlarge_basedecoder_512_catmlpdpt_metric_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Feed-Forward Multi-View 3D",
        "tooltip": "MASt3R (naver/MASt3R_ViTLarge_BaseDecoder_512_catmlpdpt_metric) implements Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) via Feed-Forward Multi-View 3D (4 architectural stages, multi-stage latent tensor pipeline; 77,262 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MASt3R Live Walkthrough",
          "narration": "Traces MASt3R across Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "naver_mast3r_vitlarge_ba.spotlight",
          "title": "MASt3R: Multi-View Shared ViT Geometric Patch Encoder (CroCo / DINO)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_i = SharedViT(Image_i) + CamRayPos_i",
          "narration": "Extracts rich dense visual descriptors from unposed RGB camera frames independently using shared ViT weights. Configured on MASt3R (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-VIEW VIT inside Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT).",
          "contrastTag": "MASt3R",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/shap-e"
    ],
    "displayName": "Shap-E",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Shap-E (openai/shap-e) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via ShapEPipeline (12 layers, D=768; 4,707 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "openai_shap_e_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Shap-E (openai/shap-e) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via ShapEPipeline (12 layers, D=768; 4,707 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Shap-E Live Walkthrough",
          "narration": "Traces Shap-E across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_shap_e_arch.spotlight",
          "title": "Shap-E: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Shap-E (D=768).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Shap-E",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "pengHTYX/MacLab-Era3D-512-6view"
    ],
    "displayName": "Era3D",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Era3D (pengHTYX/MacLab-Era3D-512-6view) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via StableUnCLIPImg2ImgPipeline (23 layers, D=1024; 163 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "penghtyx_maclab_era3d_512_6view_arch",
      "hidden": 1024,
      "layers": 23,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "64x64"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "23 layers",
        "tooltip": "Era3D (pengHTYX/MacLab-Era3D-512-6view) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via StableUnCLIPImg2ImgPipeline (23 layers, D=1024; 163 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Era3D Live Walkthrough",
          "narration": "Traces Era3D across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (23 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "penghtyx_maclab_era3d_51.spotlight",
          "title": "Era3D: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Era3D (D=1024).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Era3D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/TripoSR"
    ],
    "displayName": "Stability TripoSR",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Stability TripoSR (stabilityai/TripoSR) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 536,872 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stabilityai_triposr_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Stability TripoSR (stabilityai/TripoSR) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 536,872 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stability TripoSR Live Walkthrough",
          "narration": "Traces Stability TripoSR across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_triposr_arch.spotlight",
          "title": "Stability TripoSR: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Stability TripoSR (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Stability TripoSR",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-fast-3d"
    ],
    "displayName": "Stable Fast 3D (SF3D)",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Stable Fast 3D (SF3D) (stabilityai/stable-fast-3d) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 1,804,410 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "stabilityai_stable_fast_3d_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Stable Fast 3D (SF3D) (stabilityai/stable-fast-3d) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 1,804,410 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Fast 3D (SF3D) Live Walkthrough",
          "narration": "Traces Stable Fast 3D (SF3D) across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_fast_.spotlight",
          "title": "Stable Fast 3D (SF3D): Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Stable Fast 3D (SF3D) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Stable Fast 3D (SF3D)",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-point-aware-3d"
    ],
    "displayName": "SPAR3D",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "SPAR3D (stabilityai/stable-point-aware-3d) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 4,418 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "stabilityai_stable_point_aware_3d_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "SPAR3D (stabilityai/stable-point-aware-3d) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 4,418 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SPAR3D Live Walkthrough",
          "narration": "Traces SPAR3D across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_point.spotlight",
          "title": "SPAR3D: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on SPAR3D (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "SPAR3D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-zero123"
    ],
    "displayName": "stable-zero123",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "stable-zero123 (stabilityai/stable-zero123) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "stabilityai_stable_zero123_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "stable-zero123 (stabilityai/stable-zero123) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "stable-zero123 Live Walkthrough",
          "narration": "Traces stable-zero123 across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_zero1.spotlight",
          "title": "stable-zero123: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on stable-zero123 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "stable-zero123",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stepfun-ai/Step1X-3D"
    ],
    "displayName": "Step1X-3D",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Step1X-3D (stepfun-ai/Step1X-3D) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "stepfun_ai_step1x_3d_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Step1X-3D (stepfun-ai/Step1X-3D) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Step1X-3D Live Walkthrough",
          "narration": "Traces Step1X-3D across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stepfun_ai_step1x_3d_arc.spotlight",
          "title": "Step1X-3D: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Step1X-3D (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Step1X-3D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "sudo-ai/zero123plus-v1.2"
    ],
    "displayName": "Zero123++",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Zero123++ (sudo-ai/zero123plus-v1.2) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Zero123PlusPipeline (23 layers, D=1024; 13,172 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "sudo_ai_zero123plus_v1_2_arch",
      "hidden": 1024,
      "layers": 23,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "96x96"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "23 layers",
        "tooltip": "Zero123++ (sudo-ai/zero123plus-v1.2) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Zero123PlusPipeline (23 layers, D=1024; 13,172 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Zero123++ Live Walkthrough",
          "narration": "Traces Zero123++ across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (23 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "sudo_ai_zero123plus_v1_2.spotlight",
          "title": "Zero123++: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Zero123++ (D=1024).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Zero123++",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/HY-World-2.0"
    ],
    "displayName": "Tencent HY-World 2.0",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Tencent HY-World 2.0 (tencent/HY-World-2.0) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 3,668 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tencent_hy_world_2_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Tencent HY-World 2.0 (tencent/HY-World-2.0) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 3,668 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Tencent HY-World 2.0 Live Walkthrough",
          "narration": "Traces Tencent HY-World 2.0 across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hy_world_2_0_arc.spotlight",
          "title": "Tencent HY-World 2.0: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Tencent HY-World 2.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Tencent HY-World 2.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/Hunyuan3D-1"
    ],
    "displayName": "Hunyuan3D-1.0",
    "extendsSubFamily": "spatial_3d.3d_shape_generation",
    "curatedSummary": "Hunyuan3D-1.0 (tencent/Hunyuan3D-1) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 1,376 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tencent_hunyuan3d_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Structured 3D Asset",
        "tooltip": "Hunyuan3D-1.0 (tencent/Hunyuan3D-1) implements Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) via Structured 3D Asset Diffusion & (4 architectural stages, multi-stage latent tensor pipeline; 1,376 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hunyuan3D-1.0 Live Walkthrough",
          "narration": "Traces Hunyuan3D-1.0 across Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuan3d_1_arch.spotlight",
          "title": "Hunyuan3D-1.0: Single-Image DINOv2 / Text Conditioning Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_img = DINOv2(RefImage) [with Mask/Foreground Crop]",
          "narration": "Extracts rich 3D-consistent geometric and appearance semantics from one reference image or text description. Configured on Hunyuan3D-1.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DINOV2 / TEXT COND inside Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E).",
          "contrastTag": "Hunyuan3D-1.0",
          "importance": 3
        }
      }
    ]
  }
])
