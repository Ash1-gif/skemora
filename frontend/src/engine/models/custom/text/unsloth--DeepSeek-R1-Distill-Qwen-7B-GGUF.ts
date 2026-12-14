import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "unsloth/DeepSeek-R1-Distill-Qwen-7B-GGUF",
  "archKey": "unsloth_deepseek_r1_distill_qwen_7b_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "DeepSeek-R1-Distill-Qwen-7B-GGUF",
  "paperOrFamily": "unsloth - Causal Dense LLM Decoder",
  "summary": "DeepSeek-R1-Distill-Qwen-7B-GGUF (unsloth/DeepSeek-R1-Distill-Qwen-7B-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 167,222 HF downloads).",
  "mechanisms": [
    "Causal Dense LLM Decoder backbone (causal_dense_llm)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Causal Dense LLM Decoder"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Causal Dense LLM Decoder"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-R1-Distill-Qwen-7B-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-R1-Distill-Qwen-7B-GGUF Live Walkthrough",
    "focusSummary": "Traces DeepSeek-R1-Distill-Qwen-7B-GGUF across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
