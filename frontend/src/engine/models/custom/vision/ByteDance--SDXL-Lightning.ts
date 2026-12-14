import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ByteDance/SDXL-Lightning",
  "archKey": "bytedance_sdxl_lightning_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_consistency_distilled",
  "priority": "P2",
  "displayName": "SDXL-Lightning",
  "paperOrFamily": "ByteDance - Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)",
  "summary": "SDXL-Lightning (ByteDance/SDXL-Lightning) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 296,842 HF downloads).",
  "mechanisms": [
    "Few-Step Consistency & backbone (diffusion_consistency_distilled)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Few-Step Consistency &"
      }
    ],
    "rightCallouts": [
      {
        "title": "Few-Step Consistency &",
        "detail": "Few-Step Consistency &"
      }
    ],
    "stageOverrides": {
      "cons_stu": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "1-to-4 Step Distilled UNet/DiT Student Backbone",
            "sublabel": "[B, C_lat, H/8, W/8]",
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
      "cons_out": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "KL-VAE One-Shot Pixel Decoder",
            "sublabel": "[B, 3, H, W]",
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
    "focusLabel": "SDXL-Lightning Tensor Flow",
    "layoutStyle": "hourglass_unet",
    "stages": [
      {
        "stageId": "cons_txt",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "cons_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "cons_stu",
        "archetype": "unet_pyramid"
      },
      {
        "stageId": "cons_out",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "SDXL-Lightning Live Walkthrough",
    "focusSummary": "Traces SDXL-Lightning across Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "cons_txt": {
        "headline": "SDXL-Lightning: Distilled Text Prompt & Guidance Scale Cond",
        "summary": "Embeds text prompt alongside target CFG guidance scale w directly inside the student network. Configured on SDXL-Lightning (multi-stage latent tensor pipeline).",
        "formula": "c_txt = CLIP(prompt); w_emb = Sinusoid(w_cfg)",
        "intuition": "Transforms activations along PROMPT + W inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)."
      },
      "cons_time": {
        "headline": "SDXL-Lightning: Consistency Schedule (t, s -> 0 Origin Jump)",
        "summary": "Computes boundary-condition skip & output scaling coefficients enforcing self-consistency f(x_t, t) = x_0 across all t. Configured on SDXL-Lightning (multi-stage latent tensor pipeline).",
        "formula": "c_skip(t), c_out(t) = BoundaryConditions(t, sigma_data)",
        "intuition": "Transforms activations along STEP SCHEDULE inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)."
      },
      "cons_stu": {
        "headline": "SDXL-Lightning: 1-to-4 Step Distilled UNet/DiT Student Backbone",
        "summary": "Maps noisy latents straight to clean latent origin x_0 in just 1 to 4 forward passes via distilled trajectory jump. Configured on SDXL-Lightning (multi-stage latent tensor pipeline).",
        "formula": "f_theta(z_t, t, w) = c_skip(t)*z_t + c_out(t)*F_theta(z_t, t, c, w)",
        "intuition": "Transforms activations along CONSISTENCY NET inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)."
      },
      "cons_out": {
        "headline": "SDXL-Lightning: KL-VAE One-Shot Pixel Decoder",
        "summary": "Immediately decodes few-step consistency latents back to crisp RGB pixels. Configured on SDXL-Lightning (multi-stage latent tensor pipeline).",
        "formula": "I_hat = VAE_Dec(f_theta(z_t, t))",
        "intuition": "Transforms activations along VAE DECODE inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)."
      }
    }
  }
})
