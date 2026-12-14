import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "stabilityai/sd-turbo"
    ],
    "displayName": "sd-turbo",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "sd-turbo (stabilityai/sd-turbo) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (23 layers, D=1024; 338,609 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stabilityai_sd_turbo_arch",
      "hidden": 1024,
      "layers": 23,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "512px (64 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "23 layers",
        "tooltip": "sd-turbo (stabilityai/sd-turbo) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (23 layers, D=1024; 338,609 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "sd-turbo Live Walkthrough",
          "narration": "Traces sd-turbo across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (23 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_sd_turbo_arc.spotlight",
          "title": "sd-turbo: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on sd-turbo (D=1024).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "sd-turbo",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/sd-vae-ft-mse"
    ],
    "displayName": "sd-vae-ft-mse",
    "extendsSubFamily": "vision.diffusion_vae_tokenizer",
    "curatedSummary": "sd-vae-ft-mse (stabilityai/sd-vae-ft-mse) implements Continuous KL-VAE / Tiny-VAE Spatial Autoencoder via AutoencoderKL (2 layers, D=512; 391,422 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stabilityai_sd_vae_ft_mse_arch",
      "hidden": 512,
      "layers": 2,
      "resolution": "256x256"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "sd-vae-ft-mse (stabilityai/sd-vae-ft-mse) implements Continuous KL-VAE / Tiny-VAE Spatial Autoencoder via AutoencoderKL (2 layers, D=512; 391,422 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "sd-vae-ft-mse Live Walkthrough",
          "narration": "Traces sd-vae-ft-mse across Continuous KL-VAE / Tiny-VAE Spatial Autoencoder (2 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_sd_vae_ft_ms.spotlight",
          "title": "sd-vae-ft-mse: Image Spatial Input & ConvIn Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = Conv2d_3x3(I_rgb)",
          "narration": "Maps normalized 3-channel RGB pixels ([-1, 1]) into initial 128-channel spatial features via 3x3 convolutions. Configured on sd-vae-ft-mse (D=512).",
          "insightCallout": "Transforms activations along CONV IN inside Continuous KL-VAE / Tiny-VAE Spatial Autoencoder.",
          "contrastTag": "sd-vae-ft-mse",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/sdxl-turbo"
    ],
    "displayName": "SDXL-Turbo",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "SDXL-Turbo (stabilityai/sdxl-turbo) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 521,634 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stabilityai_sdxl_turbo_arch",
      "hidden": 768,
      "layers": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "512px (64 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers",
        "tooltip": "SDXL-Turbo (stabilityai/sdxl-turbo) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 521,634 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SDXL-Turbo Live Walkthrough",
          "narration": "Traces SDXL-Turbo across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_sdxl_turbo_a.spotlight",
          "title": "SDXL-Turbo: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on SDXL-Turbo (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "SDXL-Turbo",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-cascade"
    ],
    "displayName": "Stable Cascade",
    "extendsSubFamily": "vision.diffusion_prior_cascade_unclip",
    "curatedSummary": "Stable Cascade (stabilityai/stable-cascade) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via StableCascadeDecoderPipeline (32 layers, D=1280; 15,269 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stabilityai_stable_cascade_arch",
      "hidden": 1280,
      "layers": 32,
      "heads": 20,
      "intermediate": 5120,
      "vocab": 49408,
      "contextLength": 77
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 20 heads",
        "tooltip": "Stable Cascade (stabilityai/stable-cascade) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via StableCascadeDecoderPipeline (32 layers, D=1280; 15,269 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Cascade Live Walkthrough",
          "narration": "Traces Stable Cascade across Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) (32 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_casca.spotlight",
          "title": "Stable Cascade: CLIP Text Prompt Encoder & Token Projection",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP_Text(prompt)",
          "narration": "Encodes input text tokens into the shared CLIP text-image latent manifold. Configured on Stable Cascade (D=1280).",
          "insightCallout": "Transforms activations along CLIP TEXT inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen).",
          "contrastTag": "Stable Cascade",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-diffusion-3-medium-diffusers"
    ],
    "displayName": "stable-diffusion-3-medium-diffusers",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "stable-diffusion-3-medium-diffusers (stabilityai/stable-diffusion-3-medium-diffusers) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 15,698 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stabilityai_stable_diffusion_3_medium_diffusers_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "stable-diffusion-3-medium-diffusers (stabilityai/stable-diffusion-3-medium-diffusers) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 15,698 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "stable-diffusion-3-medium-diffusers Live Walkthrough",
          "narration": "Traces stable-diffusion-3-medium-diffusers across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_diffu.spotlight",
          "title": "stable-diffusion-3-medium-diffusers: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on stable-diffusion-3-medium-diffusers (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "stable-diffusion-3-mediu",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-diffusion-3-medium"
    ],
    "displayName": "Stable Diffusion 3 Medium",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Stable Diffusion 3 Medium (stabilityai/stable-diffusion-3-medium) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; 2,291 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "stabilityai_stable_diffusion_3_medium_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent U-Net Diffusion",
        "tooltip": "Stable Diffusion 3 Medium (stabilityai/stable-diffusion-3-medium) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; 2,291 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Diffusion 3 Medium Live Walkthrough",
          "narration": "Traces Stable Diffusion 3 Medium across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (6 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_diffu.spotlight",
          "title": "Stable Diffusion 3 Medium: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Stable Diffusion 3 Medium (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Stable Diffusion 3 Mediu",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-diffusion-3.5-large-turbo"
    ],
    "displayName": "stable-diffusion-3.5-large-turbo",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "stable-diffusion-3.5-large-turbo (stabilityai/stable-diffusion-3.5-large-turbo) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 2,186 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "stabilityai_stable_diffusion_3_5_large_turbo_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "stable-diffusion-3.5-large-turbo (stabilityai/stable-diffusion-3.5-large-turbo) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 2,186 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "stable-diffusion-3.5-large-turbo Live Walkthrough",
          "narration": "Traces stable-diffusion-3.5-large-turbo across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_diffu.spotlight",
          "title": "stable-diffusion-3.5-large-turbo: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on stable-diffusion-3.5-large-turbo (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "stable-diffusion-3.5-lar",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-diffusion-3.5-large"
    ],
    "displayName": "Stable Diffusion 3.5 Large",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Stable Diffusion 3.5 Large (stabilityai/stable-diffusion-3.5-large) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 43,388 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stabilityai_stable_diffusion_3_5_large_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "Stable Diffusion 3.5 Large (stabilityai/stable-diffusion-3.5-large) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 43,388 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Diffusion 3.5 Large Live Walkthrough",
          "narration": "Traces Stable Diffusion 3.5 Large across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_diffu.spotlight",
          "title": "Stable Diffusion 3.5 Large: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Stable Diffusion 3.5 Large (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Stable Diffusion 3.5 Lar",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-diffusion-3.5-medium"
    ],
    "displayName": "Stable Diffusion 3.5 Medium",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Stable Diffusion 3.5 Medium (stabilityai/stable-diffusion-3.5-medium) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 126,213 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stabilityai_stable_diffusion_3_5_medium_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "Stable Diffusion 3.5 Medium (stabilityai/stable-diffusion-3.5-medium) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 126,213 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Diffusion 3.5 Medium Live Walkthrough",
          "narration": "Traces Stable Diffusion 3.5 Medium across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_diffu.spotlight",
          "title": "Stable Diffusion 3.5 Medium: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Stable Diffusion 3.5 Medium (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Stable Diffusion 3.5 Med",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-diffusion-x4-upscaler"
    ],
    "displayName": "stable-diffusion-x4-upscaler",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "stable-diffusion-x4-upscaler (stabilityai/stable-diffusion-x4-upscaler) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionUpscalePipeline (23 layers, D=1024; 6,152 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "stabilityai_stable_diffusion_x4_upscaler_arch",
      "hidden": 1024,
      "layers": 23,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "23 layers / 16 heads",
        "tooltip": "stable-diffusion-x4-upscaler (stabilityai/stable-diffusion-x4-upscaler) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionUpscalePipeline (23 layers, D=1024; 6,152 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "stable-diffusion-x4-upscaler Live Walkthrough",
          "narration": "Traces stable-diffusion-x4-upscaler across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (23 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_diffu.spotlight",
          "title": "stable-diffusion-x4-upscaler: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on stable-diffusion-x4-upscaler (D=1024).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "stable-diffusion-x4-upsc",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-diffusion-xl-base-1.0"
    ],
    "displayName": "SDXL Base 1.0",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "SDXL Base 1.0 pairs dual CLIP text encoders (CLIP-ViT-L + OpenCLIP-ViT-bigG, 2048-dim concatenated context) with a 2.6B parameter time- and crop-conditioned Latent U-Net (320 -> 640 -> 1280 channels) and 8x spatial KL-VAE decoder.",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "stabilityai_stable_diffusion_xl_base_1_0_arch",
      "hidden": 1280,
      "layers": 12,
      "heads": 20,
      "intermediate": 5120,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "1024px (128x128 latent)",
      "vaeCompression": "8x spatial (4 channels)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "UNet [320, 640, 1280]",
        "tooltip": "SDXL Base 1.0 pairs dual CLIP text encoders (CLIP-ViT-L + OpenCLIP-ViT-bigG, 2048-dim concatenated context) with a 2.6B parameter time- and crop-conditioned Latent U-Net (320 -> 640 -> 1280 channels) and 8x spatial KL-VAE decoder."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SDXL Base 1.0 Live Walkthrough",
          "narration": "Traces SDXL Base 1.0 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_diffu.spotlight",
          "title": "SDXL Base 1.0: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on SDXL Base 1.0 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "SDXL Base 1.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-diffusion-xl-refiner-1.0"
    ],
    "displayName": "stable-diffusion-xl-refiner-1.0",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "stable-diffusion-xl-refiner-1.0 (stabilityai/stable-diffusion-xl-refiner-1.0) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLImg2ImgPipeline (2 layers, D=1280; 131,406 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stabilityai_stable_diffusion_xl_refiner_1_0_arch",
      "hidden": 1280,
      "layers": 2,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "stable-diffusion-xl-refiner-1.0 (stabilityai/stable-diffusion-xl-refiner-1.0) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLImg2ImgPipeline (2 layers, D=1280; 131,406 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "stable-diffusion-xl-refiner-1.0 Live Walkthrough",
          "narration": "Traces stable-diffusion-xl-refiner-1.0 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (2 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_diffu.spotlight",
          "title": "stable-diffusion-xl-refiner-1.0: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on stable-diffusion-xl-refiner-1.0 (D=1280).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "stable-diffusion-xl-refi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stable-diffusion-v1-5/stable-diffusion-inpainting"
    ],
    "displayName": "stable-diffusion-inpainting",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "stable-diffusion-inpainting (stable-diffusion-v1-5/stable-diffusion-inpainting) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionInpaintPipeline (12 layers, D=768; 202,808 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stable_diffusion_v1_5_stable_diffusion_inpainting_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "512px (64 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "stable-diffusion-inpainting (stable-diffusion-v1-5/stable-diffusion-inpainting) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionInpaintPipeline (12 layers, D=768; 202,808 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "stable-diffusion-inpainting Live Walkthrough",
          "narration": "Traces stable-diffusion-inpainting across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stable_diffusion_v1_5_st.spotlight",
          "title": "stable-diffusion-inpainting: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on stable-diffusion-inpainting (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "stable-diffusion-inpaint",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stable-diffusion-v1-5/stable-diffusion-v1-5"
    ],
    "displayName": "Stable Diffusion v1.5",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Stable Diffusion v1.5 (stable-diffusion-v1-5/stable-diffusion-v1-5) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 1,444,083 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "stable_diffusion_v1_5_stable_diffusion_v1_5_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "512px (64 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Stable Diffusion v1.5 (stable-diffusion-v1-5/stable-diffusion-v1-5) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 1,444,083 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Diffusion v1.5 Live Walkthrough",
          "narration": "Traces Stable Diffusion v1.5 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stable_diffusion_v1_5_st.spotlight",
          "title": "Stable Diffusion v1.5: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Stable Diffusion v1.5 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Stable Diffusion v1.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/HunyuanImage-2.1"
    ],
    "displayName": "HunyuanImage 2.0",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "HunyuanImage 2.0 (tencent/HunyuanImage-2.1) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 345 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tencent_hunyuanimage_2_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "HunyuanImage 2.0 (tencent/HunyuanImage-2.1) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 345 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HunyuanImage 2.0 Live Walkthrough",
          "narration": "Traces HunyuanImage 2.0 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuanimage_2_1.spotlight",
          "title": "HunyuanImage 2.0: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on HunyuanImage 2.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "HunyuanImage 2.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/HunyuanImage-3.0"
    ],
    "displayName": "HunyuanImage 3.0",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "HunyuanImage 3.0 (tencent/HunyuanImage-3.0) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via HunyuanImage3ForCausalMM (32 layers, D=4096; 4,724 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tencent_hunyuanimage_3_0_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 3072,
      "vocab": 133120,
      "contextLength": 22800,
      "experts": 64,
      "resolution": "384x384"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads (8 KV)",
        "tooltip": "HunyuanImage 3.0 (tencent/HunyuanImage-3.0) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via HunyuanImage3ForCausalMM (32 layers, D=4096; 4,724 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HunyuanImage 3.0 Live Walkthrough",
          "narration": "Traces HunyuanImage 3.0 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuanimage_3_0.spotlight",
          "title": "HunyuanImage 3.0: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on HunyuanImage 3.0 (D=4096).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "HunyuanImage 3.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "timbrooks/instruct-pix2pix"
    ],
    "displayName": "InstructPix2Pix",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "InstructPix2Pix (timbrooks/instruct-pix2pix) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionInstructPix2PixPipeline (12 layers, D=768; 39,895 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "timbrooks_instruct_pix2pix_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "512px (64 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "InstructPix2Pix (timbrooks/instruct-pix2pix) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionInstructPix2PixPipeline (12 layers, D=768; 39,895 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "InstructPix2Pix Live Walkthrough",
          "narration": "Traces InstructPix2Pix across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "timbrooks_instruct_pix2p.spotlight",
          "title": "InstructPix2Pix: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on InstructPix2Pix (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "InstructPix2Pix",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "timm/densenet121.ra_in1k"
    ],
    "displayName": "DenseNet-121",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "DenseNet-121 (timm/densenet121.ra_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 52,270 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "timm_densenet121_ra_in1k_arch"
    }
  },
  {
    "repoIds": [
      "timm/eva02_large_patch14_448.mim_m38m_ft_in22k_in1k"
    ],
    "displayName": "EVA-02",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "EVA-02 (timm/eva02_large_patch14_448.mim_m38m_ft_in22k_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 47,438 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "timm_eva02_large_patch14_448_mim_m38m_ft_in22k_in1k_arch"
    }
  },
  {
    "repoIds": [
      "timm/inception_v3.tv_in1k"
    ],
    "displayName": "Inception v3",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "Inception v3 (timm/inception_v3.tv_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 24,987 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "timm_inception_v3_tv_in1k_arch"
    }
  },
  {
    "repoIds": [
      "timm/inception_v4.tf_in1k"
    ],
    "displayName": "Inception v4",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "Inception v4 (timm/inception_v4.tf_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 97,443 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "timm_inception_v4_tf_in1k_arch"
    }
  },
  {
    "repoIds": [
      "timm/mobilenetv3_large_100.ra_in1k"
    ],
    "displayName": "MobileNetV3",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "MobileNetV3 (timm/mobilenetv3_large_100.ra_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 108,917 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "timm_mobilenetv3_large_100_ra_in1k_arch"
    }
  },
  {
    "repoIds": [
      "timm/resnext50_32x4d.a1h_in1k"
    ],
    "displayName": "ResNeXt-50",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "ResNeXt-50 (timm/resnext50_32x4d.a1h_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 26,170 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "timm_resnext50_32x4d_a1h_in1k_arch"
    }
  },
  {
    "repoIds": [
      "timm/tf_efficientnetv2_l.in21k_ft_in1k"
    ],
    "displayName": "EfficientNetV2",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "EfficientNetV2 (timm/tf_efficientnetv2_l.in21k_ft_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 14,926 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "timm_tf_efficientnetv2_l_in21k_ft_in1k_arch"
    }
  },
  {
    "repoIds": [
      "timm/vgg16.tv_in1k"
    ],
    "displayName": "VGG-16",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "VGG-16 (timm/vgg16.tv_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 28,216 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "timm_vgg16_tv_in1k_arch"
    }
  },
  {
    "repoIds": [
      "timm/vgg19.tv_in1k"
    ],
    "displayName": "VGG-19",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "VGG-19 (timm/vgg19.tv_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 10,604 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "timm_vgg19_tv_in1k_arch"
    }
  },
  {
    "repoIds": [
      "usyd-community/vitpose-base-simple"
    ],
    "displayName": "ViTPose Base",
    "extendsSubFamily": "vision.pose_keypoint",
    "curatedSummary": "ViTPose Base (usyd-community/vitpose-base-simple) implements Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet) via VitPoseForPoseEstimation (4 architectural stages, multi-stage latent tensor pipeline; 287,515 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "usyd_community_vitpose_base_simple_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Human Pose & Keypoint",
        "tooltip": "ViTPose Base (usyd-community/vitpose-base-simple) implements Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet) via VitPoseForPoseEstimation (4 architectural stages, multi-stage latent tensor pipeline; 287,515 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ViTPose Base Live Walkthrough",
          "narration": "Traces ViTPose Base across Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "usyd_community_vitpose_b.spotlight",
          "title": "ViTPose Base: High-Res Human/Body Crop Patchify",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = PatchEmbed(I_person_crop) + Pos2D",
          "narration": "Embeds detected person bounding crops at fine spatial granularity. Configured on ViTPose Base (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CROP EMBED inside Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet).",
          "contrastTag": "ViTPose Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "wanglab/medsam-vit-base"
    ],
    "displayName": "medsam-vit-base",
    "extendsSubFamily": "vision.promptable_segmentation",
    "curatedSummary": "medsam-vit-base (wanglab/medsam-vit-base) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (12 layers, D=768; 14,584 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "wanglab_medsam_vit_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 6144,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "medsam-vit-base (wanglab/medsam-vit-base) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (12 layers, D=768; 14,584 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "medsam-vit-base Live Walkthrough",
          "narration": "Traces medsam-vit-base across Promptable Two-Way Mask Transformer (SAM 1-3) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wanglab_medsam_vit_base_.spotlight",
          "title": "medsam-vit-base: High-Res ViT / Hiera Image Encoder (Window+Global)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
          "narration": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on medsam-vit-base (D=768).",
          "insightCallout": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3).",
          "contrastTag": "medsam-vit-base",
          "importance": 3
        }
      }
    ]
  }
])
