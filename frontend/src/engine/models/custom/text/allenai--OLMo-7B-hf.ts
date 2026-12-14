import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/OLMo-7B-hf",
  "archKey": "allenai_olmo_7b_hf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "OLMo 7B",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "OLMo 7B (allenai/OLMo-7B-hf) implements Causal Dense LLM Decoder via OlmoForCausalLM (32 layers, D=4096; 3,929 HF downloads).",
  "mechanisms": [
    "OlmoForCausalLM backbone (olmo)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 11008,
    "vocab": 50304,
    "contextLength": 2048
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,048 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=4096 - OlmoForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OLMo 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OLMo 7B Live Walkthrough",
    "focusSummary": "Traces OLMo 7B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
