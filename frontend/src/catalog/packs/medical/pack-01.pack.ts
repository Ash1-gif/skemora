import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "MONAI/maisi_ct_generative"
    ],
    "displayName": "MONAI MAISI",
    "extendsSubFamily": "medical.medical_segmentation",
    "curatedSummary": "MONAI MAISI (MONAI/maisi_ct_generative) implements Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) via Volumetric Skip U-Net & 3D (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "monai_maisi_ct_generative_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Volumetric Skip U-Net & 3D",
        "tooltip": "MONAI MAISI (MONAI/maisi_ct_generative) implements Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) via Volumetric Skip U-Net & 3D (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MONAI MAISI Live Walkthrough",
          "narration": "Traces MONAI MAISI across Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "monai_maisi_ct_generativ.spotlight",
          "title": "MONAI MAISI: Anisotropic Self-Configuring Medical Spacing Stem (nnU-Net)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_0 = InstanceNorm_LeakyReLU(Conv3D_Stem(Scan))",
          "narration": "Applies self-configured patch topology and InstanceNorm stabilizing per-patient MRI intensity shifts. Configured on MONAI MAISI (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along NNUNET SPACING STEM inside Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR).",
          "contrastTag": "MONAI MAISI",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MONAI/vista3d"
    ],
    "displayName": "MONAI VISTA-3D",
    "extendsSubFamily": "medical.medical_segmentation",
    "curatedSummary": "MONAI VISTA-3D (MONAI/vista3d) implements Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) via Volumetric Skip U-Net & 3D (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "monai_vista3d_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Volumetric Skip U-Net & 3D",
        "tooltip": "MONAI VISTA-3D (MONAI/vista3d) implements Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) via Volumetric Skip U-Net & 3D (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MONAI VISTA-3D Live Walkthrough",
          "narration": "Traces MONAI VISTA-3D across Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "monai_vista3d_arch.spotlight",
          "title": "MONAI VISTA-3D: Anisotropic Self-Configuring Medical Spacing Stem (nnU-Net)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_0 = InstanceNorm_LeakyReLU(Conv3D_Stem(Scan))",
          "narration": "Applies self-configured patch topology and InstanceNorm stabilizing per-patient MRI intensity shifts. Configured on MONAI VISTA-3D (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along NNUNET SPACING STEM inside Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR).",
          "contrastTag": "MONAI VISTA-3D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MahmoodLab/CONCH"
    ],
    "displayName": "CONCH",
    "extendsSubFamily": "medical.whole_slide_pathology",
    "curatedSummary": "CONCH (MahmoodLab/CONCH) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; 162,473 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "mahmoodlab_conch_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Gigapixel Whole-Slide MIL",
        "tooltip": "CONCH (MahmoodLab/CONCH) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; 162,473 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CONCH Live Walkthrough",
          "narration": "Traces CONCH across Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "mahmoodlab_conch_arch.spotlight",
          "title": "CONCH: Gigapixel Tile Grid Slicing (256x256 @ 20x) + Frozen Patch ViT",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "t_i = FrozenPathViT(TissueTile_i) [N = 5,000..40,000 tissue tiles/slide]",
          "narration": "Encodes tens of thousands of foreground tissue patches from gigapixel 100k x 100k whole-slide biopsies using pretrained foundation tiles (UNI / Virchow). Configured on CONCH (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along GIGAPIXEL TILE VIT inside Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI).",
          "contrastTag": "CONCH",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MahmoodLab/UNI"
    ],
    "displayName": "UNI (Pathology)",
    "extendsSubFamily": "medical.whole_slide_pathology",
    "curatedSummary": "UNI (Pathology) (MahmoodLab/UNI) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; 127,021 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "mahmoodlab_uni_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Gigapixel Whole-Slide MIL",
        "tooltip": "UNI (Pathology) (MahmoodLab/UNI) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; 127,021 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "UNI (Pathology) Live Walkthrough",
          "narration": "Traces UNI (Pathology) across Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "mahmoodlab_uni_arch.spotlight",
          "title": "UNI (Pathology): Gigapixel Tile Grid Slicing (256x256 @ 20x) + Frozen Patch ViT",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "t_i = FrozenPathViT(TissueTile_i) [N = 5,000..40,000 tissue tiles/slide]",
          "narration": "Encodes tens of thousands of foreground tissue patches from gigapixel 100k x 100k whole-slide biopsies using pretrained foundation tiles (UNI / Virchow). Configured on UNI (Pathology) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along GIGAPIXEL TILE VIT inside Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI).",
          "contrastTag": "UNI (Pathology)",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "StanfordAIMI/CheXagent-8b"
    ],
    "displayName": "CheXagent-8b",
    "extendsSubFamily": "medical.radiology_vision_language",
    "curatedSummary": "CheXagent-8b (StanfordAIMI/CheXagent-8b) implements Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) via CheXagentForConditionalGeneration (32 layers, D=4096; 1,999 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "stanfordaimi_chexagent_8b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32000,
      "contextLength": 32768,
      "resolution": "448x448"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads (8 KV)",
        "tooltip": "CheXagent-8b (StanfordAIMI/CheXagent-8b) implements Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) via CheXagentForConditionalGeneration (32 layers, D=4096; 1,999 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CheXagent-8b Live Walkthrough",
          "narration": "Traces CheXagent-8b across Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stanfordaimi_chexagent_8.spotlight",
          "title": "CheXagent-8b: Medical Vision Tower (BiomedCLIP / CheXagent ViT) + Proj",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_med = MedicalProjector(MedicalViT(Xray_or_CT))",
          "narration": "Extracts fine diagnostic radiology cues from radiographs, CT slices, or microscopy into VLM space. Configured on CheXagent-8b (D=4096).",
          "insightCallout": "Transforms activations along MEDICAL VISION VIT inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent).",
          "contrastTag": "CheXagent-8b",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "dptech/Uni-Mol-Models"
    ],
    "displayName": "Uni-Mol",
    "extendsSubFamily": "medical.whole_slide_pathology",
    "curatedSummary": "Uni-Mol (dptech/Uni-Mol-Models) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "dptech_uni_mol_models_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Gigapixel Whole-Slide MIL",
        "tooltip": "Uni-Mol (dptech/Uni-Mol-Models) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Uni-Mol Live Walkthrough",
          "narration": "Traces Uni-Mol across Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "dptech_uni_mol_models_ar.spotlight",
          "title": "Uni-Mol: Gigapixel Tile Grid Slicing (256x256 @ 20x) + Frozen Patch ViT",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "t_i = FrozenPathViT(TissueTile_i) [N = 5,000..40,000 tissue tiles/slide]",
          "narration": "Encodes tens of thousands of foreground tissue patches from gigapixel 100k x 100k whole-slide biopsies using pretrained foundation tiles (UNI / Virchow). Configured on Uni-Mol (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along GIGAPIXEL TILE VIT inside Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI).",
          "contrastTag": "Uni-Mol",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lion-ai/MedImageInsights"
    ],
    "displayName": "MedImageInsight",
    "extendsSubFamily": "medical.radiology_vision_language",
    "curatedSummary": "MedImageInsight (lion-ai/MedImageInsights) implements Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) via Biomedical Contrastive & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "lion_ai_medimageinsights_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Biomedical Contrastive &",
        "tooltip": "MedImageInsight (lion-ai/MedImageInsights) implements Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) via Biomedical Contrastive & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MedImageInsight Live Walkthrough",
          "narration": "Traces MedImageInsight across Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lion_ai_medimageinsights.spotlight",
          "title": "MedImageInsight: Medical Vision Tower (BiomedCLIP / CheXagent ViT) + Proj",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_med = MedicalProjector(MedicalViT(Xray_or_CT))",
          "narration": "Extracts fine diagnostic radiology cues from radiographs, CT slices, or microscopy into VLM space. Configured on MedImageInsight (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEDICAL VISION VIT inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent).",
          "contrastTag": "MedImageInsight",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/BiomedParse"
    ],
    "displayName": "MedImageParse",
    "extendsSubFamily": "medical.medical_segmentation",
    "curatedSummary": "MedImageParse (microsoft/BiomedParse) implements Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) via Volumetric Skip U-Net & 3D (4 architectural stages, multi-stage latent tensor pipeline; 5,145 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_biomedparse_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Volumetric Skip U-Net & 3D",
        "tooltip": "MedImageParse (microsoft/BiomedParse) implements Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) via Volumetric Skip U-Net & 3D (4 architectural stages, multi-stage latent tensor pipeline; 5,145 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MedImageParse Live Walkthrough",
          "narration": "Traces MedImageParse across Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_biomedparse_ar.spotlight",
          "title": "MedImageParse: Anisotropic Self-Configuring Medical Spacing Stem (nnU-Net)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_0 = InstanceNorm_LeakyReLU(Conv3D_Stem(Scan))",
          "narration": "Applies self-configured patch topology and InstanceNorm stabilizing per-patient MRI intensity shifts. Configured on MedImageParse (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along NNUNET SPACING STEM inside Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR).",
          "contrastTag": "MedImageParse",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "paige-ai/Virchow2"
    ],
    "displayName": "Virchow2",
    "extendsSubFamily": "medical.whole_slide_pathology",
    "curatedSummary": "Virchow2 (paige-ai/Virchow2) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; 39,571 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "paige_ai_virchow2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Gigapixel Whole-Slide MIL",
        "tooltip": "Virchow2 (paige-ai/Virchow2) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; 39,571 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Virchow2 Live Walkthrough",
          "narration": "Traces Virchow2 across Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "paige_ai_virchow2_arch.spotlight",
          "title": "Virchow2: Gigapixel Tile Grid Slicing (256x256 @ 20x) + Frozen Patch ViT",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "t_i = FrozenPathViT(TissueTile_i) [N = 5,000..40,000 tissue tiles/slide]",
          "narration": "Encodes tens of thousands of foreground tissue patches from gigapixel 100k x 100k whole-slide biopsies using pretrained foundation tiles (UNI / Virchow). Configured on Virchow2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along GIGAPIXEL TILE VIT inside Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI).",
          "contrastTag": "Virchow2",
          "importance": 3
        }
      }
    ]
  }
])
