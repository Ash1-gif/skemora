import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-granite/granite-8b-code-instruct",
  "archKey": "ibm_granite_granite_8b_code_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Granite 8B Code Instruct",
  "paperOrFamily": "ibm-granite - Causal Dense LLM Decoder",
  "summary": "Granite 8B Code Instruct (ibm-granite/granite-8b-code-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (36 layers, D=4096; 1,289 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "36 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 49152,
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
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Granite 8B Code Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Granite 8B Code Instruct Live Walkthrough",
    "focusSummary": "Traces Granite 8B Code Instruct across Causal Dense LLM Decoder (36 layers, D=4096).",
    "stageNarrations": {}
  }
})
