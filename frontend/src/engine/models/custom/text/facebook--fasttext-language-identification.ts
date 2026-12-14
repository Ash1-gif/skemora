import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/fasttext-language-identification",
  "archKey": "facebook_fasttext_language_identification_arch",
  "family": "text",
  "subfamilyId": "text.vanilla_recurrent",
  "priority": "P2",
  "displayName": "FastText",
  "paperOrFamily": "facebook - Classical Elman Recurrent Neural Network (RNN)",
  "summary": "FastText (facebook/fasttext-language-identification) implements Classical Elman Recurrent Neural Network (RNN) via Classical Elman Recurrent Neural (4 architectural stages, multi-stage latent tensor pipeline; 347,631 HF downloads).",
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
    "focusLabel": "FastText Tensor Flow",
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
    "tourTitle": "FastText Live Walkthrough",
    "focusSummary": "Traces FastText across Classical Elman Recurrent Neural Network (RNN) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "vrnn_in": {
        "headline": "FastText: Sequence Embedding / Vector Input Stem",
        "summary": "Embeds discrete sequence indices or scalar frames into dense vectors x_1 .. x_T. Configured on FastText (multi-stage latent tensor pipeline).",
        "formula": "x_t = Embed(token_t) in R^{B x D_in}",
        "intuition": "Transforms activations along SEQ INPUT inside Classical Elman Recurrent Neural Network (RNN)."
      },
      "vrnn_cell": {
        "headline": "FastText: Elman Recurrent Tanh State Stepper",
        "summary": "Applies shared recurrent transition matrix W_hh repeatedly across sequence timesteps t = 1..T. Configured on FastText (multi-stage latent tensor pipeline).",
        "formula": "h_t = tanh(W_ih * x_t + W_hh * h_{t-1} + b)",
        "intuition": "Transforms activations along ELMAN RNN inside Classical Elman Recurrent Neural Network (RNN)."
      },
      "vrnn_pool": {
        "headline": "FastText: Temporal Sequence Pooling & Projection",
        "summary": "Aggregates recurrent hidden states across all sequence steps (last-step state or temporal mean/max pooling). Configured on FastText (multi-stage latent tensor pipeline).",
        "formula": "z = Pool_last_or_mean(Dropout(H_1..T))",
        "intuition": "Transforms activations along SEQ POOL inside Classical Elman Recurrent Neural Network (RNN)."
      },
      "vrnn_head": {
        "headline": "FastText: Sequence Readout Projection & Output Distribution",
        "summary": "Reads out final or per-step hidden states through linear task projection. Configured on FastText (multi-stage latent tensor pipeline).",
        "formula": "y = Softmax(W_out * h_T)",
        "intuition": "Transforms activations along SEQ HEAD inside Classical Elman Recurrent Neural Network (RNN)."
      }
    }
  }
})
