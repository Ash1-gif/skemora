import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "Alpha-VLLM/Lumina-Image-2.0"
    ],
    "displayName": "Lumina-Image 2.0",
    "extendsSubFamily": "vision.diffusion_class_dit",
    "curatedSummary": "Lumina-Image 2.0 (Alpha-VLLM/Lumina-Image-2.0) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via Lumina2Pipeline (26 layers, D=2304; 2,247 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "alpha_vllm_lumina_image_2_0_arch",
      "hidden": 2304,
      "layers": 26,
      "heads": 24,
      "kvHeads": 4,
      "intermediate": 9216,
      "vocab": 256000,
      "contextLength": 8192,
      "resolution": "128x128"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "26 layers / 24 heads (4 KV)",
        "tooltip": "Lumina-Image 2.0 (Alpha-VLLM/Lumina-Image-2.0) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via Lumina2Pipeline (26 layers, D=2304; 2,247 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Lumina-Image 2.0 Live Walkthrough",
          "narration": "Traces Lumina-Image 2.0 across Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) (26 layers, D=2304)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "alpha_vllm_lumina_image_.spotlight",
          "title": "Lumina-Image 2.0: Timestep Sinusoid & Shared AdaLN-Zero MLP",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "(gamma, beta, alpha) = MLP(SiLU(t_emb + cond_emb))",
          "narration": "Synthesizes shared zero-initialized scale, shift, and residual gate parameters across DiT layers from timestep and class/text conditioning. Configured on Lumina-Image 2.0 (D=2304).",
          "insightCallout": "Transforms activations along ADALN-ZERO inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina).",
          "contrastTag": "Lumina-Image 2.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Alpha-VLLM/Lumina-Next-SFT"
    ],
    "displayName": "Lumina-Next-SFT",
    "extendsSubFamily": "vision.diffusion_class_dit",
    "curatedSummary": "Lumina-Next-SFT (Alpha-VLLM/Lumina-Next-SFT) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via Class/Text AdaLN-Zero DiT (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "alpha_vllm_lumina_next_sft_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Class/Text AdaLN-Zero DiT",
        "tooltip": "Lumina-Next-SFT (Alpha-VLLM/Lumina-Next-SFT) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via Class/Text AdaLN-Zero DiT (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Lumina-Next-SFT Live Walkthrough",
          "narration": "Traces Lumina-Next-SFT across Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "alpha_vllm_lumina_next_s.spotlight",
          "title": "Lumina-Next-SFT: Timestep Sinusoid & Shared AdaLN-Zero MLP",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "(gamma, beta, alpha) = MLP(SiLU(t_emb + cond_emb))",
          "narration": "Synthesizes shared zero-initialized scale, shift, and residual gate parameters across DiT layers from timestep and class/text conditioning. Configured on Lumina-Next-SFT (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along ADALN-ZERO inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina).",
          "contrastTag": "Lumina-Next-SFT",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "An-619/FastSAM"
    ],
    "displayName": "FastSAM",
    "extendsSubFamily": "vision.promptable_segmentation",
    "curatedSummary": "FastSAM (An-619/FastSAM) implements Promptable Two-Way Mask Transformer (SAM 1-3) via Promptable Two-Way Mask (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "an_619_fastsam_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Promptable Two-Way Mask",
        "tooltip": "FastSAM (An-619/FastSAM) implements Promptable Two-Way Mask Transformer (SAM 1-3) via Promptable Two-Way Mask (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FastSAM Live Walkthrough",
          "narration": "Traces FastSAM across Promptable Two-Way Mask Transformer (SAM 1-3) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "an_619_fastsam_arch.spotlight",
          "title": "FastSAM: High-Res ViT / Hiera Image Encoder (Window+Global)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
          "narration": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on FastSAM (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3).",
          "contrastTag": "FastSAM",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ByteDance/Hyper-SD"
    ],
    "displayName": "Hyper-SD",
    "extendsSubFamily": "vision.diffusion_consistency_distilled",
    "curatedSummary": "Hyper-SD (ByteDance/Hyper-SD) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 92,473 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "bytedance_hyper_sd_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Few-Step Consistency &",
        "tooltip": "Hyper-SD (ByteDance/Hyper-SD) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 92,473 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hyper-SD Live Walkthrough",
          "narration": "Traces Hyper-SD across Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "bytedance_hyper_sd_arch.spotlight",
          "title": "Hyper-SD: Distilled Text Prompt & Guidance Scale Cond",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP(prompt); w_emb = Sinusoid(w_cfg)",
          "narration": "Embeds text prompt alongside target CFG guidance scale w directly inside the student network. Configured on Hyper-SD (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT + W inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow).",
          "contrastTag": "Hyper-SD",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ByteDance/SDXL-Lightning"
    ],
    "displayName": "SDXL-Lightning",
    "extendsSubFamily": "vision.diffusion_consistency_distilled",
    "curatedSummary": "SDXL-Lightning (ByteDance/SDXL-Lightning) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 296,842 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "bytedance_sdxl_lightning_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Few-Step Consistency &",
        "tooltip": "SDXL-Lightning (ByteDance/SDXL-Lightning) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 296,842 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SDXL-Lightning Live Walkthrough",
          "narration": "Traces SDXL-Lightning across Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "bytedance_sdxl_lightning.spotlight",
          "title": "SDXL-Lightning: Distilled Text Prompt & Guidance Scale Cond",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP(prompt); w_emb = Sinusoid(w_cfg)",
          "narration": "Embeds text prompt alongside target CFG guidance scale w directly inside the student network. Configured on SDXL-Lightning (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT + W inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow).",
          "contrastTag": "SDXL-Lightning",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Comfy-Org/Flux-2-Dev"
    ],
    "displayName": "FLUX.2 Dev",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.2 Dev (Comfy-Org/Flux-2-Dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 1,614,015 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "comfy_org_flux_2_dev_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "FLUX.2 Dev (Comfy-Org/Flux-2-Dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 1,614,015 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.2 Dev Live Walkthrough",
          "narration": "Traces FLUX.2 Dev across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "comfy_org_flux_2_dev_arc.spotlight",
          "title": "FLUX.2 Dev: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.2 Dev (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.2 Dev",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Comfy-Org/Flux-2-Klein-4B"
    ],
    "displayName": "FLUX.2 Klein 4B",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "FLUX.2 Klein 4B (Comfy-Org/Flux-2-Klein-4B) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 1,828,529 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "comfy_org_flux_2_klein_4b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "FLUX.2 Klein 4B (Comfy-Org/Flux-2-Klein-4B) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 1,828,529 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FLUX.2 Klein 4B Live Walkthrough",
          "narration": "Traces FLUX.2 Klein 4B across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "comfy_org_flux_2_klein_4.spotlight",
          "title": "FLUX.2 Klein 4B: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.2 Klein 4B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "FLUX.2 Klein 4B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Comfy-Org/Krea-2"
    ],
    "displayName": "Krea 2",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Krea 2 (Comfy-Org/Krea-2) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 6,073,902 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "comfy_org_krea_2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "Krea 2 (Comfy-Org/Krea-2) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 6,073,902 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Krea 2 Live Walkthrough",
          "narration": "Traces Krea 2 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "comfy_org_krea_2_arch.spotlight",
          "title": "Krea 2: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Krea 2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Krea 2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Comfy-Org/Qwen-Image-2.1"
    ],
    "displayName": "Qwen-Image 2.1",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Qwen-Image 2.1 (Comfy-Org/Qwen-Image-2.1) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 9,482,382 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "comfy_org_qwen_image_2_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "Qwen-Image 2.1 (Comfy-Org/Qwen-Image-2.1) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 9,482,382 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen-Image 2.1 Live Walkthrough",
          "narration": "Traces Qwen-Image 2.1 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "comfy_org_qwen_image_2_1.spotlight",
          "title": "Qwen-Image 2.1: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Qwen-Image 2.1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Qwen-Image 2.1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "CompVis/ldm-text2im-large-256"
    ],
    "displayName": "Latent Diffusion Models (LDM)",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Latent Diffusion Models (LDM) (CompVis/ldm-text2im-large-256) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via LDMTextToImagePipeline (2 layers, D=1280; 652 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "compvis_ldm_text2im_large_256_arch",
      "hidden": 1280,
      "layers": 2,
      "resolution": "256px (32 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "Latent Diffusion Models (LDM) (CompVis/ldm-text2im-large-256) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via LDMTextToImagePipeline (2 layers, D=1280; 652 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Latent Diffusion Models (LDM) Live Walkthrough",
          "narration": "Traces Latent Diffusion Models (LDM) across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (2 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "compvis_ldm_text2im_larg.spotlight",
          "title": "Latent Diffusion Models (LDM): CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Latent Diffusion Models (LDM) (D=1280).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Latent Diffusion Models ",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "CompVis/stable-diffusion-v1-4"
    ],
    "displayName": "Stable Diffusion v1.4",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Stable Diffusion v1.4 (CompVis/stable-diffusion-v1-4) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 330,492 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "compvis_stable_diffusion_v1_4_arch",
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
        "tooltip": "Stable Diffusion v1.4 (CompVis/stable-diffusion-v1-4) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 330,492 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Diffusion v1.4 Live Walkthrough",
          "narration": "Traces Stable Diffusion v1.4 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "compvis_stable_diffusion.spotlight",
          "title": "Stable Diffusion v1.4: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Stable Diffusion v1.4 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Stable Diffusion v1.4",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "DeepFloyd/IF-I-XL-v1.0"
    ],
    "displayName": "DeepFloyd IF",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "DeepFloyd IF (DeepFloyd/IF-I-XL-v1.0) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via IFPipeline (6 architectural stages, multi-stage latent tensor pipeline; 1,598 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "deepfloyd_if_i_xl_v1_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent U-Net Diffusion",
        "tooltip": "DeepFloyd IF (DeepFloyd/IF-I-XL-v1.0) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via IFPipeline (6 architectural stages, multi-stage latent tensor pipeline; 1,598 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DeepFloyd IF Live Walkthrough",
          "narration": "Traces DeepFloyd IF across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (6 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "deepfloyd_if_i_xl_v1_0_a.spotlight",
          "title": "DeepFloyd IF: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on DeepFloyd IF (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "DeepFloyd IF",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Efficient-Large-Model/Sana-Video_2.5"
    ],
    "displayName": "Sana Video 2.5",
    "extendsSubFamily": "vision.diffusion_linear_attention_dit",
    "curatedSummary": "Sana Video 2.5 (Efficient-Large-Model/Sana-Video_2.5) implements Linear-Attention DiT & Deep Compression AE (Sana) via Linear-Attention DiT & Deep (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "efficient_large_model_sana_video_2_5_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Linear-Attention DiT & Deep",
        "tooltip": "Sana Video 2.5 (Efficient-Large-Model/Sana-Video_2.5) implements Linear-Attention DiT & Deep Compression AE (Sana) via Linear-Attention DiT & Deep (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Sana Video 2.5 Live Walkthrough",
          "narration": "Traces Sana Video 2.5 across Linear-Attention DiT & Deep Compression AE (Sana) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "efficient_large_model_sa.spotlight",
          "title": "Sana Video 2.5: Gemma Prompt Encoder & Flow Timestep MLP",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CaptionProj(GemmaEnc(prompt)), t_emb = MLP(Sinusoid(t))",
          "narration": "Encodes rich prompt descriptions through a frozen decoder-only Gemma text model paired with flow-matching timestep MLPs. Configured on Sana Video 2.5 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along GEMMA + TIME inside Linear-Attention DiT & Deep Compression AE (Sana).",
          "contrastTag": "Sana Video 2.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Efficient-Large-Model/Sana_1600M_1024px"
    ],
    "displayName": "NVIDIA Sana 1.6B",
    "extendsSubFamily": "vision.diffusion_linear_attention_dit",
    "curatedSummary": "NVIDIA Sana 1.6B (Efficient-Large-Model/Sana_1600M_1024px) implements Linear-Attention DiT & Deep Compression AE (Sana) via Linear-Attention DiT & Deep (4 architectural stages, multi-stage latent tensor pipeline; 506 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "efficient_large_model_sana_1600m_1024px_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Linear-Attention DiT & Deep",
        "tooltip": "NVIDIA Sana 1.6B (Efficient-Large-Model/Sana_1600M_1024px) implements Linear-Attention DiT & Deep Compression AE (Sana) via Linear-Attention DiT & Deep (4 architectural stages, multi-stage latent tensor pipeline; 506 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA Sana 1.6B Live Walkthrough",
          "narration": "Traces NVIDIA Sana 1.6B across Linear-Attention DiT & Deep Compression AE (Sana) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "efficient_large_model_sa.spotlight",
          "title": "NVIDIA Sana 1.6B: Gemma Prompt Encoder & Flow Timestep MLP",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CaptionProj(GemmaEnc(prompt)), t_emb = MLP(Sinusoid(t))",
          "narration": "Encodes rich prompt descriptions through a frozen decoder-only Gemma text model paired with flow-matching timestep MLPs. Configured on NVIDIA Sana 1.6B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along GEMMA + TIME inside Linear-Attention DiT & Deep Compression AE (Sana).",
          "contrastTag": "NVIDIA Sana 1.6B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Efficient-Large-Model/Sana_1600M_1024px_diffusers"
    ],
    "displayName": "Sana 1.5 / 1.6B (Linear-Attention DiT)",
    "extendsSubFamily": "vision.diffusion_linear_attention_dit",
    "curatedSummary": "Sana 1.5 / 1.6B (Linear-Attention DiT) (Efficient-Large-Model/Sana_1600M_1024px_diffusers) implements Linear-Attention DiT & Deep Compression AE (Sana) via SanaPipeline (26 layers, D=2304; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "efficient_large_model_sana_1600m_1024px_diffusers_arch",
      "hidden": 2304,
      "layers": 26,
      "heads": 70,
      "kvHeads": 4,
      "intermediate": 9216,
      "vocab": 256000,
      "contextLength": 8192,
      "resolution": "32x32"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "26 layers / 70 heads (4 KV)",
        "tooltip": "Sana 1.5 / 1.6B (Linear-Attention DiT) (Efficient-Large-Model/Sana_1600M_1024px_diffusers) implements Linear-Attention DiT & Deep Compression AE (Sana) via SanaPipeline (26 layers, D=2304; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Sana 1.5 / 1.6B (Linear-Attention DiT) Live Walkthrough",
          "narration": "Traces Sana 1.5 / 1.6B (Linear-Attention DiT) across Linear-Attention DiT & Deep Compression AE (Sana) (26 layers, D=2304)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "efficient_large_model_sa.spotlight",
          "title": "Sana 1.5 / 1.6B (Linear-Attention DiT): Gemma Prompt Encoder & Flow Timestep MLP",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CaptionProj(GemmaEnc(prompt)), t_emb = MLP(Sinusoid(t))",
          "narration": "Encodes rich prompt descriptions through a frozen decoder-only Gemma text model paired with flow-matching timestep MLPs. Configured on Sana 1.5 / 1.6B (Linear-Attention DiT) (D=2304).",
          "insightCallout": "Transforms activations along GEMMA + TIME inside Linear-Attention DiT & Deep Compression AE (Sana).",
          "contrastTag": "Sana 1.5 / 1.6B (Linear-",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Falconsai/nsfw_image_detection"
    ],
    "displayName": "nsfw_image_detection",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "nsfw_image_detection (Falconsai/nsfw_image_detection) implements Isotropic Patch Vision Transformer (ViT) via ViTForImageClassification (12 layers, D=768; 1,353,382 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "falconsai_nsfw_image_detection_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "resolution": "224x224"
    }
  },
  {
    "repoIds": [
      "HiDream-ai/HiDream-I1-Full"
    ],
    "displayName": "HiDream-I1-Full",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "HiDream-I1-Full (HiDream-ai/HiDream-I1-Full) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via HiDreamImagePipeline (12 layers, D=768; 1,151 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "hidream_ai_hidream_i1_full_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 20,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 248,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 20 heads",
        "tooltip": "HiDream-I1-Full (HiDream-ai/HiDream-I1-Full) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via HiDreamImagePipeline (12 layers, D=768; 1,151 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HiDream-I1-Full Live Walkthrough",
          "narration": "Traces HiDream-I1-Full across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hidream_ai_hidream_i1_fu.spotlight",
          "title": "HiDream-I1-Full: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on HiDream-I1-Full (D=768).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "HiDream-I1-Full",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "IDEA-Research/grounding-dino-base"
    ],
    "displayName": "Grounding DINO",
    "extendsSubFamily": "vision.open_vocab_detection",
    "curatedSummary": "Grounding DINO (IDEA-Research/grounding-dino-base) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via GroundingDinoForObjectDetection (6 layers, D=256; 1,469,321 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "idea_research_grounding_dino_base_arch",
      "hidden": 256,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 8 heads",
        "tooltip": "Grounding DINO (IDEA-Research/grounding-dino-base) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via GroundingDinoForObjectDetection (6 layers, D=256; 1,469,321 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Grounding DINO Live Walkthrough",
          "narration": "Traces Grounding DINO across Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) (6 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "idea_research_grounding_.spotlight",
          "title": "Grounding DINO: Multi-Scale Vision Encoder & Spatial Features",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = Backbone_ViT_Swin(I)",
          "narration": "Extracts dense visual region embeddings across scales. Configured on Grounding DINO (D=256).",
          "insightCallout": "Transforms activations along VISION ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2).",
          "contrastTag": "Grounding DINO",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "IDEA-Research/grounding-dino-tiny"
    ],
    "displayName": "grounding-dino-tiny",
    "extendsSubFamily": "vision.open_vocab_detection",
    "curatedSummary": "grounding-dino-tiny (IDEA-Research/grounding-dino-tiny) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via GroundingDinoForObjectDetection (6 layers, D=256; 635,987 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "idea_research_grounding_dino_tiny_arch",
      "hidden": 256,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 8 heads",
        "tooltip": "grounding-dino-tiny (IDEA-Research/grounding-dino-tiny) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via GroundingDinoForObjectDetection (6 layers, D=256; 635,987 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "grounding-dino-tiny Live Walkthrough",
          "narration": "Traces grounding-dino-tiny across Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) (6 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "idea_research_grounding_.spotlight",
          "title": "grounding-dino-tiny: Multi-Scale Vision Encoder & Spatial Features",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = Backbone_ViT_Swin(I)",
          "narration": "Extracts dense visual region embeddings across scales. Configured on grounding-dino-tiny (D=256).",
          "insightCallout": "Transforms activations along VISION ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2).",
          "contrastTag": "grounding-dino-tiny",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "InstantX/InstantID"
    ],
    "displayName": "InstantID",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "InstantID (InstantX/InstantID) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; 96,420 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "instantx_instantid_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent U-Net Diffusion",
        "tooltip": "InstantID (InstantX/InstantID) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; 96,420 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "InstantID Live Walkthrough",
          "narration": "Traces InstantID across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (6 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "instantx_instantid_arch.spotlight",
          "title": "InstantID: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on InstantID (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "InstantID",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Intel/dpt-hybrid-midas"
    ],
    "displayName": "DPT Hybrid MiDaS",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "DPT Hybrid MiDaS (Intel/dpt-hybrid-midas) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DPTForDepthEstimation (12 layers, D=768; 77,703 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "intel_dpt_hybrid_midas_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "resolution": "384x384"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "DPT Hybrid MiDaS (Intel/dpt-hybrid-midas) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DPTForDepthEstimation (12 layers, D=768; 77,703 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DPT Hybrid MiDaS Live Walkthrough",
          "narration": "Traces DPT Hybrid MiDaS across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "intel_dpt_hybrid_midas_a.spotlight",
          "title": "DPT Hybrid MiDaS: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on DPT Hybrid MiDaS (D=768).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "DPT Hybrid MiDaS",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Intel/dpt-large"
    ],
    "displayName": "MiDaS / DPT Large",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "MiDaS / DPT Large (Intel/dpt-large) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DPTForDepthEstimation (24 layers, D=1024; 24,190 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "intel_dpt_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "resolution": "384x384"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "MiDaS / DPT Large (Intel/dpt-large) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DPTForDepthEstimation (24 layers, D=1024; 24,190 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MiDaS / DPT Large Live Walkthrough",
          "narration": "Traces MiDaS / DPT Large across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "intel_dpt_large_arch.spotlight",
          "title": "MiDaS / DPT Large: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on MiDaS / DPT Large (D=1024).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "MiDaS / DPT Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Intel/zoedepth-nyu-kitti"
    ],
    "displayName": "ZoeDepth",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "ZoeDepth (Intel/zoedepth-nyu-kitti) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via ZoeDepthForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 32,744 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "intel_zoedepth_nyu_kitti_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "ZoeDepth (Intel/zoedepth-nyu-kitti) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via ZoeDepthForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 32,744 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ZoeDepth Live Walkthrough",
          "narration": "Traces ZoeDepth across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "intel_zoedepth_nyu_kitti.spotlight",
          "title": "ZoeDepth: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on ZoeDepth (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "ZoeDepth",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Kijai/SUPIR_pruned"
    ],
    "displayName": "SUPIR",
    "extendsSubFamily": "vision.super_resolution",
    "curatedSummary": "SUPIR (Kijai/SUPIR_pruned) implements Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) via Window-Attention PixelShuffle (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "kijai_supir_pruned_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Window-Attention",
        "tooltip": "SUPIR (Kijai/SUPIR_pruned) implements Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) via Window-Attention PixelShuffle (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SUPIR Live Walkthrough",
          "narration": "Traces SUPIR across Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kijai_supir_pruned_arch.spotlight",
          "title": "SUPIR: Shallow High-Res Feature Extraction Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_0 = Conv2d_3x3(I_lr)",
          "narration": "Extracts low-frequency color & edge features from the low-resolution input image. Configured on SUPIR (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SHALLOW STEM inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR).",
          "contrastTag": "SUPIR",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Kwai-Kolors/Kolors-diffusers"
    ],
    "displayName": "Kolors-diffusers",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Kolors-diffusers (Kwai-Kolors/Kolors-diffusers) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via KolorsPipeline (28 layers, D=4096; 1,063 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "kwai_kolors_kolors_diffusers_arch",
      "hidden": 4096,
      "layers": 28,
      "vocab": 65024,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers",
        "tooltip": "Kolors-diffusers (Kwai-Kolors/Kolors-diffusers) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via KolorsPipeline (28 layers, D=4096; 1,063 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Kolors-diffusers Live Walkthrough",
          "narration": "Traces Kolors-diffusers across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (28 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kwai_kolors_kolors_diffu.spotlight",
          "title": "Kolors-diffusers: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Kolors-diffusers (D=4096).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Kolors-diffusers",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Kwai-Kolors/Kolors"
    ],
    "displayName": "Kolors",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Kolors (Kwai-Kolors/Kolors) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (28 layers, D=4096; 805 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "kwai_kolors_kolors_arch",
      "hidden": 4096,
      "layers": 28,
      "vocab": 65024,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers",
        "tooltip": "Kolors (Kwai-Kolors/Kolors) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (28 layers, D=4096; 805 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Kolors Live Walkthrough",
          "narration": "Traces Kolors across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (28 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kwai_kolors_kolors_arch.spotlight",
          "title": "Kolors: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Kolors (D=4096).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Kolors",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LiheYoung/depth-anything-large-hf"
    ],
    "displayName": "Depth Anything V1",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Depth Anything V1 (LiheYoung/depth-anything-large-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 134,841 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "liheyoung_depth_anything_large_hf_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "Depth Anything V1 (LiheYoung/depth-anything-large-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 134,841 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Depth Anything V1 Live Walkthrough",
          "narration": "Traces Depth Anything V1 across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "liheyoung_depth_anything.spotlight",
          "title": "Depth Anything V1: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth Anything V1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Depth Anything V1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LiheYoung/depth-anything-small-hf"
    ],
    "displayName": "depth-anything-small-hf",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "depth-anything-small-hf (LiheYoung/depth-anything-small-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 13,329 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "liheyoung_depth_anything_small_hf_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction Transformer",
        "tooltip": "depth-anything-small-hf (LiheYoung/depth-anything-small-hf) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DepthAnythingForDepthEstimation (4 architectural stages, multi-stage latent tensor pipeline; 13,329 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "depth-anything-small-hf Live Walkthrough",
          "narration": "Traces depth-anything-small-hf across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "liheyoung_depth_anything.spotlight",
          "title": "depth-anything-small-hf: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on depth-anything-small-hf (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "depth-anything-small-hf",
          "importance": 3
        }
      }
    ]
  }
])
