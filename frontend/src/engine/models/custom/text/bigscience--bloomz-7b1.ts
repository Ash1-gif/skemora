import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigscience/bloomz-7b1",
  "archKey": "bigscience_bloomz_7b1_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "BLOOMZ 7B1",
  "paperOrFamily": "bigscience - Causal Dense LLM Decoder",
  "summary": "BLOOMZ 7B1 (bigscience/bloomz-7b1) implements Causal Dense LLM Decoder via BloomForCausalLM (30 layers, multi-stage latent tensor pipeline; 2,329 HF downloads).",
  "mechanisms": [
    "BloomForCausalLM backbone (bloom)",
    "30 layers with multi-stage latent tensor pipeline, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "layers": 30,
    "heads": 32,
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
        "title": "30 layers / 32 heads",
        "detail": "multi-stage latent tensor pipeline - BloomForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BLOOMZ 7B1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BLOOMZ 7B1 Live Walkthrough",
    "focusSummary": "Traces BLOOMZ 7B1 across Causal Dense LLM Decoder (30 layers, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
