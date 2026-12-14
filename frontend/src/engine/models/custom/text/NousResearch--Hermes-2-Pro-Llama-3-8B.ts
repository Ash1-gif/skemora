import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "NousResearch/Hermes-2-Pro-Llama-3-8B",
  "archKey": "nousresearch_hermes_2_pro_llama_3_8b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Hermes-2-Pro-Llama-3-8B",
  "paperOrFamily": "NousResearch - Causal Dense LLM Decoder",
  "summary": "Hermes-2-Pro-Llama-3-8B (NousResearch/Hermes-2-Pro-Llama-3-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 3,365 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 128288,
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
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Hermes-2-Pro-Llama-3-8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Hermes-2-Pro-Llama-3-8B Live Walkthrough",
    "focusSummary": "Traces Hermes-2-Pro-Llama-3-8B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
