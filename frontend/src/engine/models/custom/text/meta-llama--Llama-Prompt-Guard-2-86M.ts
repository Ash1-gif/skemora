import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meta-llama/Llama-Prompt-Guard-2-86M",
  "archKey": "meta_llama_llama_prompt_guard_2_86m_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P3",
  "displayName": "Llama-Prompt-Guard-2-86M",
  "paperOrFamily": "meta-llama - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "Llama-Prompt-Guard-2-86M (meta-llama/Llama-Prompt-Guard-2-86M) implements Bidirectional Encoder (Post-LN / Classic) via DebertaV2ForSequenceClassification (3 architectural stages, multi-stage latent tensor pipeline; 107,542 HF downloads).",
  "mechanisms": [
    "DebertaV2ForSequenceClassification backbone (deberta-v2)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "DebertaV2ForSequenceClassification"
      }
    ],
    "rightCallouts": [
      {
        "title": "Bidirectional Encoder",
        "detail": "DebertaV2ForSequenceClassifica"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Llama-Prompt-Guard-2-86M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-Prompt-Guard-2-86M Live Walkthrough",
    "focusSummary": "Traces Llama-Prompt-Guard-2-86M across Bidirectional Encoder (Post-LN / Classic) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
