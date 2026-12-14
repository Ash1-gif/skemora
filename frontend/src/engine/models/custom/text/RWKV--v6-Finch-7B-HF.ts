import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "RWKV/v6-Finch-7B-HF",
  "archKey": "rwkv_v6_finch_7b_hf_arch",
  "family": "text",
  "subfamilyId": "text.linear_rnn_xlstm",
  "priority": "P5",
  "displayName": "RWKV-6 Finch 7B",
  "paperOrFamily": "RWKV - Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)",
  "summary": "RWKV-6 Finch 7B (RWKV/v6-Finch-7B-HF) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via Rwkv6ForCausalLM (32 layers, D=4096; 498 HF downloads).",
  "mechanisms": [
    "Rwkv6ForCausalLM backbone (rwkv6)",
    "32 layers with D=4096, 64 heads",
    "Subfamily family grammar: Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 64,
    "vocab": 65536
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Rwkv6ForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 64 heads",
        "detail": "D=4096 - Rwkv6ForCausalLM"
      }
    ],
    "stageOverrides": {
      "rnn_cell": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "Pre-RMSNorm + InProj",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "WKV / RG-LRU / mLSTM Matrix State Cell",
            "sublabel": "D=4096",
            "kind": "ssm",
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
    "focusLabel": "RWKV-6 Finch 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "rnn_in",
        "archetype": "vision_vit",
        "headCount": 64
      },
      {
        "stageId": "rnn_cell",
        "archetype": "linear_deltanet",
        "headCount": 64
      },
      {
        "stageId": "rnn_ffn",
        "archetype": "vision_vit",
        "headCount": 64
      },
      {
        "stageId": "rnn_head",
        "archetype": "vision_vit",
        "headCount": 64
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "RWKV-6 Finch 7B Live Walkthrough",
    "focusSummary": "Traces RWKV-6 Finch 7B across Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) (32 layers, D=4096).",
    "stageNarrations": {
      "rnn_in": {
        "headline": "RWKV-6 Finch 7B: Token Embedding + Token-Shift Mix",
        "summary": "Embeds tokens and blends adjacent timestep vectors (RWKV token shift or causal Conv1D stem) prior to linear recurrence. Configured on RWKV-6 Finch 7B (D=4096).",
        "formula": "x_mix = mu * x_t + (1 - mu) * x_{t-1}",
        "intuition": "Transforms activations along TOKEN SHIFT inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_cell": {
        "headline": "RWKV-6 Finch 7B: WKV / RG-LRU / mLSTM Matrix State Cell",
        "summary": "Updates fixed-size exponential-decay vector/matrix key-value memory via RWKV-7 Generalized Delta Rule, mLSTM, or RG-LRU. Configured on RWKV-6 Finch 7B (D=4096).",
        "formula": "S_t = Decay_t * S_{t-1} + v_t * k_t^T; y_t = GroupNorm(q_t^T * S_t)",
        "intuition": "Transforms activations along MATRIX RNN inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_ffn": {
        "headline": "RWKV-6 Finch 7B: Channel-Mix / GeGLU Feed-Forward Stack",
        "summary": "Per-token non-linear channel mixing expanding hidden width before residual addition. Configured on RWKV-6 Finch 7B (D=4096).",
        "formula": "y = h + W_out * (SquaredReLU / GeGLU)(W_in * Norm(h))",
        "intuition": "Transforms activations along CHANNEL MIX inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_head": {
        "headline": "RWKV-6 Finch 7B: Final Norm & Vocabulary Logits",
        "summary": "Produces next-token logits with constant memory footprint regardless of sequence length. Configured on RWKV-6 Finch 7B (D=4096).",
        "formula": "logits = W_lm * LayerNorm(h_L)",
        "intuition": "Transforms activations along LM HEAD inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      }
    }
  }
})
