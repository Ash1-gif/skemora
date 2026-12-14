import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/Falcon3-7B-Instruct",
  "archKey": "tiiuae_falcon3_7b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Falcon3-7B-Instruct",
  "paperOrFamily": "tiiuae - Causal Dense LLM Decoder",
  "summary": "Falcon3-7B-Instruct (tiiuae/Falcon3-7B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 16,866 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "28 layers with D=3072, 12 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 28,
    "heads": 12,
    "kvHeads": 4,
    "intermediate": 23040,
    "vocab": 131072,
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
        "title": "28 layers / 12 heads (4 KV)",
        "detail": "D=3072 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Falcon3-7B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Falcon3-7B-Instruct Live Walkthrough",
    "focusSummary": "Traces Falcon3-7B-Instruct across Causal Dense LLM Decoder (28 layers, D=3072).",
    "stageNarrations": {}
  }
})
