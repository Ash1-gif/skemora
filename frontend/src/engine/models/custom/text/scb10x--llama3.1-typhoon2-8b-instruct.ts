import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "scb10x/llama3.1-typhoon2-8b-instruct",
  "archKey": "scb10x_llama3_1_typhoon2_8b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "llama3.1-typhoon2-8b-instruct",
  "paperOrFamily": "scb10x - Causal Dense LLM Decoder",
  "summary": "llama3.1-typhoon2-8b-instruct (scb10x/llama3.1-typhoon2-8b-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 1,279 HF downloads).",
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
    "vocab": 128256,
    "contextLength": 131072
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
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
    "focusLabel": "llama3.1-typhoon2-8b-instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "llama3.1-typhoon2-8b-instruct Live Walkthrough",
    "focusSummary": "Traces llama3.1-typhoon2-8b-instruct across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
