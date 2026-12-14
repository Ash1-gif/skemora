import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "black-forest-labs/FLUX.1-dev",
  "archKey": "black_forest_labs_flux_1_dev_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_mmdit_flow_matching",
  "priority": "P2",
  "displayName": "FLUX.1 Dev",
  "paperOrFamily": "Black Forest Labs (FLUX.1-dev 12B Hybrid MMDiT)",
  "summary": "FLUX.1 Dev is a 12B Rectified-Flow Multimodal Diffusion Transformer pairing 19 dual-stream MMDiT blocks and 38 single-stream parallel DiT blocks (D=3072, 24 heads, 2D RoPE) with T5-XXL + CLIP-L conditioning and a 16-ch Flow KL-VAE.",
  "mechanisms": [
    "19 Dual-Stream MMDiT blocks + 38 Single-Stream DiT blocks (57 blocks, D=3072)",
    "Joint image-text attention with QK-Norm and 2D spatial Rotary Embeddings",
    "T5-XXL sequence conditioning (4096d -> 3072d) + CLIP-L pooled vector",
    "16-channel rectified-flow KL-VAE (8x spatial downsample)"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 57,
    "heads": 24,
    "intermediate": 12288,
    "contextLength": 512,
    "resolution": "1024px (128x128 -> 64x64 2x2 patch)",
    "vaeCompression": "8x spatial (16 channels)"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "16-Ch Flow VAE",
        "detail": "2x2 latent patchify + 2D RoPE"
      },
      {
        "title": "T5-XXL + CLIP-L",
        "detail": "Dual text K/V + pooled guidance"
      }
    ],
    "rightCallouts": [
      {
        "title": "19 Dual + 38 Single DiT",
        "detail": "12B params · D=3,072 · 24 heads"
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
    "focusLabel": "FLUX.1 Dev Tensor Flow",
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
    "tourTitle": "FLUX.1 Dev Live Walkthrough",
    "focusSummary": "Traces FLUX.1 Dev across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mmdit_text": {
        "headline": "FLUX.1 Dev: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
        "summary": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.1 Dev (multi-stage latent tensor pipeline).",
        "formula": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
        "intuition": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_time": {
        "headline": "FLUX.1 Dev: Rectified-Flow Timestep & Guidance MLP",
        "summary": "Generates rectified-flow timestep and guidance-distillation conditioning signals driving every MMDiT AdaLN-Zero gate. Configured on FLUX.1 Dev (multi-stage latent tensor pipeline).",
        "formula": "mod = AdaLN_MLP(Sinusoid(t) + Guidance(w) + PooledCLIP)",
        "intuition": "Transforms activations along FLOW TIMESTEP inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_latent": {
        "headline": "FLUX.1 Dev: 16-Ch Latent 2x2 Patchify & 2D Axis RoPE",
        "summary": "Patches noisy 16-channel flow latents into sequence tokens tagged with 2D spatial Rotary Position Embeddings. Configured on FLUX.1 Dev (multi-stage latent tensor pipeline).",
        "formula": "z_tok = Linear(Patchify_2x2(z_t)) + RoPE_2D(row, col)",
        "intuition": "Transforms activations along PATCHIFY + ROPE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_joint": {
        "headline": "FLUX.1 Dev: Dual-Stream & Single-Stream MMDiT Velocity Stack",
        "summary": "Runs dual-stream modality-specific QKV/FFN projections with shared joint attention, single-stream DiT blocks, and rectified-flow ODE denoising. Configured on FLUX.1 Dev (multi-stage latent tensor pipeline).",
        "formula": "Attn([Q_img; Q_txt], [K_img; K_txt], [V_img; V_txt]), v_theta = ProjOut(AdaLN(h_img))",
        "intuition": "Transforms activations along JOINT MMDIT inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_vae": {
        "headline": "FLUX.1 Dev: 16-Ch Flow KL-VAE Latent Decoder",
        "summary": "Unscales clean 16-channel rectified-flow latents and upsamples 8x through high-fidelity KL-VAE ResNet blocks into sharp RGB pixels. Configured on FLUX.1 Dev (multi-stage latent tensor pipeline).",
        "formula": "x_0 = VAE_Dec(Unscale(z_0))",
        "intuition": "Transforms activations along 16-CH KL-VAE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      }
    }
  }
})
