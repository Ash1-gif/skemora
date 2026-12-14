import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Tencent-Hunyuan/HunyuanDiT-Diffusers",
  "archKey": "tencent_hunyuan_hunyuandit_diffusers_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_class_dit",
  "priority": "P5",
  "displayName": "Hunyuan-DiT",
  "paperOrFamily": "Tencent-Hunyuan - Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)",
  "summary": "Hunyuan-DiT (Tencent-Hunyuan/HunyuanDiT-Diffusers) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via HunyuanDiTPipeline (24 layers, D=1408; 267 HF downloads).",
  "mechanisms": [
    "HunyuanDiTPipeline backbone (HunyuanDiTPipeline)",
    "24 layers with D=1408, 16 heads",
    "Subfamily family grammar: Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)"
  ],
  "defaultDims": {
    "hidden": 1408,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 47020,
    "contextLength": 512,
    "resolution": "128x128"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "128x128"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1408 - HunyuanDiTPipeline"
      }
    ],
    "stageOverrides": {
      "cdit_blocks": {
        "innerBlocks": [
          {
            "idSuffix": "adaln1",
            "label": "AdaLN-Zero (t + cond)",
            "sublabel": "gamma_1, beta_1, alpha_1",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "AdaLN-Zero Self-Attn + Cross-Attn DiT Stack",
            "sublabel": "D=1408",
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
      "cdit_vae": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Linear Unpatchify & KL-VAE Pixel Decoder",
            "sublabel": "D=1408",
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
    "focusLabel": "Hunyuan-DiT Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "cdit_time",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "cdit_caption",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "cdit_blocks",
        "archetype": "dit_adaln",
        "headCount": 16
      },
      {
        "stageId": "cdit_vae",
        "archetype": "vae_causal_3d",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Hunyuan-DiT Live Walkthrough",
    "focusSummary": "Traces Hunyuan-DiT across Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) (24 layers, D=1408).",
    "stageNarrations": {
      "cdit_time": {
        "headline": "Hunyuan-DiT: Timestep Sinusoid & Shared AdaLN-Zero MLP",
        "summary": "Synthesizes shared zero-initialized scale, shift, and residual gate parameters across DiT layers from timestep and class/text conditioning. Configured on Hunyuan-DiT (D=1408).",
        "formula": "(gamma, beta, alpha) = MLP(SiLU(t_emb + cond_emb))",
        "intuition": "Transforms activations along ADALN-ZERO inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_caption": {
        "headline": "Hunyuan-DiT: Class / T5 Text Caption Projection",
        "summary": "Encodes and projects text tokens or class label embeddings into DiT width D for cross-attention conditioning. Configured on Hunyuan-DiT (D=1408).",
        "formula": "c_txt = Linear(T5_Embed(prompt))",
        "intuition": "Transforms activations along CAPTION COND inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_blocks": {
        "headline": "Hunyuan-DiT: AdaLN-Zero Self-Attn + Cross-Attn DiT Stack",
        "summary": "Stacks isotropic DiT blocks modulated by AdaLN scale/shift/gate vectors with text cross-attention across denoising steps. Configured on Hunyuan-DiT (D=1408).",
        "formula": "x = x + alpha_1 * MHSA(gamma_1 * LN(x) + beta_1); x = x + CrossAttn(x, c_txt)",
        "intuition": "Transforms activations along DIT BLOCKS inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_vae": {
        "headline": "Hunyuan-DiT: Linear Unpatchify & KL-VAE Pixel Decoder",
        "summary": "Unpatchifies denoised latents and decodes clean images back into full pixel RGB space via KL-VAE. Configured on Hunyuan-DiT (D=1408).",
        "formula": "eps_or_v = Reshape(Linear(AdaLN(h_L))), x_0 = Dec_VAE(z_0)",
        "intuition": "Transforms activations along UNPATCH + VAE inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      }
    }
  }
})
