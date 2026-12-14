import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Phind/Phind-CodeLlama-34B-v2",
  "archKey": "phind_phind_codellama_34b_v2_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Phind-CodeLlama 34B",
  "paperOrFamily": "Phind - Causal Dense LLM Decoder",
  "summary": "Phind-CodeLlama 34B (Phind/Phind-CodeLlama-34B-v2) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=8192; 789 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "48 layers with D=8192, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 48,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 22016,
    "vocab": 32000,
    "contextLength": 16384
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "16,384 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 64 heads (8 KV)",
        "detail": "D=8192 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phind-CodeLlama 34B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phind-CodeLlama 34B Live Walkthrough",
    "focusSummary": "Traces Phind-CodeLlama 34B across Causal Dense LLM Decoder (48 layers, D=8192).",
    "stageNarrations": {}
  }
})
