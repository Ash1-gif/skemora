import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/bitnet-b1.58-2B-4T",
  "archKey": "microsoft_bitnet_b1_58_2b_4t_arch",
  "family": "text",
  "subfamilyId": "text.causal_ternary_bitnet",
  "priority": "P4",
  "displayName": "BitNet 1.58-bit Ternary LLM",
  "paperOrFamily": "microsoft - 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58)",
  "summary": "BitNet 1.58-bit Ternary LLM (microsoft/bitnet-b1.58-2B-4T) implements 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58) via BitNetForCausalLM (30 layers, D=2560; 9,317 HF downloads).",
  "mechanisms": [
    "BitNetForCausalLM backbone (bitnet)",
    "30 layers with D=2560, 20 heads",
    "Subfamily family grammar: 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58)"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 30,
    "heads": 20,
    "kvHeads": 5,
    "intermediate": 6912,
    "vocab": 128256,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "30 layers / 20 heads (5 KV)",
        "detail": "D=2560 - BitNetForCausalLM"
      }
    ],
    "stageOverrides": {
      "bit_lin": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "1.58-Bit Ternary BitLinear {-1, 0, +1} Stack",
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
      }
    }
  },
  "atlas3d": {
    "focusLabel": "BitNet 1.58-bit Ternary LLM Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "bit_in",
        "archetype": "vision_vit",
        "headCount": 20
      },
      {
        "stageId": "bit_lin",
        "archetype": "transformer_gqa",
        "headCount": 20
      },
      {
        "stageId": "bit_mlp",
        "archetype": "vision_vit",
        "headCount": 20
      },
      {
        "stageId": "bit_head",
        "archetype": "vision_vit",
        "headCount": 20
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "BitNet 1.58-bit Ternary LLM Live Walkthrough",
    "focusSummary": "Traces BitNet 1.58-bit Ternary LLM across 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58) (30 layers, D=2560).",
    "stageNarrations": {
      "bit_in": {
        "headline": "BitNet 1.58-bit Ternary LLM: Token Embedding & SubLN Activation Scale",
        "summary": "Embeds tokens into BF16 residual vectors and quantizes per-token activations dynamically to symmetric INT8 via AbsMax scaling. Configured on BitNet 1.58-bit Ternary LLM (D=2560).",
        "formula": "x_q = RoundClip(x * 127 / max(|x|), -128, 127)",
        "intuition": "Transforms activations along EMBED + INT8 inside 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58)."
      },
      "bit_lin": {
        "headline": "BitNet 1.58-bit Ternary LLM: 1.58-Bit Ternary BitLinear {-1, 0, +1} Stack",
        "summary": "Replaces FP16 matrix multiplications with addition/subtraction-only ternary BitLinear weights {-1, 0, +1} plus SubLN normalization and ReLU^2 MLP. Configured on BitNet 1.58-bit Ternary LLM (D=2560).",
        "formula": "W_t = RoundClip(W / mean(|W|), -1, 1); y = SubLN(x_q @ W_t) * beta",
        "intuition": "Transforms activations along TERNARY {-1,0,+1} inside 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58)."
      },
      "bit_mlp": {
        "headline": "BitNet 1.58-bit Ternary LLM: BitLinear ReLU^2 Feed-Forward Stack",
        "summary": "Applies ternary weight addition-only ReLU^2 MLP transformations with SubLN before residual merge. Configured on BitNet 1.58-bit Ternary LLM (D=2560).",
        "formula": "y = x + BitLinear_down(SubLN(ReLU(BitLinear_up(x))^2))",
        "intuition": "Transforms activations along BITLINEAR MLP inside 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58)."
      },
      "bit_head": {
        "headline": "BitNet 1.58-bit Ternary LLM: Final RMSNorm & LM Output Head",
        "summary": "Projects BitNet hidden representations into next-token probability logits. Configured on BitNet 1.58-bit Ternary LLM (D=2560).",
        "formula": "logits = W_lm * RMSNorm(h_L)",
        "intuition": "Transforms activations along LM HEAD inside 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58)."
      }
    }
  }
})
