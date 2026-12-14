import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolLM3-3B-Base",
  "archKey": "huggingfacetb_smollm3_3b_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "SmolLM3 3B",
  "paperOrFamily": "HuggingFaceTB - Causal Dense LLM Decoder",
  "summary": "SmolLM3 3B (HuggingFaceTB/SmolLM3-3B-Base) implements Causal Dense LLM Decoder via SmolLM3ForCausalLM (36 layers, D=2048; 123,362 HF downloads).",
  "mechanisms": [
    "SmolLM3ForCausalLM backbone (smollm3)",
    "36 layers with D=2048, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 36,
    "heads": 16,
    "kvHeads": 4,
    "intermediate": 11008,
    "vocab": 128256,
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
        "title": "36 layers / 16 heads (4 KV)",
        "detail": "D=2048 - SmolLM3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolLM3 3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolLM3 3B Live Walkthrough",
    "focusSummary": "Traces SmolLM3 3B across Causal Dense LLM Decoder (36 layers, D=2048).",
    "stageNarrations": {}
  }
})
