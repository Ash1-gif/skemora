/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'multimodal' (23 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/multimodal.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const MULTIMODAL_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "multimodal.token_fusion_mlp",
    "familyId": "multimodal",
    "displayName": "Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
    "tensorMatch": {
      "requiredPatterns": [
        "token_fusion_mlp"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P1",
      "llava",
      "llava_next",
      "paligemma",
      "gemma3"
    ]
  },
  {
    "id": "multimodal.spatial_merger_vlm",
    "familyId": "multimodal",
    "displayName": "Spatial-Merger / Pixel-Unshuffle VLM",
    "tensorMatch": {
      "requiredPatterns": [
        "visual\\.patch_embed",
        "visual\\.merger",
        "self_attn\\.q_proj\\.weight"
      ],
      "optionalPatterns": [
        "mlp\\.gate_proj\\.weight",
        "experts\\.\\d+\\."
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P1",
      "qwen2_vl",
      "qwen2_5_vl",
      "qwen3_vl",
      "qwen3_vl_moe"
    ]
  },
  {
    "id": "multimodal.cross_attention_vlm",
    "familyId": "multimodal",
    "displayName": "Gated Cross-Attention VLM (Mllama / Flamingo)",
    "tensorMatch": {
      "requiredPatterns": [
        "cross_attention_vlm"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P1",
      "mllama",
      "flamingo",
      "idefics"
    ]
  },
  {
    "id": "multimodal.dual_contrastive",
    "familyId": "multimodal",
    "displayName": "Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_model\\.embeddings",
        "visual\\.conv1"
      ],
      "optionalPatterns": [
        "vision_model\\.encoder",
        "visual\\.transformer",
        "text_model",
        "transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P1",
      "clap",
      "align",
      "open_clip",
      "metaclip",
      "ClapModel",
      "AlignModel"
    ]
  },
  {
    "id": "multimodal.early_fusion_moe_vlm",
    "familyId": "multimodal",
    "displayName": "Early-Fusion Chunked-Attention MoE VLM (Llama 4)",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_model",
        "multi_modal_projector"
      ],
      "optionalPatterns": [
        "embed_tokens",
        "language_model",
        "self_attn",
        "qk_norm"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P1",
      "llama4",
      "Llama4ForConditionalGeneration"
    ]
  },
  {
    "id": "multimodal.vision_encoder_decoder",
    "familyId": "multimodal",
    "displayName": "Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_encoder_decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P2",
      "florence2",
      "vision-encoder-decoder",
      "donut",
      "trocr"
    ]
  },
  {
    "id": "multimodal.audio_language_model",
    "familyId": "multimodal",
    "displayName": "Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)",
    "tensorMatch": {
      "requiredPatterns": [
        "audio_tower\\.conv1",
        "audio_tower\\.conv2"
      ],
      "optionalPatterns": [
        "audio_tower\\.layers",
        "multi_modal_projector",
        "embed_tokens",
        "language_model\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P2",
      "qwen2_audio",
      "voxtral",
      "granite_speech",
      "audioflamingo3",
      "Qwen2AudioForConditionalGeneration",
      "VoxtralForConditionalGeneration"
    ]
  },
  {
    "id": "multimodal.thinker_talker_omni",
    "familyId": "multimodal",
    "displayName": "Thinker-Talker Omni Multimodal System (Qwen-Omni)",
    "tensorMatch": {
      "requiredPatterns": [
        "thinker\\.visual",
        "thinker\\.audio_tower"
      ],
      "optionalPatterns": [
        "thinker\\.model\\.layers",
        "talker\\.model",
        "talker\\.codec_head",
        "token2wav"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P2",
      "qwen2_5_omni",
      "qwen3_omni_moe",
      "nemotron_h_omni",
      "cosmos3_omni",
      "Qwen2_5OmniModel",
      "Qwen3OmniMoeModel"
    ]
  },
  {
    "id": "multimodal.unified_any_to_any",
    "familyId": "multimodal",
    "displayName": "Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)",
    "tensorMatch": {
      "requiredPatterns": [
        "vqmodel\\.encoder",
        "vqmodel\\.quantize"
      ],
      "optionalPatterns": [
        "embed_tokens",
        "model\\.layers",
        "q_norm",
        "k_norm"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P2",
      "gemma4",
      "chameleon",
      "janus",
      "emu3",
      "Showo",
      "OmniGen2Pipeline",
      "ChameleonForConditionalGeneration",
      "Gemma4ForConditionalGeneration"
    ]
  },
  {
    "id": "multimodal.multi_vision_backbone",
    "familyId": "multimodal",
    "displayName": "Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_tower",
        "siglip"
      ],
      "optionalPatterns": [
        "sam_vision",
        "convnext",
        "highres_tower",
        "multi_modal_projector"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P2",
      "unlimited_ocr",
      "deepseek_vl_hybrid",
      "deepseek_ocr2",
      "deepseek_vl_v2"
    ]
  },
  {
    "id": "multimodal.layout_aware_document",
    "familyId": "multimodal",
    "displayName": "2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT)",
    "tensorMatch": {
      "requiredPatterns": [
        "embeddings\\.x_position_embeddings",
        "embeddings\\.word_embeddings"
      ],
      "optionalPatterns": [
        "visual_embed",
        "patch_embed",
        "encoder\\.layer",
        "rel_2d_pos"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P2",
      "layoutlm",
      "layoutlmv2",
      "layoutlmv3",
      "layoutxlm",
      "LayoutLMv3ForTokenClassification",
      "LayoutLMv3ForSequenceClassification"
    ]
  },
  {
    "id": "multimodal.qformer_bridge",
    "familyId": "multimodal",
    "displayName": "Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_model\\.embeddings",
        "vision_model\\.encoder"
      ],
      "optionalPatterns": [
        "qformer\\.encoder",
        "crossattention",
        "language_projection",
        "language_model"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P2",
      "blip-2",
      "blip_2",
      "instructblip",
      "instructblipvideo",
      "Blip2ForConditionalGeneration",
      "InstructBlipForConditionalGeneration"
    ]
  },
  {
    "id": "multimodal.perceiver_resampler",
    "familyId": "multimodal",
    "displayName": "Perceiver / Flamingo Latent Resampler VLM",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_model\\.embeddings",
        "vision_model\\.encoder"
      ],
      "optionalPatterns": [
        "connector\\.perceiver_resampler",
        "latents",
        "language_model",
        "lm_head"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P2",
      "idefics2_resampler",
      "perceiver_vlm"
    ]
  },
  {
    "id": "multimodal.protein_text",
    "familyId": "multimodal",
    "displayName": "Protein-Language Bidirectional Multimodal LLM (Evolla / ProtLLM)",
    "tensorMatch": {
      "requiredPatterns": [
        "protein_encoder",
        "protein_projector"
      ],
      "optionalPatterns": [
        "sequence_aligner",
        "protein_encoder\\.embed_tokens",
        "protein_encoder\\.layers",
        "cross_attention"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "evolla",
      "EvollaForProteinText2Text",
      "EvollaModel"
    ]
  },
  {
    "id": "multimodal.image_prefix_captioner",
    "familyId": "multimodal",
    "displayName": "Visual-Prefix Causal Text Decoder (GIT)",
    "tensorMatch": {
      "requiredPatterns": [
        "image_encoder",
        "visual_projection"
      ],
      "optionalPatterns": [
        "git\\\\\\.encoder",
        "decoder\\.embeddings",
        "decoder\\.encoder\\.layer",
        "output"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "git",
      "GitForCausalLM",
      "GitVisionModel"
    ]
  },
  {
    "id": "multimodal.fusion_encoder_vl",
    "familyId": "multimodal",
    "displayName": "Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower)",
    "tensorMatch": {
      "requiredPatterns": [
        "multimodal_model",
        "cross_modal"
      ],
      "optionalPatterns": [
        "itm_head",
        "vision_model",
        "visual_embeddings",
        "text_model"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "vilt",
      "visual_bert",
      "lxmert",
      "flava",
      "ViltModel",
      "VisualBertModel"
    ]
  },
  {
    "id": "multimodal.encoder_free_vlm",
    "familyId": "multimodal",
    "displayName": "ViT-Free Linear-Patch Decoder VLM (Fuyu-8B)",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_embed_tokens",
        "image_newline"
      ],
      "optionalPatterns": [
        "patch_linear",
        "embed_tokens",
        "model\\.layers",
        "self_attn"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "fuyu",
      "FuyuForCausalLM"
    ]
  },
  {
    "id": "multimodal.late_interaction_retrieval",
    "familyId": "multimodal",
    "displayName": "Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT)",
    "tensorMatch": {
      "requiredPatterns": [
        "custom_text_proj",
        "vlm"
      ],
      "optionalPatterns": [
        "maxsim",
        "vision_tower",
        "multi_modal_projector",
        "language_model"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "colpali",
      "colqwen2",
      "colmodernvbert",
      "modernvbert",
      "ColPaliForRetrieval",
      "ColQwen2ForRetrieval"
    ]
  },
  {
    "id": "multimodal.early_fusion",
    "familyId": "multimodal",
    "displayName": "Unified Token-Stream Early-Fusion Transformer",
    "tensorMatch": {
      "requiredPatterns": [
        "modality_type_embeddings",
        "joint_stream"
      ],
      "optionalPatterns": [
        "visual_embed",
        "patch_embed",
        "embed_tokens",
        "modality_embeddings"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "early_fusion_vlm",
      "EarlyFusionMultimodalModel"
    ]
  },
  {
    "id": "multimodal.late_fusion",
    "familyId": "multimodal",
    "displayName": "Independent Unimodal Encoders + Late Decision/Logit Fusion",
    "tensorMatch": {
      "requiredPatterns": [
        "branch_a",
        "branch_b"
      ],
      "optionalPatterns": [
        "fusion_gate",
        "branch_a\\.stem",
        "vision_model\\.embeddings",
        "branch_a\\.encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "late_fusion_mm",
      "LateFusionMultimodalModel"
    ]
  },
  {
    "id": "multimodal.audio_video_joint",
    "familyId": "multimodal",
    "displayName": "Synchronized Audiovisual Encoder (PE-Audio-Video / AV-HuBERT)",
    "tensorMatch": {
      "requiredPatterns": [
        "audio_tower",
        "video_tower"
      ],
      "optionalPatterns": [
        "av_fusion",
        "masked_cluster",
        "video_encoder",
        "visual_frontend"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "pe_audio",
      "pe_audio_video",
      "pe_video",
      "av_hubert",
      "PEAudioModel",
      "PEAudioVideoModel"
    ]
  },
  {
    "id": "multimodal.spatial_3d_language",
    "familyId": "multimodal",
    "displayName": "3D Point Cloud / Scene Language Model (PointLLM / 3D-LLM / Chat-3D)",
    "tensorMatch": {
      "requiredPatterns": [
        "point_backbone",
        "point_proj"
      ],
      "optionalPatterns": [
        "point_patch",
        "embed_tokens",
        "point_projector",
        "model\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "pointllm",
      "3d_llm",
      "chat3d",
      "PointLLMForCausalLM",
      "ThreeDLLMModel"
    ]
  },
  {
    "id": "multimodal.sensor_fusion",
    "familyId": "multimodal",
    "displayName": "Autonomous Camera + LiDAR + Radar BEV Sensor Fusion (BEVFusion / TransFuser)",
    "tensorMatch": {
      "requiredPatterns": [
        "vtransform",
        "lidar_backbone"
      ],
      "optionalPatterns": [
        "fuser",
        "bev_head",
        "img_backbone",
        "view_transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "projector": "mm.mlp_projector",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "bevfusion",
      "transfuser",
      "unifusion",
      "BEVFusionModel",
      "TransFuserModel"
    ]
  }
]
