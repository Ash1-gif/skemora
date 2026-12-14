/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'medical' (8 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/medical.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const MEDICAL_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "medical.2d_radiology_encoder",
    "familyId": "medical",
    "displayName": "High-Res 2D Medical Imaging Classifier (CheXNet / RadImageNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "densenet",
        "rad_backbone"
      ],
      "optionalPatterns": [
        "finding_head",
        "stem",
        "conv1",
        "features"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P6",
      "chexnet",
      "radimagenet",
      "CheXNetDenseNet",
      "RadImageNetModel"
    ]
  },
  {
    "id": "medical.3d_volume_encoder",
    "familyId": "medical",
    "displayName": "Anisotropic 3D Volumetric CT/MRI Encoder (3D ResNet / Med3D)",
    "tensorMatch": {
      "requiredPatterns": [
        "conv3d",
        "layer1\\\\\\.0\\\\\\.conv1"
      ],
      "optionalPatterns": [
        "vit3d",
        "conv_in",
        "patch_embed",
        "layer1"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P6",
      "resnet3d_med",
      "unetr_enc",
      "ResNet3DMedicalModel",
      "Med3DEncoder"
    ]
  },
  {
    "id": "medical.medical_segmentation",
    "familyId": "medical",
    "displayName": "Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR)",
    "tensorMatch": {
      "requiredPatterns": [
        "swinViT",
        "encoder1"
      ],
      "optionalPatterns": [
        "decoder5",
        "out\\\\\\.conv",
        "conv_blocks_context\\.0",
        "conv_blocks_context"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P6",
      "unetr",
      "swinunetr",
      "nnunet",
      "vnet",
      "SwinUNETRModel",
      "UNETRModel"
    ]
  },
  {
    "id": "medical.whole_slide_pathology",
    "familyId": "medical",
    "displayName": "Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI)",
    "tensorMatch": {
      "requiredPatterns": [
        "tile_encoder",
        "slide_encoder"
      ],
      "optionalPatterns": [
        "mil_attention",
        "attention_V",
        "attention_U",
        "mil"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P6",
      "hipt",
      "uni_pathology",
      "prov_gigapath",
      "ProvGigaPathModel",
      "HIPTModel"
    ]
  },
  {
    "id": "medical.radiology_vision_language",
    "familyId": "medical",
    "displayName": "Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)",
    "tensorMatch": {
      "requiredPatterns": [
        "med_vision",
        "clinical_bert"
      ],
      "optionalPatterns": [
        "semantic_matching",
        "vision_tower",
        "visual_projection",
        "text_model"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P6",
      "medclip",
      "biovil",
      "chexagent",
      "MedCLIPModel",
      "BioViLModel"
    ]
  },
  {
    "id": "medical.clinical_sequence_model",
    "familyId": "medical",
    "displayName": "Irregular Longitudinal EHR Transformer (BEHRT / Med-BERT)",
    "tensorMatch": {
      "requiredPatterns": [
        "age_embeddings",
        "visit_segment_embeddings"
      ],
      "optionalPatterns": [
        "ehr_encoder",
        "embeddings",
        "encoder\\.layer",
        "model\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P6",
      "behrt",
      "medbert",
      "BEHRTModel",
      "MedBERTForSequenceClassification"
    ]
  },
  {
    "id": "medical.multimodal_patient_model",
    "familyId": "medical",
    "displayName": "Unified Heterogeneous Patient Trajectory Fusion (EHR + Imaging + Labs + Waveform)",
    "tensorMatch": {
      "requiredPatterns": [
        "ehr_branch",
        "img_branch"
      ],
      "optionalPatterns": [
        "modality_mask",
        "patient_fuser",
        "ehr_encoder",
        "imaging_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P6",
      "clinical_foundation",
      "patient_multimodal",
      "ClinicalMultimodalFoundationModel"
    ]
  },
  {
    "id": "medical.survival_risk_model",
    "familyId": "medical",
    "displayName": "Censoring-Aware Neural Survival & Hazard Predictor (DeepSurv / DeepHit)",
    "tensorMatch": {
      "requiredPatterns": [
        "hazard_head",
        "cause_specific"
      ],
      "optionalPatterns": [
        "survival_cif",
        "input_norm",
        "network",
        "shared_net"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P6",
      "deepsurv",
      "deephit",
      "DeepSurvModel",
      "DeepHitSurvivalModel"
    ]
  }
]
