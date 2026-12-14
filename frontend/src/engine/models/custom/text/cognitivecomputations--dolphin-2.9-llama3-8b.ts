import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "cognitivecomputations/dolphin-2.9-llama3-8b",
  "archKey": "cognitivecomputations_dolphin_2_9_llama3_8b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Dolphin 2.9 Llama 3 8B",
  "paperOrFamily": "cognitivecomputations - Causal Dense LLM Decoder",
  "summary": "Dolphin 2.9 Llama 3 8B (cognitivecomputations/dolphin-2.9-llama3-8b) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 2,761 HF downloads).",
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
    "vocab": 128258,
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
    "focusLabel": "Dolphin 2.9 Llama 3 8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Dolphin 2.9 Llama 3 8B Live Walkthrough",
    "focusSummary": "Traces Dolphin 2.9 Llama 3 8B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
