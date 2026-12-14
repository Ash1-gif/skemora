import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/gemma-4-26B-A4B-it",
  "archKey": "google_gemma_4_26b_a4b_it_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.unified_any_to_any",
  "priority": "P1",
  "displayName": "Gemma 4 26B A4B",
  "paperOrFamily": "google - Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)",
  "summary": "Gemma 4 26B A4B (google/gemma-4-26B-A4B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (30 layers, D=2816; 3,229,086 HF downloads).",
  "mechanisms": [
    "Gemma4ForConditionalGeneration backbone (gemma4)",
    "30 layers with D=2816, 16 heads",
    "Subfamily family grammar: Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)",
    "Mixture-of-Experts routing (2/128 experts active)"
  ],
  "defaultDims": {
    "hidden": 2816,
    "layers": 30,
    "heads": 16,
    "kvHeads": 8,
    "intermediate": 2112,
    "vocab": 262144,
    "contextLength": 262144,
    "experts": 128
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "30 layers / 16 heads (8 KV)",
        "detail": "D=2816 - Gemma4ForConditionalGeneration"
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
            "sublabel": "D=2816",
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
            "sublabel": "D=2816",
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
            "sublabel": "D=2816",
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
    "focusLabel": "Gemma 4 26B A4B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "any_vq_enc",
        "archetype": "vae_causal_3d",
        "headCount": 16
      },
      {
        "stageId": "any_tok",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "any_tr",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "any_vq_dec",
        "archetype": "vae_causal_3d",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Gemma 4 26B A4B Live Walkthrough",
    "focusSummary": "Traces Gemma 4 26B A4B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (30 layers, D=2816).",
    "stageNarrations": {
      "any_vq_enc": {
        "headline": "Gemma 4 26B A4B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
        "summary": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Gemma 4 26B A4B (D=2816).",
        "formula": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
        "intuition": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_tok": {
        "headline": "Gemma 4 26B A4B: Shared Text + Discrete Vision Multimodal Embedding",
        "summary": "Embeds text subwords and discrete visual codebook IDs into a single shared residual stream. Configured on Gemma 4 26B A4B (D=2816).",
        "formula": "E = UnifiedEmbed(Concat(text_ids, vis_vq_ids))",
        "intuition": "Transforms activations along SHARED VOCAB inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_tr": {
        "headline": "Gemma 4 26B A4B: Unified Any-to-Any Autoregressive / Hybrid Transformer",
        "summary": "Processes mixed text-image sequences with QK-Norm stability (or hybrid AR + continuous diffusion flow heads in Janus/Transfusion). Configured on Gemma 4 26B A4B (D=2816).",
        "formula": "H = QKNorm_SwiGLU_Transformer(E)",
        "intuition": "Transforms activations along ANY-TO-ANY TR inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_vq_dec": {
        "headline": "Gemma 4 26B A4B: Discrete VQ Decoder & Unified Multimodal Output Heads",
        "summary": "Routes generated text indices out as language tokens and generated image VQ codes through the VQGAN decoder into RGB images. Configured on Gemma 4 26B A4B (D=2816).",
        "formula": "Image = VQ_Dec(Gen_VQ_Tokens); Text = LM_Head(H)",
        "intuition": "Transforms activations along TEXT + VQ DEC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      }
    }
  }
})
