import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "BlinkDL/rwkv-7-world",
  "archKey": "blinkdl_rwkv_7_world_arch",
  "family": "text",
  "subfamilyId": "text.linear_rnn_xlstm",
  "priority": "P4",
  "displayName": "RWKV-7 Goose",
  "paperOrFamily": "BlinkDL - Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)",
  "summary": "RWKV-7 Goose (BlinkDL/rwkv-7-world) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via Linear RNN & Matrix Memory LM (4 architectural stages, multi-stage latent tensor pipeline; 12,050 HF downloads).",
  "mechanisms": [
    "Linear RNN & Matrix Memory LM backbone (linear_rnn_xlstm)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)"
  ],
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Linear RNN & Matrix Memory LM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Linear RNN & Matrix Memory",
        "detail": "Linear RNN & Matrix Memory LM"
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
            "sublabel": "[B, L, D_enc]",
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
    "focusLabel": "RWKV-7 Goose Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "rnn_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "rnn_cell",
        "archetype": "linear_deltanet"
      },
      {
        "stageId": "rnn_ffn",
        "archetype": "vision_vit"
      },
      {
        "stageId": "rnn_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "RWKV-7 Goose Live Walkthrough",
    "focusSummary": "Traces RWKV-7 Goose across Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "rnn_in": {
        "headline": "RWKV-7 Goose: Token Embedding + Token-Shift Mix",
        "summary": "Embeds tokens and blends adjacent timestep vectors (RWKV token shift or causal Conv1D stem) prior to linear recurrence. Configured on RWKV-7 Goose (multi-stage latent tensor pipeline).",
        "formula": "x_mix = mu * x_t + (1 - mu) * x_{t-1}",
        "intuition": "Transforms activations along TOKEN SHIFT inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_cell": {
        "headline": "RWKV-7 Goose: WKV / RG-LRU / mLSTM Matrix State Cell",
        "summary": "Updates fixed-size exponential-decay vector/matrix key-value memory via RWKV-7 Generalized Delta Rule, mLSTM, or RG-LRU. Configured on RWKV-7 Goose (multi-stage latent tensor pipeline).",
        "formula": "S_t = Decay_t * S_{t-1} + v_t * k_t^T; y_t = GroupNorm(q_t^T * S_t)",
        "intuition": "Transforms activations along MATRIX RNN inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_ffn": {
        "headline": "RWKV-7 Goose: Channel-Mix / GeGLU Feed-Forward Stack",
        "summary": "Per-token non-linear channel mixing expanding hidden width before residual addition. Configured on RWKV-7 Goose (multi-stage latent tensor pipeline).",
        "formula": "y = h + W_out * (SquaredReLU / GeGLU)(W_in * Norm(h))",
        "intuition": "Transforms activations along CHANNEL MIX inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_head": {
        "headline": "RWKV-7 Goose: Final Norm & Vocabulary Logits",
        "summary": "Produces next-token logits with constant memory footprint regardless of sequence length. Configured on RWKV-7 Goose (multi-stage latent tensor pipeline).",
        "formula": "logits = W_lm * LayerNorm(h_L)",
        "intuition": "Transforms activations along LM HEAD inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      }
    }
  }
})
