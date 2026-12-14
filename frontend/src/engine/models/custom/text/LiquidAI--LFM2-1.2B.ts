import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "LiquidAI/LFM2-1.2B",
  "archKey": "liquidai_lfm2_1_2b_arch",
  "family": "text",
  "subfamilyId": "text.causal_conv_hybrid",
  "priority": "P3",
  "displayName": "Liquid AI LFM2",
  "paperOrFamily": "LiquidAI - Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3)",
  "summary": "Liquid AI LFM2 (LiquidAI/LFM2-1.2B) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2ForCausalLM (16 layers, D=2048; 17,166 HF downloads).",
  "mechanisms": [
    "Lfm2ForCausalLM backbone (lfm2)",
    "16 layers with D=2048, 32 heads",
    "Subfamily family grammar: Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3)"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 16,
    "heads": 32,
    "kvHeads": 8,
    "vocab": 65536,
    "contextLength": 128000
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "128,000 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "16 layers / 32 heads (8 KV)",
        "detail": "D=2048 - Lfm2ForCausalLM"
      }
    ],
    "stageOverrides": {
      "lfm_attn": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Periodic RoPE GQA & SwiGLU Layers",
            "sublabel": "D=2048",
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
    "focusLabel": "Liquid AI LFM2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "lfm_emb",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "lfm_conv",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "lfm_attn",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "lfm_head",
        "archetype": "vision_vit",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Liquid AI LFM2 Live Walkthrough",
    "focusSummary": "Traces Liquid AI LFM2 across Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) (16 layers, D=2048).",
    "stageNarrations": {
      "lfm_emb": {
        "headline": "Liquid AI LFM2: Token Embedding & Block Dispatcher",
        "summary": "Embeds discrete tokens for Liquid Foundation edge-optimized hybrid short-conv + attention architecture. Configured on Liquid AI LFM2 (D=2048).",
        "formula": "Z_0 = E[x_ids]",
        "intuition": "Transforms activations along LFM EMBED inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3)."
      },
      "lfm_conv": {
        "headline": "Liquid AI LFM2: Multiplicative Gated Short-Conv1D Stack",
        "summary": "Mixes short causal neighborhoods with dual multiplicative gating (B, C gates) for ultra-low edge decoding latency. Configured on Liquid AI LFM2 (D=2048).",
        "formula": "y = OutProj(B * DepthwiseConv1D_k(C * x))",
        "intuition": "Transforms activations along SHORT-CONV inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3)."
      },
      "lfm_attn": {
        "headline": "Liquid AI LFM2: Periodic RoPE GQA & SwiGLU Layers",
        "summary": "Interleaves sparse Grouped-Query Attention layers to capture long-range cross-token dependencies. Configured on Liquid AI LFM2 (D=2048).",
        "formula": "h = h + O_proj(GQA_RoPE(Norm(h))); h = h + SwiGLU(Norm(h))",
        "intuition": "Transforms activations along GQA + MLP inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3)."
      },
      "lfm_head": {
        "headline": "Liquid AI LFM2: Final RMSNorm & LM Head",
        "summary": "Predicts next-token vocabulary distribution. Configured on Liquid AI LFM2 (D=2048).",
        "formula": "logits = W_lm * RMSNorm(h_L)",
        "intuition": "Transforms activations along LM HEAD inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3)."
      }
    }
  }
})
