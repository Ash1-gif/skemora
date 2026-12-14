import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "SG161222/Realistic_Vision_V5.1_noVAE",
  "archKey": "sg161222_realistic_vision_v5_1_novae_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_latent_unet",
  "priority": "P2",
  "displayName": "Realistic_Vision_V5.1_noVAE",
  "paperOrFamily": "SG161222 - Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)",
  "summary": "Realistic_Vision_V5.1_noVAE (SG161222/Realistic_Vision_V5.1_noVAE) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 200,695 HF downloads).",
  "mechanisms": [
    "StableDiffusionPipeline backbone (StableDiffusionPipeline)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 49408,
    "contextLength": 77,
    "resolution": "512px (64 latent)"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "512px (64 latent)"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - StableDiffusionPipeline"
      }
    ],
    "stageOverrides": {
      "dunet_down": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Multi-Scale U-Net Encoder (ResNet + CrossAttn)",
            "sublabel": "D=768",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "sattn",
            "label": "Spatial Self & Cross-Attn",
            "kind": "attn"
          },
          {
            "idSuffix": "resample",
            "label": "2x Strided Downsample Conv",
            "kind": "pool"
          }
        ]
      },
      "dunet_mid": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "U-Net Bottleneck Mid-Block",
            "sublabel": "D=768",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "sattn",
            "label": "Spatial Self & Cross-Attn",
            "kind": "attn"
          },
          {
            "idSuffix": "resample",
            "label": "Mid-Level Attention Bridge",
            "kind": "pool"
          }
        ]
      },
      "dunet_up": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Skip-Connected U-Net Upsample Decoder & Denoise Loop",
            "sublabel": "D=768",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "sattn",
            "label": "Spatial Self & Cross-Attn",
            "kind": "attn"
          },
          {
            "idSuffix": "resample",
            "label": "2x Nearest Upsample + Skip",
            "kind": "pool"
          }
        ]
      },
      "sd_vae_dec": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "KL-VAE Continuous Latent Decoder",
            "sublabel": "D=768",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Realistic_Vision_V5.1_noVAE Tensor Flow",
    "layoutStyle": "hourglass_unet",
    "stages": [
      {
        "stageId": "dunet_cond",
        "archetype": "prompt_enc",
        "headCount": 12
      },
      {
        "stageId": "dunet_time",
        "archetype": "prompt_enc",
        "headCount": 12
      },
      {
        "stageId": "dunet_down",
        "archetype": "unet_pyramid",
        "headCount": 12,
        "skipToStageId": "dunet_up",
        "bridgeLabel": "U-Net Skip Residuals"
      },
      {
        "stageId": "dunet_mid",
        "archetype": "unet_pyramid",
        "headCount": 12
      },
      {
        "stageId": "dunet_up",
        "archetype": "unet_pyramid",
        "headCount": 12
      },
      {
        "stageId": "sd_vae_dec",
        "archetype": "vae_causal_3d",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Realistic_Vision_V5.1_noVAE Live Walkthrough",
    "focusSummary": "Traces Realistic_Vision_V5.1_noVAE across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768).",
    "stageNarrations": {
      "dunet_cond": {
        "headline": "Realistic_Vision_V5.1_noVAE: CLIP-L & OpenCLIP-G Prompt Encoders",
        "summary": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Realistic_Vision_V5.1_noVAE (D=768).",
        "formula": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
        "intuition": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)."
      },
      "dunet_time": {
        "headline": "Realistic_Vision_V5.1_noVAE: Timestep Sinusoid & SDXL Micro-Conditioning",
        "summary": "Maps scalar noise step t and aesthetic/resolution micro-conditions into AdaGN modulation embeddings. Configured on Realistic_Vision_V5.1_noVAE (D=768).",
        "formula": "t_emb = MLP_SiLU(Sinusoid(t)) + AddEmbed(orig_size, crop, target_size)",
        "intuition": "Transforms activations along TIME SCHEDULE inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)."
      },
      "dunet_down": {
        "headline": "Realistic_Vision_V5.1_noVAE: Multi-Scale U-Net Encoder (ResNet + CrossAttn)",
        "summary": "Compresses noisy 4-ch latent z_t through GroupNorm AdaGN ResBlocks and spatial cross-attention stages while storing encoder skip activations. Configured on Realistic_Vision_V5.1_noVAE (D=768).",
        "formula": "h_down^s = SpatialTransformer(ResBlock(h_down^{s-1}, t_emb), c_txt)",
        "intuition": "Transforms activations along DOWN BLOCKS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)."
      },
      "dunet_mid": {
        "headline": "Realistic_Vision_V5.1_noVAE: U-Net Bottleneck Mid-Block",
        "summary": "Processes lowest-resolution global semantic layout at the U-Net U-turn before skip-connected decoding. Configured on Realistic_Vision_V5.1_noVAE (D=768).",
        "formula": "h_mid = ResBlock(CrossAttnTransformer(ResBlock(h_down^L, t_emb), c_txt))",
        "intuition": "Transforms activations along MID BOTTLENECK inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)."
      },
      "dunet_up": {
        "headline": "Realistic_Vision_V5.1_noVAE: Skip-Connected U-Net Upsample Decoder & Denoise Loop",
        "summary": "Concatenates encoder skip features into symmetric Up-Blocks, applies CFG guidance, and iterates across denoising steps t = T -> 0. Configured on Realistic_Vision_V5.1_noVAE (D=768).",
        "formula": "eps_hat = eps_u + w*(eps_c - eps_u), z_{t-1} = Step(z_t, eps_hat, t)",
        "intuition": "Transforms activations along UP + CFG LOOP inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)."
      },
      "sd_vae_dec": {
        "headline": "Realistic_Vision_V5.1_noVAE: KL-VAE Continuous Latent Decoder",
        "summary": "Unscales denoised 4-channel latent z_0 and upsamples 8x through symmetric ResNet decoder blocks back to full RGB pixels. Configured on Realistic_Vision_V5.1_noVAE (D=768).",
        "formula": "x_0 = ConvOut(UpBlocks(MidBlock(PostQuantConv(z_0 / scale))))",
        "intuition": "Transforms activations along KL-VAE DECODE inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky)."
      }
    }
  }
})
