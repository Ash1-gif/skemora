import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/olmicro-2.7b-base",
  "archKey": "allenai_olmicro_2_7b_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Olmicro 2.7B",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "Olmicro 2.7B (allenai/olmicro-2.7b-base) implements Causal Dense LLM Decoder via OlmicroForCausalLM (30 layers, D=1536; 42,293 HF downloads).",
  "mechanisms": [
    "OlmicroForCausalLM backbone (olmicro)",
    "30 layers with D=1536, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 30,
    "heads": 16,
    "kvHeads": 8,
    "intermediate": 12288,
    "vocab": 100352,
    "contextLength": 65536
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "65,536 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "30 layers / 16 heads (8 KV)",
        "detail": "D=1536 - OlmicroForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Olmicro 2.7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Olmicro 2.7B Live Walkthrough",
    "focusSummary": "Traces Olmicro 2.7B across Causal Dense LLM Decoder (30 layers, D=1536).",
    "stageNarrations": {}
  }
})
