import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Alibaba-NLP/gte-Qwen2-7B-instruct",
  "archKey": "alibaba_nlp_gte_qwen2_7b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "GTE Qwen2 7B Instruct",
  "paperOrFamily": "Alibaba-NLP - Causal Dense LLM Decoder",
  "summary": "GTE Qwen2 7B Instruct (Alibaba-NLP/gte-Qwen2-7B-instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 5,350 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 28,
    "heads": 28,
    "kvHeads": 4,
    "intermediate": 18944,
    "vocab": 151646,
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
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GTE Qwen2 7B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GTE Qwen2 7B Instruct Live Walkthrough",
    "focusSummary": "Traces GTE Qwen2 7B Instruct across Causal Dense LLM Decoder (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
