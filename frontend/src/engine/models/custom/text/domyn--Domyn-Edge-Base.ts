import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "domyn/Domyn-Edge-Base",
  "archKey": "domyn_domyn_edge_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Domyn Edge 3.93B",
  "paperOrFamily": "domyn - Causal Dense LLM Decoder",
  "summary": "Domyn Edge 3.93B (domyn/Domyn-Edge-Base) implements Causal Dense LLM Decoder via DomynEdgeForCausalLM (36 layers, D=2560; 2,201 HF downloads).",
  "mechanisms": [
    "DomynEdgeForCausalLM backbone (domynedge)",
    "36 layers with D=2560, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 9728,
    "vocab": 115272,
    "contextLength": 262144
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=2560 - DomynEdgeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Domyn Edge 3.93B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Domyn Edge 3.93B Live Walkthrough",
    "focusSummary": "Traces Domyn Edge 3.93B across Causal Dense LLM Decoder (36 layers, D=2560).",
    "stageNarrations": {}
  }
})
