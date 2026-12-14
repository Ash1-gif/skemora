import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "madebyollin/sdxl-vae-fp16-fix",
  "archKey": "madebyollin_sdxl_vae_fp16_fix_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_vae_tokenizer",
  "priority": "P2",
  "displayName": "sdxl-vae-fp16-fix",
  "paperOrFamily": "madebyollin - Continuous KL-VAE / Tiny-VAE Spatial Autoencoder",
  "summary": "sdxl-vae-fp16-fix (madebyollin/sdxl-vae-fp16-fix) implements Continuous KL-VAE / Tiny-VAE Spatial Autoencoder via AutoencoderKL (2 layers, D=512; 438,073 HF downloads).",
  "mechanisms": [
    "AutoencoderKL backbone (AutoencoderKL)",
    "2 layers with D=512",
    "Subfamily family grammar: Continuous KL-VAE / Tiny-VAE Spatial Autoencoder"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 2,
    "resolution": "512x512"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "512x512"
      }
    ],
    "rightCallouts": [
      {
        "title": "2 layers",
        "detail": "D=512 - AutoencoderKL"
      }
    ],
    "stageOverrides": {
      "vae_enc": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Multi-Resolution ResNet Conv Encoder (8x Down)",
            "sublabel": "D=512",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "vae_dec": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Symmetric Up-Block ResNet Pixel Decoder",
            "sublabel": "D=512",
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
    "focusLabel": "sdxl-vae-fp16-fix Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "vae_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "vae_enc",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "vae_lat",
        "archetype": "vision_vit"
      },
      {
        "stageId": "vae_dec",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "sdxl-vae-fp16-fix Live Walkthrough",
    "focusSummary": "Traces sdxl-vae-fp16-fix across Continuous KL-VAE / Tiny-VAE Spatial Autoencoder (2 layers, D=512).",
    "stageNarrations": {
      "vae_in": {
        "headline": "sdxl-vae-fp16-fix: Image Spatial Input & ConvIn Stem",
        "summary": "Maps normalized 3-channel RGB pixels ([-1, 1]) into initial 128-channel spatial features via 3x3 convolutions. Configured on sdxl-vae-fp16-fix (D=512).",
        "formula": "h_0 = Conv2d_3x3(I_rgb)",
        "intuition": "Transforms activations along CONV IN inside Continuous KL-VAE / Tiny-VAE Spatial Autoencoder."
      },
      "vae_enc": {
        "headline": "sdxl-vae-fp16-fix: Multi-Resolution ResNet Conv Encoder (8x Down)",
        "summary": "Compresses spatial resolution 8x across GroupNorm ResNet stages, bottleneck spatial self-attention, and Gaussian moments. Configured on sdxl-vae-fp16-fix (D=512).",
        "formula": "h_enc = MidAttn(DownsampleResBlocks(h_0))",
        "intuition": "Transforms activations along VAE ENCODER inside Continuous KL-VAE / Tiny-VAE Spatial Autoencoder."
      },
      "vae_lat": {
        "headline": "sdxl-vae-fp16-fix: Latent Bottleneck Quantization & Scale Norm",
        "summary": "Projects encoder features to mean/log-variance moments, samples continuous latents, and scales by dataset variance factor. Configured on sdxl-vae-fp16-fix (D=512).",
        "formula": "z = scaling * (mu + sigma * eps), eps ~ N(0, I)",
        "intuition": "Transforms activations along KL BOTTLENECK inside Continuous KL-VAE / Tiny-VAE Spatial Autoencoder."
      },
      "vae_dec": {
        "headline": "sdxl-vae-fp16-fix: Symmetric Up-Block ResNet Pixel Decoder",
        "summary": "Reconstructs sharp RGB pixels from continuous diffusion latents via nearest-neighbor 2x upsampling and symmetric ResNet blocks. Configured on sdxl-vae-fp16-fix (D=512).",
        "formula": "I_hat = ConvOut(SiLU(Norm(UpBlocks(MidBlock(PostQuant(z))))))",
        "intuition": "Transforms activations along VAE DECODER inside Continuous KL-VAE / Tiny-VAE Spatial Autoencoder."
      }
    }
  }
})
