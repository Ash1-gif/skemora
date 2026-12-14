import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Alpha-VLLM/Lumina-Image-2.0",
  "archKey": "alpha_vllm_lumina_image_2_0_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_class_dit",
  "priority": "P4",
  "displayName": "Lumina-Image 2.0",
  "paperOrFamily": "Alpha-VLLM - Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)",
  "summary": "Lumina-Image 2.0 (Alpha-VLLM/Lumina-Image-2.0) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via Lumina2Pipeline (26 layers, D=2304; 2,247 HF downloads).",
  "mechanisms": [
    "Lumina2Pipeline backbone (Lumina2Pipeline)",
    "26 layers with D=2304, 24 heads",
    "Subfamily family grammar: Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)"
  ],
  "defaultDims": {
    "hidden": 2304,
    "layers": 26,
    "heads": 24,
    "kvHeads": 4,
    "intermediate": 9216,
    "vocab": 256000,
    "contextLength": 8192,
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
        "title": "26 layers / 24 heads (4 KV)",
        "detail": "D=2304 - Lumina2Pipeline"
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
            "sublabel": "D=2304",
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
            "sublabel": "D=2304",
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
    "focusLabel": "Lumina-Image 2.0 Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "cdit_time",
        "archetype": "prompt_enc",
        "headCount": 24
      },
      {
        "stageId": "cdit_caption",
        "archetype": "prompt_enc",
        "headCount": 24
      },
      {
        "stageId": "cdit_blocks",
        "archetype": "dit_adaln",
        "headCount": 24
      },
      {
        "stageId": "cdit_vae",
        "archetype": "vae_causal_3d",
        "headCount": 24
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Lumina-Image 2.0 Live Walkthrough",
    "focusSummary": "Traces Lumina-Image 2.0 across Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) (26 layers, D=2304).",
    "stageNarrations": {
      "cdit_time": {
        "headline": "Lumina-Image 2.0: Timestep Sinusoid & Shared AdaLN-Zero MLP",
        "summary": "Synthesizes shared zero-initialized scale, shift, and residual gate parameters across DiT layers from timestep and class/text conditioning. Configured on Lumina-Image 2.0 (D=2304).",
        "formula": "(gamma, beta, alpha) = MLP(SiLU(t_emb + cond_emb))",
        "intuition": "Transforms activations along ADALN-ZERO inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_caption": {
        "headline": "Lumina-Image 2.0: Class / T5 Text Caption Projection",
        "summary": "Encodes and projects text tokens or class label embeddings into DiT width D for cross-attention conditioning. Configured on Lumina-Image 2.0 (D=2304).",
        "formula": "c_txt = Linear(T5_Embed(prompt))",
        "intuition": "Transforms activations along CAPTION COND inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_blocks": {
        "headline": "Lumina-Image 2.0: AdaLN-Zero Self-Attn + Cross-Attn DiT Stack",
        "summary": "Stacks isotropic DiT blocks modulated by AdaLN scale/shift/gate vectors with text cross-attention across denoising steps. Configured on Lumina-Image 2.0 (D=2304).",
        "formula": "x = x + alpha_1 * MHSA(gamma_1 * LN(x) + beta_1); x = x + CrossAttn(x, c_txt)",
        "intuition": "Transforms activations along DIT BLOCKS inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_vae": {
        "headline": "Lumina-Image 2.0: Linear Unpatchify & KL-VAE Pixel Decoder",
        "summary": "Unpatchifies denoised latents and decodes clean images back into full pixel RGB space via KL-VAE. Configured on Lumina-Image 2.0 (D=2304).",
        "formula": "eps_or_v = Reshape(Linear(AdaLN(h_L))), x_0 = Dec_VAE(z_0)",
        "intuition": "Transforms activations along UNPATCH + VAE inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      }
    }
  }
})
