import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigscience/bloom",
  "archKey": "bigscience_bloom_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "BLOOM 176B",
  "paperOrFamily": "bigscience - Causal Dense LLM Decoder",
  "summary": "BLOOM 176B (bigscience/bloom) implements Causal Dense LLM Decoder via BloomForCausalLM (70 layers, multi-stage latent tensor pipeline; 6,216 HF downloads).",
  "mechanisms": [
    "BloomForCausalLM backbone (bloom)",
    "70 layers with multi-stage latent tensor pipeline, 112 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "layers": 70,
    "heads": 112,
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
        "title": "70 layers / 112 heads",
        "detail": "multi-stage latent tensor pipeline - BloomForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BLOOM 176B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BLOOM 176B Live Walkthrough",
    "focusSummary": "Traces BLOOM 176B across Causal Dense LLM Decoder (70 layers, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
