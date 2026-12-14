import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigscience/bloom-560m",
  "archKey": "bigscience_bloom_560m_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "bloom-560m",
  "paperOrFamily": "bigscience - Causal Dense LLM Decoder",
  "summary": "bloom-560m (bigscience/bloom-560m) implements Causal Dense LLM Decoder via BloomForCausalLM (24 layers, multi-stage latent tensor pipeline; 446,663 HF downloads).",
  "mechanisms": [
    "BloomForCausalLM backbone (bloom)",
    "24 layers with multi-stage latent tensor pipeline, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "layers": 24,
    "heads": 16,
    "vocab": 250880
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "BloomForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "multi-stage latent tensor pipeline - BloomForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "bloom-560m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "bloom-560m Live Walkthrough",
    "focusSummary": "Traces bloom-560m across Causal Dense LLM Decoder (24 layers, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
