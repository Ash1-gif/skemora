import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/GLM-Z1-32B-0414",
  "archKey": "zai_org_glm_z1_32b_0414_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "GLM-Z1-32B",
  "paperOrFamily": "zai-org - Causal Dense LLM Decoder",
  "summary": "GLM-Z1-32B (zai-org/GLM-Z1-32B-0414) implements Causal Dense LLM Decoder via Glm4ForCausalLM (61 layers, D=6144; 5,747 HF downloads).",
  "mechanisms": [
    "Glm4ForCausalLM backbone (glm4)",
    "61 layers with D=6144, 48 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 61,
    "heads": 48,
    "kvHeads": 2,
    "intermediate": 23040,
    "vocab": 151552,
    "contextLength": 32768
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "61 layers / 48 heads (2 KV)",
        "detail": "D=6144 - Glm4ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GLM-Z1-32B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GLM-Z1-32B Live Walkthrough",
    "focusSummary": "Traces GLM-Z1-32B across Causal Dense LLM Decoder (61 layers, D=6144).",
    "stageNarrations": {}
  }
})
