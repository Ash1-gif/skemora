import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "stabilityai/stable-diffusion-3-medium-diffusers",
  "archKey": "stabilityai_stable_diffusion_3_medium_diffusers_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_mmdit_flow_matching",
  "priority": "P3",
  "displayName": "stable-diffusion-3-medium-diffusers",
  "paperOrFamily": "stabilityai - MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)",
  "summary": "stable-diffusion-3-medium-diffusers (stabilityai/stable-diffusion-3-medium-diffusers) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via StableDiffusion3Pipeline (5 architectural stages, multi-stage latent tensor pipeline; 15,698 HF downloads).",
  "mechanisms": [
    "StableDiffusion3Pipeline backbone (StableDiffusion3Pipeline)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "StableDiffusion3Pipeline"
      }
    ],
    "rightCallouts": [
      {
        "title": "MMDiT Rectified Flow",
        "detail": "StableDiffusion3Pipeline"
      }
    ],
    "stageOverrides": {
      "mmdit_joint": {
        "innerBlocks": [
          {
            "idSuffix": "adaln1",
            "label": "AdaLN-Zero (t + cond)",
            "sublabel": "gamma_1, beta_1, alpha_1",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Dual-Stream & Single-Stream MMDiT Velocity Stack",
            "sublabel": "[B, N_img + L_txt, D]",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "xattn",
            "label": "Prompt / Cond Cross-Attn",
            "sublabel": "K, V from conditioner",
            "kind": "cross_attn"
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "AdaLN Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "SwiGLU / GeGLU FFN",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res3",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "mmdit_vae": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "16-Ch Flow KL-VAE Latent Decoder",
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
    "focusLabel": "stable-diffusion-3-medium-diffusers Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "mmdit_text",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "mmdit_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "mmdit_latent",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mmdit_joint",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "mmdit_vae",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "stable-diffusion-3-medium-diffusers Live Walkthrough",
    "focusSummary": "Traces stable-diffusion-3-medium-diffusers across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mmdit_text": {
        "headline": "stable-diffusion-3-medium-diffusers: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
        "summary": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on stable-diffusion-3-medium-diffusers (multi-stage latent tensor pipeline).",
        "formula": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
        "intuition": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_time": {
        "headline": "stable-diffusion-3-medium-diffusers: Rectified-Flow Timestep & Guidance MLP",
        "summary": "Generates rectified-flow timestep and guidance-distillation conditioning signals driving every MMDiT AdaLN-Zero gate. Configured on stable-diffusion-3-medium-diffusers (multi-stage latent tensor pipeline).",
        "formula": "mod = AdaLN_MLP(Sinusoid(t) + Guidance(w) + PooledCLIP)",
        "intuition": "Transforms activations along FLOW TIMESTEP inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_latent": {
        "headline": "stable-diffusion-3-medium-diffusers: 16-Ch Latent 2x2 Patchify & 2D Axis RoPE",
        "summary": "Patches noisy 16-channel flow latents into sequence tokens tagged with 2D spatial Rotary Position Embeddings. Configured on stable-diffusion-3-medium-diffusers (multi-stage latent tensor pipeline).",
        "formula": "z_tok = Linear(Patchify_2x2(z_t)) + RoPE_2D(row, col)",
        "intuition": "Transforms activations along PATCHIFY + ROPE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_joint": {
        "headline": "stable-diffusion-3-medium-diffusers: Dual-Stream & Single-Stream MMDiT Velocity Stack",
        "summary": "Runs dual-stream modality-specific QKV/FFN projections with shared joint attention, single-stream DiT blocks, and rectified-flow ODE denoising. Configured on stable-diffusion-3-medium-diffusers (multi-stage latent tensor pipeline).",
        "formula": "Attn([Q_img; Q_txt], [K_img; K_txt], [V_img; V_txt]), v_theta = ProjOut(AdaLN(h_img))",
        "intuition": "Transforms activations along JOINT MMDIT inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_vae": {
        "headline": "stable-diffusion-3-medium-diffusers: 16-Ch Flow KL-VAE Latent Decoder",
        "summary": "Unscales clean 16-channel rectified-flow latents and upsamples 8x through high-fidelity KL-VAE ResNet blocks into sharp RGB pixels. Configured on stable-diffusion-3-medium-diffusers (multi-stage latent tensor pipeline).",
        "formula": "x_0 = VAE_Dec(Unscale(z_0))",
        "intuition": "Transforms activations along 16-CH KL-VAE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      }
    }
  }
})
