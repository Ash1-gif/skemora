import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolLM2-1.7B-Instruct",
  "archKey": "huggingfacetb_smollm2_1_7b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "SmolLM2-1.7B",
  "paperOrFamily": "HuggingFaceTB - Causal Dense LLM Decoder",
  "summary": "SmolLM2-1.7B (HuggingFaceTB/SmolLM2-1.7B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (24 layers, D=2048; 214,770 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "24 layers with D=2048, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 8192,
    "vocab": 49152,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 32 heads (32 KV)",
        "detail": "D=2048 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolLM2-1.7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolLM2-1.7B Live Walkthrough",
    "focusSummary": "Traces SmolLM2-1.7B across Causal Dense LLM Decoder (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
