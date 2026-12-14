import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "unsloth/Meta-Llama-3.1-8B-bnb-4bit",
  "archKey": "unsloth_meta_llama_3_1_8b_bnb_4bit_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Meta-Llama-3.1-8B-bnb-4bit",
  "paperOrFamily": "unsloth - Causal Dense LLM Decoder",
  "summary": "Meta-Llama-3.1-8B-bnb-4bit (unsloth/Meta-Llama-3.1-8B-bnb-4bit) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 5,537 HF downloads).",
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
    "focusLabel": "Meta-Llama-3.1-8B-bnb-4bit Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Meta-Llama-3.1-8B-bnb-4bit Live Walkthrough",
    "focusSummary": "Traces Meta-Llama-3.1-8B-bnb-4bit across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
