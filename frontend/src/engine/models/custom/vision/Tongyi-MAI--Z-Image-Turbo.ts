import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Tongyi-MAI/Z-Image-Turbo",
  "archKey": "tongyi_mai_z_image_turbo_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_mmdit_flow_matching",
  "priority": "P1",
  "displayName": "Z-Image Turbo",
  "paperOrFamily": "Alibaba Tongyi-MAI (Z-Image Turbo Single-Stream S3-DiT)",
  "summary": "Z-Image Turbo is a distilled 6B single-stream Diffusion Transformer (36 layers, D=2560, 32 heads) pairing Qwen3-4B prompt embeddings with 16-channel flow latents for sub-second 8-step photorealistic image synthesis.",
  "mechanisms": [
    "Single-stream S3-DiT backbone (36 layers, D=2560, 32 Q / 8 KV heads)",
    "Unified sequence concatenating Qwen3-4B text tokens and 2x2 latent patches",
    "Decoupled DMD + DMDR few-step rectified-flow distillation (8 NFE)"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 9728,
    "vocab": 151936,
    "contextLength": 40960,
    "resolution": "1024x1024"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "1024px Few-Step Flow",
        "detail": "8-NFE distilled trajectory"
      },
      {
        "title": "Qwen3-4B Conditioner",
        "detail": "Unified token + visual stream"
      }
    ],
    "rightCallouts": [
      {
        "title": "36 S3-DiT / 32 Q (8 KV)",
        "detail": "6.15B params · D=2,560 · SwiGLU"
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
            "sublabel": "D=2560",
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
            "sublabel": "D=2560",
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
    "focusLabel": "Z-Image Turbo Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "mmdit_text",
        "archetype": "prompt_enc",
        "headCount": 32
      },
      {
        "stageId": "mmdit_time",
        "archetype": "prompt_enc",
        "headCount": 32
      },
      {
        "stageId": "mmdit_latent",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "mmdit_joint",
        "archetype": "dit_adaln",
        "headCount": 32
      },
      {
        "stageId": "mmdit_vae",
        "archetype": "vae_causal_3d",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Z-Image Turbo Live Walkthrough",
    "focusSummary": "Traces Z-Image Turbo across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (36 layers, D=2560).",
    "stageNarrations": {
      "mmdit_text": {
        "headline": "Z-Image Turbo: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
        "summary": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Z-Image Turbo (D=2560).",
        "formula": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
        "intuition": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_time": {
        "headline": "Z-Image Turbo: Rectified-Flow Timestep & Guidance MLP",
        "summary": "Generates rectified-flow timestep and guidance-distillation conditioning signals driving every MMDiT AdaLN-Zero gate. Configured on Z-Image Turbo (D=2560).",
        "formula": "mod = AdaLN_MLP(Sinusoid(t) + Guidance(w) + PooledCLIP)",
        "intuition": "Transforms activations along FLOW TIMESTEP inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_latent": {
        "headline": "Z-Image Turbo: 16-Ch Latent 2x2 Patchify & 2D Axis RoPE",
        "summary": "Patches noisy 16-channel flow latents into sequence tokens tagged with 2D spatial Rotary Position Embeddings. Configured on Z-Image Turbo (D=2560).",
        "formula": "z_tok = Linear(Patchify_2x2(z_t)) + RoPE_2D(row, col)",
        "intuition": "Transforms activations along PATCHIFY + ROPE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_joint": {
        "headline": "Z-Image Turbo: Dual-Stream & Single-Stream MMDiT Velocity Stack",
        "summary": "Runs dual-stream modality-specific QKV/FFN projections with shared joint attention, single-stream DiT blocks, and rectified-flow ODE denoising. Configured on Z-Image Turbo (D=2560).",
        "formula": "Attn([Q_img; Q_txt], [K_img; K_txt], [V_img; V_txt]), v_theta = ProjOut(AdaLN(h_img))",
        "intuition": "Transforms activations along JOINT MMDIT inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_vae": {
        "headline": "Z-Image Turbo: 16-Ch Flow KL-VAE Latent Decoder",
        "summary": "Unscales clean 16-channel rectified-flow latents and upsamples 8x through high-fidelity KL-VAE ResNet blocks into sharp RGB pixels. Configured on Z-Image Turbo (D=2560).",
        "formula": "x_0 = VAE_Dec(Unscale(z_0))",
        "intuition": "Transforms activations along 16-CH KL-VAE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      }
    }
  }
})
