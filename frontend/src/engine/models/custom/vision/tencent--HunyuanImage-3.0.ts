import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tencent/HunyuanImage-3.0",
  "archKey": "tencent_hunyuanimage_3_0_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_mmdit_flow_matching",
  "priority": "P4",
  "displayName": "HunyuanImage 3.0",
  "paperOrFamily": "tencent - MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)",
  "summary": "HunyuanImage 3.0 (tencent/HunyuanImage-3.0) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via HunyuanImage3ForCausalMM (32 layers, D=4096; 4,724 HF downloads).",
  "mechanisms": [
    "HunyuanImage3ForCausalMM backbone (hunyuan_image_3_moe)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)",
    "Mixture-of-Experts routing (2/64 experts active)"
  ],
  "defaultDims": {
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
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "384x384"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - HunyuanImage3ForCausalMM"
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
            "sublabel": "D=4096",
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
            "sublabel": "D=4096",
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
    "focusLabel": "HunyuanImage 3.0 Tensor Flow",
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
    "tourTitle": "HunyuanImage 3.0 Live Walkthrough",
    "focusSummary": "Traces HunyuanImage 3.0 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (32 layers, D=4096).",
    "stageNarrations": {
      "mmdit_text": {
        "headline": "HunyuanImage 3.0: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
        "summary": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on HunyuanImage 3.0 (D=4096).",
        "formula": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
        "intuition": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_time": {
        "headline": "HunyuanImage 3.0: Rectified-Flow Timestep & Guidance MLP",
        "summary": "Generates rectified-flow timestep and guidance-distillation conditioning signals driving every MMDiT AdaLN-Zero gate. Configured on HunyuanImage 3.0 (D=4096).",
        "formula": "mod = AdaLN_MLP(Sinusoid(t) + Guidance(w) + PooledCLIP)",
        "intuition": "Transforms activations along FLOW TIMESTEP inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_latent": {
        "headline": "HunyuanImage 3.0: 16-Ch Latent 2x2 Patchify & 2D Axis RoPE",
        "summary": "Patches noisy 16-channel flow latents into sequence tokens tagged with 2D spatial Rotary Position Embeddings. Configured on HunyuanImage 3.0 (D=4096).",
        "formula": "z_tok = Linear(Patchify_2x2(z_t)) + RoPE_2D(row, col)",
        "intuition": "Transforms activations along PATCHIFY + ROPE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_joint": {
        "headline": "HunyuanImage 3.0: Dual-Stream & Single-Stream MMDiT Velocity Stack",
        "summary": "Runs dual-stream modality-specific QKV/FFN projections with shared joint attention, single-stream DiT blocks, and rectified-flow ODE denoising. Configured on HunyuanImage 3.0 (D=4096).",
        "formula": "Attn([Q_img; Q_txt], [K_img; K_txt], [V_img; V_txt]), v_theta = ProjOut(AdaLN(h_img))",
        "intuition": "Transforms activations along JOINT MMDIT inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_vae": {
        "headline": "HunyuanImage 3.0: 16-Ch Flow KL-VAE Latent Decoder",
        "summary": "Unscales clean 16-channel rectified-flow latents and upsamples 8x through high-fidelity KL-VAE ResNet blocks into sharp RGB pixels. Configured on HunyuanImage 3.0 (D=4096).",
        "formula": "x_0 = VAE_Dec(Unscale(z_0))",
        "intuition": "Transforms activations along 16-CH KL-VAE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      }
    }
  }
})
