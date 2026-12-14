import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "NaiveAI/Naive-N0.5-Flash",
  "archKey": "naiveai_naive_n0_5_flash_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Naive-N0.5-Flash 309B",
  "paperOrFamily": "NaiveAI - Causal Dense LLM Decoder",
  "summary": "Naive-N0.5-Flash 309B (NaiveAI/Naive-N0.5-Flash) implements Causal Dense LLM Decoder via NaiveN05FlashForCausalLM (48 layers, D=4096; 26,436 HF downloads).",
  "mechanisms": [
    "NaiveN05FlashForCausalLM backbone (naive_n05_flash)",
    "48 layers with D=4096, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 48,
    "heads": 64,
    "kvHeads": 4,
    "intermediate": 16384,
    "vocab": 152576,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,048,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 64 heads (4 KV)",
        "detail": "D=4096 - NaiveN05FlashForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Naive-N0.5-Flash 309B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Naive-N0.5-Flash 309B Live Walkthrough",
    "focusSummary": "Traces Naive-N0.5-Flash 309B across Causal Dense LLM Decoder (48 layers, D=4096).",
    "stageNarrations": {}
  }
})
