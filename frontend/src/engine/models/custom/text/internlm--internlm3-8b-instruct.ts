import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "internlm/internlm3-8b-instruct",
  "archKey": "internlm_internlm3_8b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "InternLM 3 8B",
  "paperOrFamily": "internlm - Causal Dense LLM Decoder",
  "summary": "InternLM 3 8B (internlm/internlm3-8b-instruct) implements Causal Dense LLM Decoder via InternLM3ForCausalLM (48 layers, D=4096; 42,386 HF downloads).",
  "mechanisms": [
    "InternLM3ForCausalLM backbone (internlm3)",
    "48 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 48,
    "heads": 32,
    "kvHeads": 2,
    "intermediate": 10240,
    "vocab": 128512,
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
        "title": "48 layers / 32 heads (2 KV)",
        "detail": "D=4096 - InternLM3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "InternLM 3 8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "InternLM 3 8B Live Walkthrough",
    "focusSummary": "Traces InternLM 3 8B across Causal Dense LLM Decoder (48 layers, D=4096).",
    "stageNarrations": {}
  }
})
