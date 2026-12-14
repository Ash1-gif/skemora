/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'vision' (37 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/vision.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const VISION_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "vision.isotropic_vit",
    "familyId": "vision",
    "displayName": "Isotropic Patch Vision Transformer (ViT)",
    "tensorMatch": {
      "requiredPatterns": [
        "isotropic_vit"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "vit",
      "clip_vision_model",
      "dinov2",
      "dinov2_with_registers"
    ]
  },
  {
    "id": "vision.siglip_naflex_pooler",
    "familyId": "vision",
    "displayName": "SigLIP NaFlex & Attention-Pool Vision Encoder",
    "tensorMatch": {
      "requiredPatterns": [
        "siglip_naflex_pooler"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "siglip",
      "siglip2",
      "siglip_vision_model",
      "siglip2_vision_model"
    ]
  },
  {
    "id": "vision.hierarchical_transformer",
    "familyId": "vision",
    "displayName": "Hierarchical Spatial Pyramid Vision Transformer",
    "tensorMatch": {
      "requiredPatterns": [
        "hierarchical_transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "swinv2",
      "swin",
      "davit",
      "pvt"
    ]
  },
  {
    "id": "vision.windowed_plus_global_vit",
    "familyId": "vision",
    "displayName": "Windowed + Periodic Global Vision Transformer",
    "tensorMatch": {
      "requiredPatterns": [
        "patch_embed",
        "pos_embed"
      ],
      "optionalPatterns": [
        "blocks\\\\\\.",
        "window",
        "attn",
        "neck"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "mllama_vision_model",
      "qwen_vl",
      "vitdet",
      "sam_vit_backbone"
    ]
  },
  {
    "id": "vision.modern_cnn",
    "familyId": "vision",
    "displayName": "Modern Depthwise ConvNet (ConvNeXt / InternImage)",
    "tensorMatch": {
      "requiredPatterns": [
        "downsample_layers\\\\\\.0",
        "dwconv"
      ],
      "optionalPatterns": [
        "pwconv",
        "stages\\\\\\.",
        "downsample",
        "classifier"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "convnext",
      "convnextv2",
      "internimage",
      "swiftformer",
      "ConvNextModel",
      "ConvNextForImageClassification"
    ]
  },
  {
    "id": "vision.residual_cnn",
    "familyId": "vision",
    "displayName": "Multi-Stage Residual ConvNet (ResNet / RegNet / BiT)",
    "tensorMatch": {
      "requiredPatterns": [
        "embedder",
        "conv1"
      ],
      "optionalPatterns": [
        "stages\\\\\\.0",
        "stages\\\\\\.1",
        "stages\\\\\\.2",
        "stages\\\\\\.3"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "resnet",
      "resnext",
      "bit",
      "regnet",
      "ResNetForImageClassification",
      "ResNetModel"
    ]
  },
  {
    "id": "vision.mobile_inverted_cnn",
    "familyId": "vision",
    "displayName": "Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "conv_stem",
        "layer\\\\\\."
      ],
      "optionalPatterns": [
        "conv_pw",
        "conv_dw",
        "squeeze_excite",
        "conv_1x1"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "mobilenet_v1",
      "mobilenet_v2",
      "mobilenet_v3",
      "mobilenet_v4",
      "MobileNetV2ForImageClassification",
      "EfficientNetForImageClassification"
    ]
  },
  {
    "id": "vision.diffusion_latent_unet",
    "familyId": "vision",
    "displayName": "Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)",
    "tensorMatch": {
      "requiredPatterns": [
        "down_blocks\\\\\\.",
        "mid_block\\\\\\."
      ],
      "optionalPatterns": [
        "up_blocks\\\\\\.",
        "time_embedding",
        "conv_in",
        "text_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "unet_encoder_decoder",
        "ffn": "resnet_stage",
        "vae": "vae_codec"
      }
    },
    "tags": [
      "P2",
      "stable_diffusion",
      "sdxl",
      "kandinsky",
      "latent_diffusion_unet",
      "UNet2DConditionModel",
      "UNet2DModel"
    ]
  },
  {
    "id": "vision.diffusion_mmdit_flow_matching",
    "familyId": "vision",
    "displayName": "MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)",
    "tensorMatch": {
      "requiredPatterns": [
        "transformer_blocks\\\\\\.",
        "single_transformer_blocks\\\\\\."
      ],
      "optionalPatterns": [
        "context_embedder",
        "time_text_embed",
        "text_encoder",
        "timestep_embedder"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "dit_block",
        "ffn": "ffn.geglu",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P2",
      "flux",
      "flux2",
      "sd3",
      "auraflow",
      "FluxTransformer2DModel",
      "Flux2Transformer2DModel"
    ]
  },
  {
    "id": "vision.diffusion_class_dit",
    "familyId": "vision",
    "displayName": "Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)",
    "tensorMatch": {
      "requiredPatterns": [
        "adaln_single",
        "transformer_blocks\\\\\\."
      ],
      "optionalPatterns": [
        "proj_out",
        "t_embedder",
        "caption_projection",
        "y_embedder"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "dit_block",
        "ffn": "ffn.geglu",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P2",
      "dit",
      "pixart_alpha",
      "pixart_sigma",
      "hunyuan_dit",
      "DiTTransformer2DModel",
      "PixArtTransformer2DModel"
    ]
  },
  {
    "id": "vision.diffusion_linear_attention_dit",
    "familyId": "vision",
    "displayName": "Linear-Attention DiT & Deep Compression AE (Sana)",
    "tensorMatch": {
      "requiredPatterns": [
        "attn2",
        "mix_ffn"
      ],
      "optionalPatterns": [
        "caption_projection",
        "conv_inverted",
        "time_embed",
        "patch_embed"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "dit_block",
        "ffn": "ffn.geglu",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P2",
      "sana",
      "sana_sprint",
      "dc_ae",
      "SanaTransformer2DModel",
      "SanaVideoTransformer3DModel"
    ]
  },
  {
    "id": "vision.diffusion_spatial_control_adapters",
    "familyId": "vision",
    "displayName": "Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)",
    "tensorMatch": {
      "requiredPatterns": [
        "controlnet_down_blocks",
        "controlnet_mid_block"
      ],
      "optionalPatterns": [
        "controlnet_cond_embedding",
        "adapter",
        "time_embedding",
        "controlnet_blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "controlnet",
      "controlnet_union",
      "t2i_adapter",
      "flux_controlnet",
      "ControlNetModel",
      "ControlNetUnionModel"
    ]
  },
  {
    "id": "vision.diffusion_vae_tokenizer",
    "familyId": "vision",
    "displayName": "Continuous KL-VAE / Tiny-VAE Spatial Autoencoder",
    "tensorMatch": {
      "requiredPatterns": [
        "encoder\\\\\\.down_blocks",
        "quant_conv"
      ],
      "optionalPatterns": [
        "post_quant_conv",
        "decoder\\\\\\.up_blocks",
        "encoder\\\\\\.conv_in",
        "encoder\\\\\\.mid_block"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "vae_codec",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P2",
      "autoencoder_kl",
      "autoencoder_kl_wan",
      "autoencoder_tiny",
      "consistency_decoder_vae",
      "AutoencoderKL",
      "AutoencoderKLWan"
    ]
  },
  {
    "id": "vision.promptable_segmentation",
    "familyId": "vision",
    "displayName": "Promptable Two-Way Mask Transformer (SAM 1–3)",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_encoder",
        "prompt_encoder"
      ],
      "optionalPatterns": [
        "mask_decoder\\\\\\.transformer",
        "mask_decoder",
        "iou_prediction_head",
        "output_hypernetworks"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "sam",
      "sam_hq",
      "sam2",
      "edgetam",
      "SamModel",
      "SamHQModel"
    ]
  },
  {
    "id": "vision.object_detection_set",
    "familyId": "vision",
    "displayName": "Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)",
    "tensorMatch": {
      "requiredPatterns": [
        "class_labels_classifier",
        "bbox_predictor"
      ],
      "optionalPatterns": [
        "query_position_embeddings",
        "backbone",
        "encoder\\\\\\.layers",
        "decoder\\\\\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "detr",
      "deformable_detr",
      "conditional_detr",
      "dab-detr",
      "DetrForObjectDetection",
      "DeformableDetrForObjectDetection"
    ]
  },
  {
    "id": "vision.open_vocab_detection",
    "familyId": "vision",
    "displayName": "Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)",
    "tensorMatch": {
      "requiredPatterns": [
        "text_enhancer",
        "feature_enhancer"
      ],
      "optionalPatterns": [
        "class_head",
        "box_head",
        "vision_model",
        "backbone"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "owlvit",
      "owlv2",
      "grounding-dino",
      "mm-grounding-dino",
      "Owlv2ForObjectDetection",
      "OwlViTForObjectDetection"
    ]
  },
  {
    "id": "vision.dense_segmentation",
    "familyId": "vision",
    "displayName": "Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)",
    "tensorMatch": {
      "requiredPatterns": [
        "pixel_level_module",
        "transformer_module"
      ],
      "optionalPatterns": [
        "decode_head\\\\\\.linear_c",
        "backbone",
        "pixel_decoder",
        "transformer_decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "mask2former",
      "maskformer",
      "oneformer",
      "segformer",
      "Mask2FormerForUniversalSegmentation",
      "MaskFormerForInstanceSegmentation"
    ]
  },
  {
    "id": "vision.encoder_only_mask_transformer",
    "familyId": "vision",
    "displayName": "Encoder-Only Mask Transformer (EoMT / DINOv3-EoMT)",
    "tensorMatch": {
      "requiredPatterns": [
        "query",
        "mask_head"
      ],
      "optionalPatterns": [
        "class_head",
        "embeddings",
        "query_tokens",
        "encoder\\\\\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "eomt",
      "eomt_dinov3",
      "EomtForUniversalSegmentation",
      "EomtDinov3ForUniversalSegmentation"
    ]
  },
  {
    "id": "vision.depth_estimation_and_dpt",
    "familyId": "vision",
    "displayName": "Dense Prediction Transformer (DPT / DepthAnything / DepthPro)",
    "tensorMatch": {
      "requiredPatterns": [
        "neck\\\\\\.reassemble",
        "neck\\\\\\.fusion"
      ],
      "optionalPatterns": [
        "head\\\\\\.conv1",
        "embeddings",
        "backbone",
        "encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "dpt",
      "depth_anything",
      "depth_pro",
      "chmv2",
      "MarigoldDepthPipeline",
      "DPTForDepthEstimation",
      "DepthAnythingForDepthEstimation"
    ]
  },
  {
    "id": "vision.masked_image_reconstruction",
    "familyId": "vision",
    "displayName": "Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)",
    "tensorMatch": {
      "requiredPatterns": [
        "decoder_layers",
        "decoder_pred"
      ],
      "optionalPatterns": [
        "mask_token",
        "embeddings",
        "encoder",
        "decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "vit_mae",
      "beit",
      "dinov3_vit",
      "ViTMAEForPreTraining",
      "BeitForMaskedImageModeling"
    ]
  },
  {
    "id": "vision.multi_teacher_foundation",
    "familyId": "vision",
    "displayName": "Multi-Teacher Distilled Foundation Vision (RADIO / AIMv2 / TipsV2)",
    "tensorMatch": {
      "requiredPatterns": [
        "summary_idxs",
        "teacher_adaptor"
      ],
      "optionalPatterns": [
        "distill_head",
        "patch_generator",
        "summary",
        "model\\\\\\.blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "radio",
      "aimv2",
      "mlcd",
      "pixio",
      "RADIOModel",
      "Aimv2VisionModel"
    ]
  },
  {
    "id": "vision.ocr_pipeline_models",
    "familyId": "vision",
    "displayName": "Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout)",
    "tensorMatch": {
      "requiredPatterns": [
        "hgnet",
        "lcnet"
      ],
      "optionalPatterns": [
        "svtr",
        "ctc_head",
        "backbone",
        "neck"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "pp_ocrv5_mobile",
      "pp_ocrv5_server",
      "pp_ocrv6_mobile",
      "pp_ocrv6_server",
      "PPDocLayoutV2ForObjectDetection",
      "PPOcrV5ForTextRecognition"
    ]
  },
  {
    "id": "vision.pose_keypoint",
    "familyId": "vision",
    "displayName": "Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "deconv_layers",
        "final_layer"
      ],
      "optionalPatterns": [
        "keypoint_head",
        "embeddings",
        "backbone",
        "head"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "vitpose",
      "sapiens2",
      "hrnet",
      "rtmpose",
      "VitPoseForPoseEstimation",
      "Sapiens2ForPoseEstimation"
    ]
  },
  {
    "id": "vision.keypoint_matching",
    "familyId": "vision",
    "displayName": "Local Feature Detector & Attentional Matcher (SuperPoint / LightGlue)",
    "tensorMatch": {
      "requiredPatterns": [
        "keypoint_encoder",
        "self_attn"
      ],
      "optionalPatterns": [
        "cross_attn",
        "match_assignment",
        "detector",
        "transformers"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "superpoint",
      "superglue",
      "lightglue",
      "efficientloftr",
      "SuperPointForKeypointDetection",
      "SuperGlueForKeypointMatching"
    ]
  },
  {
    "id": "vision.image_restoration",
    "familyId": "vision",
    "displayName": "Transposed-Attn Restoration & Matting U-Net (Restormer / NAFNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "mdta",
        "gdfn"
      ],
      "optionalPatterns": [
        "simple_gate",
        "fusion_module",
        "patch_embed",
        "encoders"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "restormer",
      "nafnet",
      "swinir",
      "vitmatte",
      "VitMatteForImageMatting",
      "RestormerModel"
    ]
  },
  {
    "id": "vision.super_resolution",
    "familyId": "vision",
    "displayName": "Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)",
    "tensorMatch": {
      "requiredPatterns": [
        "first_convolution",
        "swin2sr\\\\\\.encoder"
      ],
      "optionalPatterns": [
        "upsample",
        "conv_first",
        "layers",
        "residual_group"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "swin2sr",
      "edsr",
      "esrgan",
      "Swin2SRForImageSuperResolution"
    ]
  },
  {
    "id": "vision.image_tokenizer_vq",
    "familyId": "vision",
    "displayName": "Discrete Visual Codebook Tokenizer (VQGAN / Chameleon / Emu3)",
    "tensorMatch": {
      "requiredPatterns": [
        "quantize\\\\\\.embedding",
        "codebook"
      ],
      "optionalPatterns": [
        "vq_vae",
        "encoder\\\\\\.conv_in",
        "encoder",
        "quantize"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "vae_codec",
        "ffn": "resnet_stage"
      }
    },
    "tags": [
      "P3",
      "imagegpt",
      "chameleon_vqgan",
      "emu3_vqgan",
      "janus_vqgan",
      "ChameleonVQVAE",
      "Emu3VQVAE"
    ]
  },
  {
    "id": "vision.in_context_segmentation",
    "familyId": "vision",
    "displayName": "In-Context Visual Prompt Segmentation (SegGPT)",
    "tensorMatch": {
      "requiredPatterns": [
        "seggpt\\\\\\.encoder",
        "decoder"
      ],
      "optionalPatterns": [
        "segment_token",
        "embeddings",
        "blocks",
        "pred"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P3",
      "seggpt",
      "SegGptForImageSegmentation",
      "SegGptModel"
    ]
  },
  {
    "id": "vision.diffusion_prior_cascade_unclip",
    "familyId": "vision",
    "displayName": "Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)",
    "tensorMatch": {
      "requiredPatterns": [
        "clip_std",
        "prd_embedding"
      ],
      "optionalPatterns": [
        "prior",
        "text_encoder",
        "time_embed",
        "decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "kandinsky_prior",
      "kandinsky3",
      "unclip",
      "wuerstchen_prior",
      "PriorTransformer",
      "Kandinsky3UNet"
    ]
  },
  {
    "id": "vision.diffusion_masked_token_generator",
    "familyId": "vision",
    "displayName": "Masked Discrete VQ Token Image Generator (aMUSEd / MaskGIT / UniDiffuser)",
    "tensorMatch": {
      "requiredPatterns": [
        "uvit",
        "embed_tokens"
      ],
      "optionalPatterns": [
        "mlm_layer",
        "transformer\\\\\\.wte",
        "embed",
        "cond"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "amused",
      "maskgit",
      "unidiffuser",
      "UVit2DModel",
      "UniDiffuserModel"
    ]
  },
  {
    "id": "vision.diffusion_consistency_distilled",
    "familyId": "vision",
    "displayName": "Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)",
    "tensorMatch": {
      "requiredPatterns": [
        "time_cond_proj",
        "consistency"
      ],
      "optionalPatterns": [
        "dmd",
        "text_encoder",
        "time_embedding",
        "unet"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "lcm",
      "sdxl_turbo",
      "dmd2",
      "meanflow",
      "ConsistencyModelPipeline",
      "LCMScheduler"
    ]
  },
  {
    "id": "vision.diffusion_latent_upsampler_refiner",
    "familyId": "vision",
    "displayName": "Cascaded Latent Upsampler & Img2Img Refiner (SDXL Refiner / LTX-Upsampler)",
    "tensorMatch": {
      "requiredPatterns": [
        "upsampler",
        "spatial_upsample"
      ],
      "optionalPatterns": [
        "refiner",
        "conv_in",
        "add_embedding",
        "time_embedding"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "sdxl_refiner",
      "ltx_latent_upsampler",
      "kandinsky6_sr",
      "LTXLatentUpsamplerModel",
      "LTX2LatentUpsamplerModel"
    ]
  },
  {
    "id": "vision.perceiver_latent",
    "familyId": "vision",
    "displayName": "Latent Cross-Attention Perceiver (Perceiver / Perceiver IO)",
    "tensorMatch": {
      "requiredPatterns": [
        "perceiver\\\\\\.encoder\\\\\\.cross_attention",
        "latent_embeddings"
      ],
      "optionalPatterns": [
        "self_attends",
        "input_preprocessor",
        "latents",
        "cross_attention"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "perceiver",
      "PerceiverForImageClassificationLearned",
      "PerceiverForImageClassificationFourier"
    ]
  },
  {
    "id": "vision.mlp_mixer",
    "familyId": "vision",
    "displayName": "All-MLP Token+Channel Mixer Vision (MLP-Mixer / ResMLP / gMLP-Vision)",
    "tensorMatch": {
      "requiredPatterns": [
        "token_mixing",
        "channel_mixing"
      ],
      "optionalPatterns": [
        "affine_layers",
        "stem",
        "head"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "mlp_mixer",
      "resmlp",
      "MLPMixerForImageClassification",
      "ResMLPModel"
    ]
  },
  {
    "id": "vision.neural_image_compression",
    "familyId": "vision",
    "displayName": "Learned Hyperprior Rate-Distortion Compression (Balle / Cheng2020 / ELIC)",
    "tensorMatch": {
      "requiredPatterns": [
        "g_a",
        "g_s"
      ],
      "optionalPatterns": [
        "h_a",
        "h_s",
        "entropy_bottleneck",
        "gaussian_conditional"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "balle_hyperprior",
      "cheng2020",
      "elic",
      "CompressionAutoencoderModel",
      "ELICCompressionModel"
    ]
  },
  {
    "id": "vision.event_camera",
    "familyId": "vision",
    "displayName": "Neuromorphic Asynchronous Event Camera Net (RVT / Event Transformer)",
    "tensorMatch": {
      "requiredPatterns": [
        "event_voxel",
        "conv_lstm"
      ],
      "optionalPatterns": [
        "maxvit",
        "voxel_embed",
        "spatial_stages",
        "lstm"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "event_transformer",
      "rvt_event",
      "RVTEventDetector",
      "EventTransformerModel"
    ]
  },
  {
    "id": "vision.optical_flow_tracking",
    "familyId": "vision",
    "displayName": "4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR)",
    "tensorMatch": {
      "requiredPatterns": [
        "fnet",
        "cnet"
      ],
      "optionalPatterns": [
        "update_block",
        "corr_pyramid",
        "corr",
        "upsample"
      ],
      "layerPrefixPatterns": [
        "^(?:vision_model\\.encoder\\.layers|transformer_blocks|down_blocks|up_blocks|stages|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "dit_block",
        "ffn": "ffn.geglu",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P6",
      "cotracker",
      "tapir",
      "RAFTModel",
      "CoTrackerModel"
    ]
  }
]
