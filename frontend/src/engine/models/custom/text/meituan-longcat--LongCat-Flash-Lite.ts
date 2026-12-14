import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meituan-longcat/LongCat-Flash-Lite",
  "archKey": "meituan_longcat_longcat_flash_lite_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P5",
  "displayName": "LongCat-Flash-Lite 68.5B-A3B",
  "paperOrFamily": "meituan-longcat - Sparse Mixture-of-Experts LLM",
  "summary": "LongCat-Flash-Lite 68.5B-A3B (meituan-longcat/LongCat-Flash-Lite) implements Sparse Mixture-of-Experts LLM via LongcatFlashNgramForCausalLM (14 layers, D=3072; 1,880 HF downloads).",
  "mechanisms": [
    "LongcatFlashNgramForCausalLM backbone (causal_moe)",
    "14 layers with D=3072, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/256 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 14,
    "heads": 32,
    "vocab": 131072,
    "contextLength": 327680,
    "experts": 256
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "327,680 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "14 layers / 32 heads",
        "detail": "D=3072 - LongcatFlashNgramForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LongCat-Flash-Lite 68.5B-A3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LongCat-Flash-Lite 68.5B-A3B Live Walkthrough",
    "focusSummary": "Traces LongCat-Flash-Lite 68.5B-A3B across Sparse Mixture-of-Experts LLM (14 layers, D=3072).",
    "stageNarrations": {}
  }
})
