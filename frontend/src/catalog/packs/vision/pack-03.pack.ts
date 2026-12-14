import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "VideoCrafter/VideoCrafter2"
    ],
    "displayName": "VideoCrafter2",
    "extendsSubFamily": "vision.optical_flow_tracking",
    "curatedSummary": "VideoCrafter2 (VideoCrafter/VideoCrafter2) implements 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) via 4D All-Pairs Correlation + (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "videocrafter_videocrafter2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "4D All-Pairs Correlation +",
        "tooltip": "VideoCrafter2 (VideoCrafter/VideoCrafter2) implements 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) via 4D All-Pairs Correlation + (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "VideoCrafter2 Live Walkthrough",
          "narration": "Traces VideoCrafter2 across 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "videocrafter_videocrafte.spotlight",
          "title": "VideoCrafter2: Shared Siamese Feature Encoder (Frame t & t+1)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1, F_2 = SharedResNet_8x(I_t, I_{t+1})",
          "narration": "Encodes adjacent video frames into dense 1/8-scale feature maps for dense visual correspondence. Configured on VideoCrafter2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SIAMESE FNET inside 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR).",
          "contrastTag": "VideoCrafter2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ZhengPeng7/BiRefNet"
    ],
    "displayName": "BiRefNet / RMBG-2.0 (Salient Matting)",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "BiRefNet / RMBG-2.0 (Salient Matting) (ZhengPeng7/BiRefNet) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via BiRefNet (4 architectural stages, multi-stage latent tensor pipeline; 760,521 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "zhengpeng7_birefnet_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Universal Pixel-Decoder",
        "tooltip": "BiRefNet / RMBG-2.0 (Salient Matting) (ZhengPeng7/BiRefNet) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via BiRefNet (4 architectural stages, multi-stage latent tensor pipeline; 760,521 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BiRefNet / RMBG-2.0 (Salient Matting) Live Walkthrough",
          "narration": "Traces BiRefNet / RMBG-2.0 (Salient Matting) across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "zhengpeng7_birefnet_arch.spotlight",
          "title": "BiRefNet / RMBG-2.0 (Salient Matting): Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on BiRefNet / RMBG-2.0 (Salient Matting) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "BiRefNet / RMBG-2.0 (Sal",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ai-forever/Real-ESRGAN"
    ],
    "displayName": "Real-ESRGAN",
    "extendsSubFamily": "vision.super_resolution",
    "curatedSummary": "Real-ESRGAN (ai-forever/Real-ESRGAN) implements Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) via Window-Attention PixelShuffle (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ai_forever_real_esrgan_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Window-Attention",
        "tooltip": "Real-ESRGAN (ai-forever/Real-ESRGAN) implements Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) via Window-Attention PixelShuffle (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Real-ESRGAN Live Walkthrough",
          "narration": "Traces Real-ESRGAN across Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ai_forever_real_esrgan_a.spotlight",
          "title": "Real-ESRGAN: Shallow High-Res Feature Extraction Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_0 = Conv2d_3x3(I_lr)",
          "narration": "Extracts low-frequency color & edge features from the low-resolution input image. Configured on Real-ESRGAN (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SHALLOW STEM inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR).",
          "contrastTag": "Real-ESRGAN",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "apple/DepthPro-hf"
    ],
    "displayName": "Apple Depth Pro",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Apple Depth Pro (apple/DepthPro-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthProForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 37,768 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "apple_depthpro_hf_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Apple Depth Pro (apple/DepthPro-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthProForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 37,768 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Apple Depth Pro Live Walkthrough",
          "narration": "Traces Apple Depth Pro across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "apple_depthpro_hf_arch.spotlight",
          "title": "Apple Depth Pro: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Apple Depth Pro (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Apple Depth Pro",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "apple/DepthPro"
    ],
    "displayName": "Depth Pro",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Depth Pro (apple/DepthPro) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 36,201 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "apple_depthpro_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Depth Pro (apple/DepthPro) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 36,201 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Depth Pro Live Walkthrough",
          "narration": "Traces Depth Pro across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "apple_depthpro_arch.spotlight",
          "title": "Depth Pro: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth Pro (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Depth Pro",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "black-forest-labs/FLUX.1-Fill-dev"
    ],
    "displayName": "FLUX.1-Fill-dev",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.1-Fill-dev (black-forest-labs/FLUX.1-Fill-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxFillPipeline (5 architectural stages, multi-stage latent tensor pipeline; 47,535 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "black_forest_labs_flux_1_fill_dev_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "FLUX.1-Fill-dev (black-forest-labs/FLUX.1-Fill-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxFillPipeline (5 architectural stages, multi-stage latent tensor pipeline; 47,535 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.1-Fill-dev Live Walkthrough",
          "narration": "Traces FLUX.1-Fill-dev across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "black_forest_labs_flux_1.spotlight",
          "title": "FLUX.1-Fill-dev: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.1-Fill-dev (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.1-Fill-dev",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "black-forest-labs/FLUX.1-Kontext-dev"
    ],
    "displayName": "FLUX.1 Kontext Dev",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.1 Kontext Dev (black-forest-labs/FLUX.1-Kontext-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxKontextPipeline (5 architectural stages, multi-stage latent tensor pipeline; 116,204 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "black_forest_labs_flux_1_kontext_dev_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "FLUX.1 Kontext Dev (black-forest-labs/FLUX.1-Kontext-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxKontextPipeline (5 architectural stages, multi-stage latent tensor pipeline; 116,204 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.1 Kontext Dev Live Walkthrough",
          "narration": "Traces FLUX.1 Kontext Dev across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "black_forest_labs_flux_1.spotlight",
          "title": "FLUX.1 Kontext Dev: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.1 Kontext Dev (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.1 Kontext Dev",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "black-forest-labs/FLUX.1-Krea-dev"
    ],
    "displayName": "FLUX.1-Krea-dev",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.1-Krea-dev (black-forest-labs/FLUX.1-Krea-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxPipeline (5 architectural stages, multi-stage latent tensor pipeline; 16,411 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "black_forest_labs_flux_1_krea_dev_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "FLUX.1-Krea-dev (black-forest-labs/FLUX.1-Krea-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxPipeline (5 architectural stages, multi-stage latent tensor pipeline; 16,411 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.1-Krea-dev Live Walkthrough",
          "narration": "Traces FLUX.1-Krea-dev across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "black_forest_labs_flux_1.spotlight",
          "title": "FLUX.1-Krea-dev: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.1-Krea-dev (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.1-Krea-dev",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "black-forest-labs/FLUX.1-dev"
    ],
    "displayName": "FLUX.1 Dev",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.1 Dev is a 12B Rectified-Flow Multimodal Diffusion Transformer pairing 19 dual-stream MMDiT blocks and 38 single-stream parallel DiT blocks (D=3072, 24 heads, 2D RoPE) with T5-XXL + CLIP-L conditioning and a 16-ch Flow KL-VAE.",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "black_forest_labs_flux_1_dev_arch",
      "hidden": 3072,
      "layers": 57,
      "heads": 24,
      "intermediate": 12288,
      "contextLength": 512,
      "resolution": "1024px (128x128 -> 64x64 2x2 patch)",
      "vaeCompression": "8x spatial (16 channels)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "19 Dual + 38 Single DiT",
        "tooltip": "FLUX.1 Dev is a 12B Rectified-Flow Multimodal Diffusion Transformer pairing 19 dual-stream MMDiT blocks and 38 single-stream parallel DiT blocks (D=3072, 24 heads, 2D RoPE) with T5-XXL + CLIP-L conditioning and a 16-ch Flow KL-VAE."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.1 Dev Live Walkthrough",
          "narration": "Traces FLUX.1 Dev across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "black_forest_labs_flux_1.spotlight",
          "title": "FLUX.1 Dev: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.1 Dev (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.1 Dev",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "black-forest-labs/FLUX.1-schnell"
    ],
    "displayName": "FLUX.1 Schnell",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.1 Schnell (black-forest-labs/FLUX.1-schnell) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxPipeline (5 architectural stages, multi-stage latent tensor pipeline; 288,082 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "black_forest_labs_flux_1_schnell_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "FLUX.1 Schnell (black-forest-labs/FLUX.1-schnell) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxPipeline (5 architectural stages, multi-stage latent tensor pipeline; 288,082 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.1 Schnell Live Walkthrough",
          "narration": "Traces FLUX.1 Schnell across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "black_forest_labs_flux_1.spotlight",
          "title": "FLUX.1 Schnell: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.1 Schnell (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.1 Schnell",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "black-forest-labs/FLUX.2-dev"
    ],
    "displayName": "FLUX.2 (Dev / Klein 4B & 9B)",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.2 (Dev / Klein 4B & 9B) (black-forest-labs/FLUX.2-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via Flux2Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 308,621 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "black_forest_labs_flux_2_dev_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "FLUX.2 (Dev / Klein 4B & 9B) (black-forest-labs/FLUX.2-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via Flux2Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 308,621 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.2 (Dev / Klein 4B & 9B) Live Walkthrough",
          "narration": "Traces FLUX.2 (Dev / Klein 4B & 9B) across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "black_forest_labs_flux_2.spotlight",
          "title": "FLUX.2 (Dev / Klein 4B & 9B): Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.2 (Dev / Klein 4B & 9B) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.2 (Dev / Klein 4B &",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "black-forest-labs/FLUX.2-klein-4B"
    ],
    "displayName": "FLUX.2-klein-4B",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.2-klein-4B (black-forest-labs/FLUX.2-klein-4B) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via Flux2KleinPipeline (36 layers, D=2560; 484,560 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "black_forest_labs_flux_2_klein_4b_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 151936,
      "contextLength": 40960,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "36 layers / 24 heads (8 KV)",
        "tooltip": "FLUX.2-klein-4B (black-forest-labs/FLUX.2-klein-4B) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via Flux2KleinPipeline (36 layers, D=2560; 484,560 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.2-klein-4B Live Walkthrough",
          "narration": "Traces FLUX.2-klein-4B across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (36 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "black_forest_labs_flux_2.spotlight",
          "title": "FLUX.2-klein-4B: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.2-klein-4B (D=2560).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.2-klein-4B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "black-forest-labs/FLUX.2-klein-9B"
    ],
    "displayName": "FLUX.2-klein-9B",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.2-klein-9B (black-forest-labs/FLUX.2-klein-9B) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via Flux2KleinPipeline (5 architectural stages, multi-stage latent tensor pipeline; 77,901 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "black_forest_labs_flux_2_klein_9b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "FLUX.2-klein-9B (black-forest-labs/FLUX.2-klein-9B) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via Flux2KleinPipeline (5 architectural stages, multi-stage latent tensor pipeline; 77,901 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.2-klein-9B Live Walkthrough",
          "narration": "Traces FLUX.2-klein-9B across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "black_forest_labs_flux_2.spotlight",
          "title": "FLUX.2-klein-9B: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.2-klein-9B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.2-klein-9B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "briaai/RMBG-1.4"
    ],
    "displayName": "BRIA RMBG-1.4",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "BRIA RMBG-1.4 (briaai/RMBG-1.4) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via BriaRMBG (4 architectural stages, multi-stage latent tensor pipeline; 203,835 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "briaai_rmbg_1_4_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Universal Pixel-Decoder",
        "tooltip": "BRIA RMBG-1.4 (briaai/RMBG-1.4) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via BriaRMBG (4 architectural stages, multi-stage latent tensor pipeline; 203,835 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BRIA RMBG-1.4 Live Walkthrough",
          "narration": "Traces BRIA RMBG-1.4 across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "briaai_rmbg_1_4_arch.spotlight",
          "title": "BRIA RMBG-1.4: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on BRIA RMBG-1.4 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "BRIA RMBG-1.4",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "briaai/RMBG-2.0"
    ],
    "displayName": "BRIA RMBG-2.0",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "BRIA RMBG-2.0 (briaai/RMBG-2.0) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via BiRefNet (4 architectural stages, multi-stage latent tensor pipeline; 328,546 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "briaai_rmbg_2_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Universal Pixel-Decoder",
        "tooltip": "BRIA RMBG-2.0 (briaai/RMBG-2.0) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via BiRefNet (4 architectural stages, multi-stage latent tensor pipeline; 328,546 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BRIA RMBG-2.0 Live Walkthrough",
          "narration": "Traces BRIA RMBG-2.0 across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "briaai_rmbg_2_0_arch.spotlight",
          "title": "BRIA RMBG-2.0: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on BRIA RMBG-2.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "BRIA RMBG-2.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "cagliostrolab/animagine-xl-4.0"
    ],
    "displayName": "Animagine XL 4.0",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Animagine XL 4.0 (cagliostrolab/animagine-xl-4.0) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 767,509 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "cagliostrolab_animagine_xl_4_0_arch",
      "hidden": 768,
      "layers": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers",
        "tooltip": "Animagine XL 4.0 (cagliostrolab/animagine-xl-4.0) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 767,509 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Animagine XL 4.0 Live Walkthrough",
          "narration": "Traces Animagine XL 4.0 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "cagliostrolab_animagine_.spotlight",
          "title": "Animagine XL 4.0: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Animagine XL 4.0 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Animagine XL 4.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "caidas/swin2SR-classical-sr-x2-64"
    ],
    "displayName": "SwinIR",
    "extendsSubFamily": "vision.super_resolution",
    "curatedSummary": "SwinIR (caidas/swin2SR-classical-sr-x2-64) implements Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) via Swin2SRForImageSuperResolution (6 layers, multi-stage latent tensor pipeline; 13,033 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "caidas_swin2sr_classical_sr_x2_64_arch",
      "layers": 6,
      "heads": 6,
      "resolution": "64x64"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 6 heads",
        "tooltip": "SwinIR (caidas/swin2SR-classical-sr-x2-64) implements Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) via Swin2SRForImageSuperResolution (6 layers, multi-stage latent tensor pipeline; 13,033 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SwinIR Live Walkthrough",
          "narration": "Traces SwinIR across Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) (6 layers, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "caidas_swin2sr_classical.spotlight",
          "title": "SwinIR: Shallow High-Res Feature Extraction Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_0 = Conv2d_3x3(I_lr)",
          "narration": "Extracts low-frequency color & edge features from the low-resolution input image. Configured on SwinIR (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SHALLOW STEM inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR).",
          "contrastTag": "SwinIR",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "declare-lab/TangoFlux"
    ],
    "displayName": "TangoFlux",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "TangoFlux (declare-lab/TangoFlux) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (6 layers, D=1024; 3,251 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "declare_lab_tangoflux_arch",
      "hidden": 1024,
      "layers": 6,
      "heads": 8
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 8 heads",
        "tooltip": "TangoFlux (declare-lab/TangoFlux) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (6 layers, D=1024; 3,251 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "TangoFlux Live Walkthrough",
          "narration": "Traces TangoFlux across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (6 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "declare_lab_tangoflux_ar.spotlight",
          "title": "TangoFlux: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on TangoFlux (D=1024).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "TangoFlux",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "depth-anything/DA3-LARGE-1.1"
    ],
    "displayName": "Depth Anything 3 Large 1.1",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Depth Anything 3 Large 1.1 (depth-anything/DA3-LARGE-1.1) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 67,128 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "depth_anything_da3_large_1_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Depth Anything 3 Large 1.1 (depth-anything/DA3-LARGE-1.1) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 67,128 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Depth Anything 3 Large 1.1 Live Walkthrough",
          "narration": "Traces Depth Anything 3 Large 1.1 across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "depth_anything_da3_large.spotlight",
          "title": "Depth Anything 3 Large 1.1: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth Anything 3 Large 1.1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Depth Anything 3 Large 1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "depth-anything/DA3-LARGE"
    ],
    "displayName": "Depth Anything V3",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Depth Anything V3 (depth-anything/DA3-LARGE) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 82,892 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "depth_anything_da3_large_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Depth Anything V3 (depth-anything/DA3-LARGE) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 82,892 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Depth Anything V3 Live Walkthrough",
          "narration": "Traces Depth Anything V3 across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "depth_anything_da3_large.spotlight",
          "title": "Depth Anything V3: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth Anything V3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Depth Anything V3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "depth-anything/DA3NESTED-GIANT-LARGE-1.1"
    ],
    "displayName": "Depth Anything 3 Nested Giant Large 1.1",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Depth Anything 3 Nested Giant Large 1.1 (depth-anything/DA3NESTED-GIANT-LARGE-1.1) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 197,485 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "depth_anything_da3nested_giant_large_1_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Depth Anything 3 Nested Giant Large 1.1 (depth-anything/DA3NESTED-GIANT-LARGE-1.1) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 197,485 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Depth Anything 3 Nested Giant Large 1.1 Live Walkthrough",
          "narration": "Traces Depth Anything 3 Nested Giant Large 1.1 across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "depth_anything_da3nested.spotlight",
          "title": "Depth Anything 3 Nested Giant Large 1.1: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth Anything 3 Nested Giant Large 1.1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Depth Anything 3 Nested ",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "depth-anything/Depth-Anything-V2-Base-hf"
    ],
    "displayName": "Depth-Anything-V2-Base-hf",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Depth-Anything-V2-Base-hf (depth-anything/Depth-Anything-V2-Base-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 82,976 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "depth_anything_depth_anything_v2_base_hf_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Depth-Anything-V2-Base-hf (depth-anything/Depth-Anything-V2-Base-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 82,976 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Depth-Anything-V2-Base-hf Live Walkthrough",
          "narration": "Traces Depth-Anything-V2-Base-hf across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "depth_anything_depth_any.spotlight",
          "title": "Depth-Anything-V2-Base-hf: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth-Anything-V2-Base-hf (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Depth-Anything-V2-Base-h",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "depth-anything/Depth-Anything-V2-Large-hf"
    ],
    "displayName": "Depth Anything V2 Large",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Depth Anything V2 Large (depth-anything/Depth-Anything-V2-Large-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 107,567 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "depth_anything_depth_anything_v2_large_hf_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Depth Anything V2 Large (depth-anything/Depth-Anything-V2-Large-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 107,567 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Depth Anything V2 Large Live Walkthrough",
          "narration": "Traces Depth Anything V2 Large across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "depth_anything_depth_any.spotlight",
          "title": "Depth Anything V2 Large: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth Anything V2 Large (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Depth Anything V2 Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "depth-anything/Depth-Anything-V2-Small-hf"
    ],
    "displayName": "Depth Anything V2 Small",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Depth Anything V2 Small (depth-anything/Depth-Anything-V2-Small-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 1,418,505 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "depth_anything_depth_anything_v2_small_hf_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Depth Anything V2 Small (depth-anything/Depth-Anything-V2-Small-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 1,418,505 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Depth Anything V2 Small Live Walkthrough",
          "narration": "Traces Depth Anything V2 Small across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "depth_anything_depth_any.spotlight",
          "title": "Depth Anything V2 Small: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth Anything V2 Small (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Depth Anything V2 Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "dhkim2810/MobileSAM"
    ],
    "displayName": "MobileSAM",
    "extendsSubFamily": "vision.promptable_segmentation",
    "curatedSummary": "MobileSAM (dhkim2810/MobileSAM) implements Promptable Two-Way Mask Transformer (SAM 1-3) via Promptable Two-Way Mask (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "dhkim2810_mobilesam_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Promptable Two-Way Mask",
        "tooltip": "MobileSAM (dhkim2810/MobileSAM) implements Promptable Two-Way Mask Transformer (SAM 1-3) via Promptable Two-Way Mask (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MobileSAM Live Walkthrough",
          "narration": "Traces MobileSAM across Promptable Two-Way Mask Transformer (SAM 1-3) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "dhkim2810_mobilesam_arch.spotlight",
          "title": "MobileSAM: High-Res ViT / Hiera Image Encoder (Window+Global)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
          "narration": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on MobileSAM (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3).",
          "contrastTag": "MobileSAM",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "diffusers/controlnet-canny-sdxl-1.0"
    ],
    "displayName": "controlnet-canny-sdxl-1.0",
    "extendsSubFamily": "vision.diffusion_spatial_control_adapters",
    "curatedSummary": "controlnet-canny-sdxl-1.0 (diffusers/controlnet-canny-sdxl-1.0) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=2048; 48,449 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "diffusers_controlnet_canny_sdxl_1_0_arch",
      "hidden": 2048,
      "layers": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "controlnet-canny-sdxl-1.0 (diffusers/controlnet-canny-sdxl-1.0) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=2048; 48,449 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "controlnet-canny-sdxl-1.0 Live Walkthrough",
          "narration": "Traces controlnet-canny-sdxl-1.0 across Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) (2 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "diffusers_controlnet_can.spotlight",
          "title": "controlnet-canny-sdxl-1.0: Spatial Hint Conv Embed (Canny / Depth / Pose)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_cond = ZeroConv(ConvDown_8x(HintImage))",
          "narration": "Downsamples pixel-space control signals (Canny edges, depth maps, OpenPose skeletons) into latent spatial resolution. Configured on controlnet-canny-sdxl-1.0 (D=2048).",
          "insightCallout": "Transforms activations along HINT CONV inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I).",
          "contrastTag": "controlnet-canny-sdxl-1.",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "diffusers/stable-diffusion-xl-1.0-inpainting-0.1"
    ],
    "displayName": "stable-diffusion-xl-1.0-inpainting-0.1",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "stable-diffusion-xl-1.0-inpainting-0.1 (diffusers/stable-diffusion-xl-1.0-inpainting-0.1) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLInpaintPipeline (12 layers, D=768; 51,480 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "diffusers_stable_diffusion_xl_1_0_inpainting_0_1_arch",
      "hidden": 768,
      "layers": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers",
        "tooltip": "stable-diffusion-xl-1.0-inpainting-0.1 (diffusers/stable-diffusion-xl-1.0-inpainting-0.1) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLInpaintPipeline (12 layers, D=768; 51,480 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "stable-diffusion-xl-1.0-inpainting-0.1 Live Walkthrough",
          "narration": "Traces stable-diffusion-xl-1.0-inpainting-0.1 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "diffusers_stable_diffusi.spotlight",
          "title": "stable-diffusion-xl-1.0-inpainting-0.1: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on stable-diffusion-xl-1.0-inpainting-0.1 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "stable-diffusion-xl-1.0-",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/convnext-base-224-22k"
    ],
    "displayName": "ConvNeXt V1",
    "extendsSubFamily": "vision.modern_cnn",
    "curatedSummary": "ConvNeXt V1 (facebook/convnext-base-224-22k) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 14,347 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_convnext_base_224_22k_arch",
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Modern Depthwise ConvNet",
        "tooltip": "ConvNeXt V1 (facebook/convnext-base-224-22k) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 14,347 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ConvNeXt V1 Live Walkthrough",
          "narration": "Traces ConvNeXt V1 across Modern Depthwise ConvNet (ConvNeXt / InternImage) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_convnext_base_2.spotlight",
          "title": "ConvNeXt V1: Patchify 4x4 Conv Stem + Channels-First LayerNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = LayerNorm(Conv2d_4x4_s4(I))",
          "narration": "Replaces classic 7x7 stems with non-overlapping 4x4 strided convolutions matching ViT patchification. Configured on ConvNeXt V1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH STEM inside Modern Depthwise ConvNet (ConvNeXt / InternImage).",
          "contrastTag": "ConvNeXt V1",
          "importance": 3
        }
      }
    ]
  }
])
