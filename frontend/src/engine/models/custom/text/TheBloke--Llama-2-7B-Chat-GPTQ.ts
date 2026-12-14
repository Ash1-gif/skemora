import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "TheBloke/Llama-2-7B-Chat-GPTQ",
  "archKey": "thebloke_llama_2_7b_chat_gptq_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Llama-2-7B-Chat-GPTQ",
  "paperOrFamily": "TheBloke - Causal Dense LLM Decoder",
  "summary": "Llama-2-7B-Chat-GPTQ (TheBloke/Llama-2-7B-Chat-GPTQ) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 4,518 HF downloads).",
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
        "title": "32 layers / 32 heads",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Llama-2-7B-Chat-GPTQ Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-2-7B-Chat-GPTQ Live Walkthrough",
    "focusSummary": "Traces Llama-2-7B-Chat-GPTQ across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
