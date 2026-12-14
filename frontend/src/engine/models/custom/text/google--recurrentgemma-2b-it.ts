import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/recurrentgemma-2b-it",
  "archKey": "google_recurrentgemma_2b_it_arch",
  "family": "text",
  "subfamilyId": "text.linear_rnn_xlstm",
  "priority": "P4",
  "displayName": "RecurrentGemma 2B",
  "paperOrFamily": "google - Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)",
  "summary": "RecurrentGemma 2B (google/recurrentgemma-2b-it) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via RecurrentGemmaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 2,977 HF downloads).",
  "mechanisms": [
    "RecurrentGemmaForCausalLM backbone (recurrent_gemma)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)"
  ],
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "RecurrentGemmaForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Linear RNN & Matrix Memory",
        "detail": "RecurrentGemmaForCausalLM"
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
    "focusLabel": "RecurrentGemma 2B Tensor Flow",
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
    "tourTitle": "RecurrentGemma 2B Live Walkthrough",
    "focusSummary": "Traces RecurrentGemma 2B across Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "rnn_in": {
        "headline": "RecurrentGemma 2B: Token Embedding + Token-Shift Mix",
        "summary": "Embeds tokens and blends adjacent timestep vectors (RWKV token shift or causal Conv1D stem) prior to linear recurrence. Configured on RecurrentGemma 2B (multi-stage latent tensor pipeline).",
        "formula": "x_mix = mu * x_t + (1 - mu) * x_{t-1}",
        "intuition": "Transforms activations along TOKEN SHIFT inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_cell": {
        "headline": "RecurrentGemma 2B: WKV / RG-LRU / mLSTM Matrix State Cell",
        "summary": "Updates fixed-size exponential-decay vector/matrix key-value memory via RWKV-7 Generalized Delta Rule, mLSTM, or RG-LRU. Configured on RecurrentGemma 2B (multi-stage latent tensor pipeline).",
        "formula": "S_t = Decay_t * S_{t-1} + v_t * k_t^T; y_t = GroupNorm(q_t^T * S_t)",
        "intuition": "Transforms activations along MATRIX RNN inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_ffn": {
        "headline": "RecurrentGemma 2B: Channel-Mix / GeGLU Feed-Forward Stack",
        "summary": "Per-token non-linear channel mixing expanding hidden width before residual addition. Configured on RecurrentGemma 2B (multi-stage latent tensor pipeline).",
        "formula": "y = h + W_out * (SquaredReLU / GeGLU)(W_in * Norm(h))",
        "intuition": "Transforms activations along CHANNEL MIX inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      },
      "rnn_head": {
        "headline": "RecurrentGemma 2B: Final Norm & Vocabulary Logits",
        "summary": "Produces next-token logits with constant memory footprint regardless of sequence length. Configured on RecurrentGemma 2B (multi-stage latent tensor pipeline).",
        "formula": "logits = W_lm * LayerNorm(h_L)",
        "intuition": "Transforms activations along LM HEAD inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)."
      }
    }
  }
})
