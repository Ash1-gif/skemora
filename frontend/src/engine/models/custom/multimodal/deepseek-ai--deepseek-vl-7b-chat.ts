import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/deepseek-vl-7b-chat",
  "archKey": "deepseek_ai_deepseek_vl_7b_chat_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.unified_any_to_any",
  "priority": "P5",
  "displayName": "DeepSeek-VL 7B",
  "paperOrFamily": "deepseek-ai - Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)",
  "summary": "DeepSeek-VL 7B (deepseek-ai/deepseek-vl-7b-chat) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via MultiModalityCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 1,984 HF downloads).",
  "mechanisms": [
    "MultiModalityCausalLM backbone (multi_modality)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "MultiModalityCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Unified Discrete Any-to-Any",
        "detail": "MultiModalityCausalLM"
      }
    ],
    "stageOverrides": {
      "any_vq_enc": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
            "sublabel": "[B, H/16, W/16, D]",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "any_tr": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Unified Any-to-Any Autoregressive / Hybrid Transformer",
            "sublabel": "[B, S_any, D]",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "any_vq_dec": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Discrete VQ Decoder & Unified Multimodal Output Heads",
            "sublabel": "[B, 3, H, W] | [B, S, V]",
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
    "focusLabel": "DeepSeek-VL 7B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "any_vq_enc",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "any_tok",
        "archetype": "vision_vit"
      },
      {
        "stageId": "any_tr",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "any_vq_dec",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-VL 7B Live Walkthrough",
    "focusSummary": "Traces DeepSeek-VL 7B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "any_vq_enc": {
        "headline": "DeepSeek-VL 7B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
        "summary": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on DeepSeek-VL 7B (multi-stage latent tensor pipeline).",
        "formula": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
        "intuition": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_tok": {
        "headline": "DeepSeek-VL 7B: Shared Text + Discrete Vision Multimodal Embedding",
        "summary": "Embeds text subwords and discrete visual codebook IDs into a single shared residual stream. Configured on DeepSeek-VL 7B (multi-stage latent tensor pipeline).",
        "formula": "E = UnifiedEmbed(Concat(text_ids, vis_vq_ids))",
        "intuition": "Transforms activations along SHARED VOCAB inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_tr": {
        "headline": "DeepSeek-VL 7B: Unified Any-to-Any Autoregressive / Hybrid Transformer",
        "summary": "Processes mixed text-image sequences with QK-Norm stability (or hybrid AR + continuous diffusion flow heads in Janus/Transfusion). Configured on DeepSeek-VL 7B (multi-stage latent tensor pipeline).",
        "formula": "H = QKNorm_SwiGLU_Transformer(E)",
        "intuition": "Transforms activations along ANY-TO-ANY TR inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_vq_dec": {
        "headline": "DeepSeek-VL 7B: Discrete VQ Decoder & Unified Multimodal Output Heads",
        "summary": "Routes generated text indices out as language tokens and generated image VQ codes through the VQGAN decoder into RGB images. Configured on DeepSeek-VL 7B (multi-stage latent tensor pipeline).",
        "formula": "Image = VQ_Dec(Gen_VQ_Tokens); Text = LM_Head(H)",
        "intuition": "Transforms activations along TEXT + VQ DEC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      }
    }
  }
})
