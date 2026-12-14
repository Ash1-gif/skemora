import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ByteDance-Seed/Seed-Coder-8B-Instruct",
  "archKey": "bytedance_seed_seed_coder_8b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Seed-Coder 8B",
  "paperOrFamily": "ByteDance-Seed - Causal Dense LLM Decoder",
  "summary": "Seed-Coder 8B (ByteDance-Seed/Seed-Coder-8B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 6,042 HF downloads).",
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
    "vocab": 155136,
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
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Seed-Coder 8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Seed-Coder 8B Live Walkthrough",
    "focusSummary": "Traces Seed-Coder 8B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
