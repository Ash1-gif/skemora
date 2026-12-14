import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "cerspense/zeroscope_v2_576w",
  "archKey": "cerspense_zeroscope_v2_576w_arch",
  "family": "video",
  "subfamilyId": "video.diffusion_unet_temporal",
  "priority": "P4",
  "displayName": "Zeroscope v2",
  "paperOrFamily": "cerspense - Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)",
  "summary": "Zeroscope v2 (cerspense/zeroscope_v2_576w) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via TextToVideoSDPipeline (23 layers, D=1024; 2,087 HF downloads).",
  "mechanisms": [
    "TextToVideoSDPipeline backbone (TextToVideoSDPipeline)",
    "23 layers with D=1024, 16 heads",
    "Subfamily family grammar: Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 23,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 49408,
    "contextLength": 77,
    "resolution": "32x32"
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "32x32"
      }
    ],
    "rightCallouts": [
      {
        "title": "23 layers / 16 heads",
        "detail": "D=1024 - TextToVideoSDPipeline"
      }
    ],
    "stageOverrides": {
      "vunet_down": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Factorized Spatial 2D + 1D Motion U-Net Down",
            "sublabel": "D=1024",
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
      "vunet_up": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Skip-Connected 3D U-Net Up + Denoising Loop",
            "sublabel": "D=1024",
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
      "vunet_vae": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Video / Image KL-VAE Decoder",
            "sublabel": "D=1024",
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
    "focusLabel": "Zeroscope v2 Tensor Flow",
    "layoutStyle": "hourglass_unet",
    "stages": [
      {
        "stageId": "vunet_cond",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "vunet_time",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "vunet_down",
        "archetype": "unet_pyramid",
        "headCount": 16,
        "skipToStageId": "vunet_up",
        "bridgeLabel": "U-Net Skip Residuals"
      },
      {
        "stageId": "vunet_up",
        "archetype": "unet_pyramid",
        "headCount": 16
      },
      {
        "stageId": "vunet_vae",
        "archetype": "vae_causal_3d",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Zeroscope v2 Live Walkthrough",
    "focusSummary": "Traces Zeroscope v2 across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (23 layers, D=1024).",
    "stageNarrations": {
      "vunet_cond": {
        "headline": "Zeroscope v2: CLIP Image / Text Conditioning & Motion Bucket",
        "summary": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on Zeroscope v2 (D=1024).",
        "formula": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
        "intuition": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      },
      "vunet_time": {
        "headline": "Zeroscope v2: Diffusion Timestep Schedule MLP",
        "summary": "Encodes diffusion timestep scalar t modulating both spatial and temporal ResBlocks. Configured on Zeroscope v2 (D=1024).",
        "formula": "t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along TIMESTEP inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      },
      "vunet_down": {
        "headline": "Zeroscope v2: Factorized Spatial 2D + 1D Motion U-Net Down",
        "summary": "Alternates frozen 2D SD spatial convolutions with inserted 1D temporal attention modules along frame axis T. Configured on Zeroscope v2 (D=1024).",
        "formula": "h = Mix_alpha(SpatialBlock(h), Temporal1DBlock(Reshape_T(h)))",
        "intuition": "Transforms activations along 2D+1D DOWN inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      },
      "vunet_up": {
        "headline": "Zeroscope v2: Skip-Connected 3D U-Net Up + Denoising Loop",
        "summary": "Upsamples denoised spatiotemporal latents across skip rails over multi-step scheduler iterations. Configured on Zeroscope v2 (D=1024).",
        "formula": "z_{t-1} = DenoiseStep(UpBlock3D(Concat(h_up, skip)))",
        "intuition": "Transforms activations along UP + DENOISE inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      },
      "vunet_vae": {
        "headline": "Zeroscope v2: Video / Image KL-VAE Decoder",
        "summary": "Reconstructs sharp RGB video frames from denoised temporal latent sequence. Configured on Zeroscope v2 (D=1024).",
        "formula": "Video_hat = VAE_Dec(z_0)",
        "intuition": "Transforms activations along KL-VAE DECODE inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      }
    }
  }
})
