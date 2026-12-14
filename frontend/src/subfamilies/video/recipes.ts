/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'video' (13 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/video.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const VIDEO_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "video.diffusion_dit_flow_generation",
    "familyId": "video",
    "displayName": "3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)",
    "tensorMatch": {
      "requiredPatterns": [
        "patch_embedding",
        "blocks\\\\\\."
      ],
      "optionalPatterns": [
        "rope_3d",
        "time_embedder",
        "text_encoder",
        "condition_embedder"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P2",
      "wan",
      "wan_vace",
      "ltx_video",
      "ltx2",
      "WanTransformer3DModel",
      "LTXVideoTransformer3DModel"
    ]
  },
  {
    "id": "video.diffusion_unet_temporal",
    "familyId": "video",
    "displayName": "Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)",
    "tensorMatch": {
      "requiredPatterns": [
        "temporal_transformer_blocks",
        "motion_modules"
      ],
      "optionalPatterns": [
        "temp_conv",
        "image_encoder",
        "add_embedding",
        "time_embedding"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P2",
      "svd",
      "animatediff",
      "i2vgen_xl",
      "unet3d_video",
      "UNet3DConditionModel",
      "UNetSpatioTemporalConditionModel"
    ]
  },
  {
    "id": "video.factorized_spatiotemporal_transformer",
    "familyId": "video",
    "displayName": "Divided Space-Time Video Transformer (TimeSformer)",
    "tensorMatch": {
      "requiredPatterns": [
        "temporal_attention",
        "temporal_dense"
      ],
      "optionalPatterns": [
        "time_embeddings",
        "embeddings",
        "attention",
        "intermediate"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P3",
      "timesformer",
      "vivit_factorized",
      "TimesformerForVideoClassification",
      "TimesformerModel"
    ]
  },
  {
    "id": "video.joint_spatiotemporal_transformer",
    "familyId": "video",
    "displayName": "Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP)",
    "tensorMatch": {
      "requiredPatterns": [
        "tubelet",
        "mit\\\\\\."
      ],
      "optionalPatterns": [
        "prompts_generator",
        "patch_embeddings",
        "encoder\\\\\\.layer",
        "pooler"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P3",
      "vivit",
      "videoprism",
      "videomt",
      "xclip",
      "VivitForVideoClassification",
      "XCLIPModel"
    ]
  },
  {
    "id": "video.masked_video_pretraining",
    "familyId": "video",
    "displayName": "Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat)",
    "tensorMatch": {
      "requiredPatterns": [
        "videomae\\\\\\.encoder",
        "decoder\\\\\\.decoder_layers"
      ],
      "optionalPatterns": [
        "decoder_pred",
        "embeddings",
        "mask_token",
        "encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P3",
      "videomae",
      "videomae_v2",
      "maskfeat",
      "VideoMAEForVideoClassification",
      "VideoMAEForPreTraining"
    ]
  },
  {
    "id": "video.cnn_3d",
    "familyId": "video",
    "displayName": "3D & SlowFast ConvNet Video Backbone (I3D / R(2+1)D / SlowFast)",
    "tensorMatch": {
      "requiredPatterns": [
        "slow_path",
        "fast_path"
      ],
      "optionalPatterns": [
        "conv3d",
        "r2plus1d",
        "pathway0",
        "pathway1"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P3",
      "c3d",
      "i3d",
      "r2plus1d",
      "slowfast",
      "SlowFastModel",
      "I3DModel"
    ]
  },
  {
    "id": "video.hierarchical_window_transformer",
    "familyId": "video",
    "displayName": "3D Window & Multiscale Pooling Transformer (Video Swin / MViTv2)",
    "tensorMatch": {
      "requiredPatterns": [
        "w_msa_3d",
        "pool_q"
      ],
      "optionalPatterns": [
        "pool_k",
        "patch_merging",
        "patch_embed",
        "layers"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P3",
      "video_swin",
      "mvit",
      "mvitv2",
      "VideoSwinModel",
      "MViTV2Model"
    ]
  },
  {
    "id": "video.streaming_memory",
    "familyId": "video",
    "displayName": "Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem)",
    "tensorMatch": {
      "requiredPatterns": [
        "memory_attention",
        "memory_encoder"
      ],
      "optionalPatterns": [
        "obj_ptr_proj",
        "image_encoder",
        "sam_mask_decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P3",
      "sam2_video",
      "sam3_video",
      "cutie",
      "xmem",
      "Sam2VideoModel",
      "Sam3VideoModel"
    ]
  },
  {
    "id": "video.temporal_convolution",
    "familyId": "video",
    "displayName": "Temporal Shift & Dynamic Multi-Scale Temporal CNN (TSM / TAM)",
    "tensorMatch": {
      "requiredPatterns": [
        "temporal_shift",
        "tam_branch"
      ],
      "optionalPatterns": [
        "conv2d",
        "shift",
        "base_model",
        "layer"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P6",
      "tsm",
      "tam_video",
      "TSMVideoClassifier",
      "TAMVideoModel"
    ]
  },
  {
    "id": "video.object_tracking_memory",
    "familyId": "video",
    "displayName": "End-to-End Query Propagation Multi-Object Tracker (MOTR / TrackFormer)",
    "tensorMatch": {
      "requiredPatterns": [
        "track_query",
        "qim"
      ],
      "optionalPatterns": [
        "detr\\\\\\.decoder",
        "backbone",
        "encoder",
        "track_embed"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P6",
      "motr",
      "trackformer",
      "MOTRTrackerModel",
      "TrackFormerModel"
    ]
  },
  {
    "id": "video.temporal_action_localization",
    "familyId": "video",
    "displayName": "Anchor-Free Multi-Scale Temporal Action Pyramid (ActionFormer / TriDet)",
    "tensorMatch": {
      "requiredPatterns": [
        "pyramid_feat",
        "local_window_attn"
      ],
      "optionalPatterns": [
        "reg_head",
        "embd",
        "backbone",
        "neck"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P6",
      "actionformer",
      "tridet",
      "ActionFormerModel",
      "TriDetModel"
    ]
  },
  {
    "id": "video.video_tokenizer_codec",
    "familyId": "video",
    "displayName": "Causal 3D LFQ/VQ Video Tokenizer (MAGVIT-v2 / Cosmos-Tokenizer)",
    "tensorMatch": {
      "requiredPatterns": [
        "causal_conv3d",
        "lfq"
      ],
      "optionalPatterns": [
        "quantizer",
        "encoder\\\\\\.conv_in",
        "encoder",
        "decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P6",
      "magvit",
      "magvit_v2",
      "cosmos_tokenizer_dv",
      "MAGVITv2Tokenizer",
      "CosmosDiscreteVideoTokenizer"
    ]
  },
  {
    "id": "video.autoregressive_generation",
    "familyId": "video",
    "displayName": "Next-Frame / Spatiotemporal Token AR Generator (VideoGPT / LVM)",
    "tensorMatch": {
      "requiredPatterns": [
        "vqvae",
        "axial_attn"
      ],
      "optionalPatterns": [
        "gpt_blocks",
        "vqvae\\\\\\.encoder",
        "tok_emb",
        "blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:transformer_blocks|blocks|layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.adaln",
        "attention": "spatiotemporal_attn",
        "ffn": "ffn.swiglu",
        "vae": "vae_codec",
        "head": "flow_matching_head"
      }
    },
    "tags": [
      "P6",
      "videogpt",
      "lvm_video",
      "VideoGPTModel",
      "LVMForCausalModeling"
    ]
  }
]
