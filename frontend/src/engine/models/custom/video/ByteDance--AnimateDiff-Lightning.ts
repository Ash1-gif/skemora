import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ByteDance/AnimateDiff-Lightning",
  "archKey": "bytedance_animatediff_lightning_arch",
  "family": "video",
  "subfamilyId": "video.diffusion_unet_temporal",
  "priority": "P3",
  "displayName": "AnimateDiff Lightning",
  "paperOrFamily": "ByteDance - Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)",
  "summary": "AnimateDiff Lightning (ByteDance/AnimateDiff-Lightning) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 103,238 HF downloads).",
  "mechanisms": [
    "Spatio-Temporal Motion U-Net backbone (diffusion_unet_temporal)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)"
  ],
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Spatio-Temporal Motion U-Net"
      }
    ],
    "rightCallouts": [
      {
        "title": "Spatio-Temporal Motion U-Net",
        "detail": "Spatio-Temporal Motion U-Net"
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
            "sublabel": "[B*T, C_s, H_s, W_s]",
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
            "sublabel": "[B*T, 4, H/8, W/8]",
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
            "sublabel": "[B, T, 3, H, W]",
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
    "focusLabel": "AnimateDiff Lightning Tensor Flow",
    "layoutStyle": "hourglass_unet",
    "stages": [
      {
        "stageId": "vunet_cond",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "vunet_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "vunet_down",
        "archetype": "unet_pyramid",
        "skipToStageId": "vunet_up",
        "bridgeLabel": "U-Net Skip Residuals"
      },
      {
        "stageId": "vunet_up",
        "archetype": "unet_pyramid"
      },
      {
        "stageId": "vunet_vae",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "AnimateDiff Lightning Live Walkthrough",
    "focusSummary": "Traces AnimateDiff Lightning across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "vunet_cond": {
        "headline": "AnimateDiff Lightning: CLIP Image / Text Conditioning & Motion Bucket",
        "summary": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on AnimateDiff Lightning (multi-stage latent tensor pipeline).",
        "formula": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
        "intuition": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      },
      "vunet_time": {
        "headline": "AnimateDiff Lightning: Diffusion Timestep Schedule MLP",
        "summary": "Encodes diffusion timestep scalar t modulating both spatial and temporal ResBlocks. Configured on AnimateDiff Lightning (multi-stage latent tensor pipeline).",
        "formula": "t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along TIMESTEP inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      },
      "vunet_down": {
        "headline": "AnimateDiff Lightning: Factorized Spatial 2D + 1D Motion U-Net Down",
        "summary": "Alternates frozen 2D SD spatial convolutions with inserted 1D temporal attention modules along frame axis T. Configured on AnimateDiff Lightning (multi-stage latent tensor pipeline).",
        "formula": "h = Mix_alpha(SpatialBlock(h), Temporal1DBlock(Reshape_T(h)))",
        "intuition": "Transforms activations along 2D+1D DOWN inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      },
      "vunet_up": {
        "headline": "AnimateDiff Lightning: Skip-Connected 3D U-Net Up + Denoising Loop",
        "summary": "Upsamples denoised spatiotemporal latents across skip rails over multi-step scheduler iterations. Configured on AnimateDiff Lightning (multi-stage latent tensor pipeline).",
        "formula": "z_{t-1} = DenoiseStep(UpBlock3D(Concat(h_up, skip)))",
        "intuition": "Transforms activations along UP + DENOISE inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      },
      "vunet_vae": {
        "headline": "AnimateDiff Lightning: Video / Image KL-VAE Decoder",
        "summary": "Reconstructs sharp RGB video frames from denoised temporal latent sequence. Configured on AnimateDiff Lightning (multi-stage latent tensor pipeline).",
        "formula": "Video_hat = VAE_Dec(z_0)",
        "intuition": "Transforms activations along KL-VAE DECODE inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL)."
      }
    }
  }
})
