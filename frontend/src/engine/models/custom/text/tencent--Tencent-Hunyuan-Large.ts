import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tencent/Tencent-Hunyuan-Large",
  "archKey": "tencent_tencent_hunyuan_large_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Hunyuan-Large",
  "paperOrFamily": "tencent - Causal Dense LLM Decoder",
  "summary": "Hunyuan-Large (tencent/Tencent-Hunyuan-Large) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 2,451 HF downloads).",
  "mechanisms": [
    "Causal Dense LLM Decoder backbone (causal_dense_llm)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Causal Dense LLM Decoder"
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
        "detail": "Causal Dense LLM Decoder"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Causal Dense LLM Decoder"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Hunyuan-Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Hunyuan-Large Live Walkthrough",
    "focusSummary": "Traces Hunyuan-Large across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
