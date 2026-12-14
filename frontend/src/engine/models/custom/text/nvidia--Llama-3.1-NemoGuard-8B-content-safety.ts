import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/Llama-3.1-NemoGuard-8B-content-safety",
  "archKey": "nvidia_llama_3_1_nemoguard_8b_content_safety_arch",
  "family": "text",
  "subfamilyId": "text.vanilla_recurrent",
  "priority": "P5",
  "displayName": "Llama-3.1-NemoGuard-8B-content-safety",
  "paperOrFamily": "nvidia - Classical Elman Recurrent Neural Network (RNN)",
  "summary": "Llama-3.1-NemoGuard-8B-content-safety (nvidia/Llama-3.1-NemoGuard-8B-content-safety) implements Classical Elman Recurrent Neural Network (RNN) via Classical Elman Recurrent Neural (4 architectural stages, multi-stage latent tensor pipeline; 260 HF downloads).",
  "mechanisms": [
    "Classical Elman Recurrent Neural backbone (vanilla_recurrent)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Classical Elman Recurrent Neural Network (RNN)"
  ],
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Classical Elman Recurrent Neural"
      }
    ],
    "rightCallouts": [
      {
        "title": "Classical Elman Recurrent",
        "detail": "Classical Elman Recurrent"
      }
    ],
    "stageOverrides": {
      "vrnn_cell": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "Pre-RMSNorm + InProj",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Elman Recurrent Tanh State Stepper",
            "sublabel": "[B, T, D_h]",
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
    "focusLabel": "Llama-3.1-NemoGuard-8B-content-safety Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "vrnn_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "vrnn_cell",
        "archetype": "linear_deltanet"
      },
      {
        "stageId": "vrnn_pool",
        "archetype": "vision_vit"
      },
      {
        "stageId": "vrnn_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Llama-3.1-NemoGuard-8B-content-safety Live Walkthrough",
    "focusSummary": "Traces Llama-3.1-NemoGuard-8B-content-safety across Classical Elman Recurrent Neural Network (RNN) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "vrnn_in": {
        "headline": "Llama-3.1-NemoGuard-8B-content-safety: Sequence Embedding / Vector Input Stem",
        "summary": "Embeds discrete sequence indices or scalar frames into dense vectors x_1 .. x_T. Configured on Llama-3.1-NemoGuard-8B-content-safety (multi-stage latent tensor pipeline).",
        "formula": "x_t = Embed(token_t) in R^{B x D_in}",
        "intuition": "Transforms activations along SEQ INPUT inside Classical Elman Recurrent Neural Network (RNN)."
      },
      "vrnn_cell": {
        "headline": "Llama-3.1-NemoGuard-8B-content-safety: Elman Recurrent Tanh State Stepper",
        "summary": "Applies shared recurrent transition matrix W_hh repeatedly across sequence timesteps t = 1..T. Configured on Llama-3.1-NemoGuard-8B-content-safety (multi-stage latent tensor pipeline).",
        "formula": "h_t = tanh(W_ih * x_t + W_hh * h_{t-1} + b)",
        "intuition": "Transforms activations along ELMAN RNN inside Classical Elman Recurrent Neural Network (RNN)."
      },
      "vrnn_pool": {
        "headline": "Llama-3.1-NemoGuard-8B-content-safety: Temporal Sequence Pooling & Projection",
        "summary": "Aggregates recurrent hidden states across all sequence steps (last-step state or temporal mean/max pooling). Configured on Llama-3.1-NemoGuard-8B-content-safety (multi-stage latent tensor pipeline).",
        "formula": "z = Pool_last_or_mean(Dropout(H_1..T))",
        "intuition": "Transforms activations along SEQ POOL inside Classical Elman Recurrent Neural Network (RNN)."
      },
      "vrnn_head": {
        "headline": "Llama-3.1-NemoGuard-8B-content-safety: Sequence Readout Projection & Output Distribution",
        "summary": "Reads out final or per-step hidden states through linear task projection. Configured on Llama-3.1-NemoGuard-8B-content-safety (multi-stage latent tensor pipeline).",
        "formula": "y = Softmax(W_out * h_T)",
        "intuition": "Transforms activations along SEQ HEAD inside Classical Elman Recurrent Neural Network (RNN)."
      }
    }
  }
})
