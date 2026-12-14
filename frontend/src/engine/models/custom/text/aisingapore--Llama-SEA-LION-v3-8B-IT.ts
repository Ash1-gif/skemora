import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "aisingapore/Llama-SEA-LION-v3-8B-IT",
  "archKey": "aisingapore_llama_sea_lion_v3_8b_it_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Llama-SEA-LION-v3-8B-IT",
  "paperOrFamily": "aisingapore - Causal Dense LLM Decoder",
  "summary": "Llama-SEA-LION-v3-8B-IT (aisingapore/Llama-SEA-LION-v3-8B-IT) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 1,152 HF downloads).",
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
    "focusLabel": "Llama-SEA-LION-v3-8B-IT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-SEA-LION-v3-8B-IT Live Walkthrough",
    "focusSummary": "Traces Llama-SEA-LION-v3-8B-IT across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
