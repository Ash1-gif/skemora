import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolLM2-360M-Instruct",
  "archKey": "huggingfacetb_smollm2_360m_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "SmolLM2-360M-Instruct",
  "paperOrFamily": "HuggingFaceTB - Causal Dense LLM Decoder",
  "summary": "SmolLM2-360M-Instruct (HuggingFaceTB/SmolLM2-360M-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=960; 224,328 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "32 layers with D=960, 15 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 960,
    "layers": 32,
    "heads": 15,
    "kvHeads": 5,
    "intermediate": 2560,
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
        "title": "32 layers / 15 heads (5 KV)",
        "detail": "D=960 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolLM2-360M-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolLM2-360M-Instruct Live Walkthrough",
    "focusSummary": "Traces SmolLM2-360M-Instruct across Causal Dense LLM Decoder (32 layers, D=960).",
    "stageNarrations": {}
  }
})
