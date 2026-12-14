import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai/diffusers-ct_imagenet64",
  "archKey": "openai_diffusers_ct_imagenet64_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_consistency_distilled",
  "priority": "P5",
  "displayName": "Consistency Models",
  "paperOrFamily": "openai - Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)",
  "summary": "Consistency Models (openai/diffusers-ct_imagenet64) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via ConsistencyModelPipeline (3 layers, D=768; 54 HF downloads).",
  "mechanisms": [
    "ConsistencyModelPipeline backbone (ConsistencyModelPipeline)",
    "3 layers with D=768",
    "Subfamily family grammar: Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 3,
    "resolution": "64x64"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "64x64"
      }
    ],
    "rightCallouts": [
      {
        "title": "3 layers",
        "detail": "D=768 - ConsistencyModelPipeline"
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
    "focusLabel": "Consistency Models Tensor Flow",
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
    "tourTitle": "Consistency Models Live Walkthrough",
    "focusSummary": "Traces Consistency Models across Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) (3 layers, D=768).",
    "stageNarrations": {
      "cons_txt": {
        "headline": "Consistency Models: Distilled Text Prompt & Guidance Scale Cond",
        "summary": "Embeds text prompt alongside target CFG guidance scale w directly inside the student network. Configured on Consistency Models (D=768).",
        "formula": "c_txt = CLIP(prompt); w_emb = Sinusoid(w_cfg)",
        "intuition": "Transforms activations along PROMPT + W inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)."
      },
      "cons_time": {
        "headline": "Consistency Models: Consistency Schedule (t, s -> 0 Origin Jump)",
        "summary": "Computes boundary-condition skip & output scaling coefficients enforcing self-consistency f(x_t, t) = x_0 across all t. Configured on Consistency Models (D=768).",
        "formula": "c_skip(t), c_out(t) = BoundaryConditions(t, sigma_data)",
        "intuition": "Transforms activations along STEP SCHEDULE inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)."
      },
      "cons_stu": {
        "headline": "Consistency Models: 1-to-4 Step Distilled UNet/DiT Student Backbone",
        "summary": "Maps noisy latents straight to clean latent origin x_0 in just 1 to 4 forward passes via distilled trajectory jump. Configured on Consistency Models (D=768).",
        "formula": "f_theta(z_t, t, w) = c_skip(t)*z_t + c_out(t)*F_theta(z_t, t, c, w)",
        "intuition": "Transforms activations along CONSISTENCY NET inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)."
      },
      "cons_out": {
        "headline": "Consistency Models: KL-VAE One-Shot Pixel Decoder",
        "summary": "Immediately decodes few-step consistency latents back to crisp RGB pixels. Configured on Consistency Models (D=768).",
        "formula": "I_hat = VAE_Dec(f_theta(z_t, t))",
        "intuition": "Transforms activations along VAE DECODE inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow)."
      }
    }
  }
})
