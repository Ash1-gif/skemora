import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lmsys/vicuna-7b-v1.5",
  "archKey": "lmsys_vicuna_7b_v1_5_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "vicuna-7b-v1.5",
  "paperOrFamily": "lmsys - Causal Dense LLM Decoder",
  "summary": "vicuna-7b-v1.5 (lmsys/vicuna-7b-v1.5) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 53,264 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 11008,
    "vocab": 32000,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "vicuna-7b-v1.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "vicuna-7b-v1.5 Live Walkthrough",
    "focusSummary": "Traces vicuna-7b-v1.5 across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
