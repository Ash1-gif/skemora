import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meituan-longcat/LongCat-2.5",
  "archKey": "meituan_longcat_longcat_2_5_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "LongCat-2.5 1.6T-A48B",
  "paperOrFamily": "meituan-longcat - Sparse Mixture-of-Experts LLM",
  "summary": "LongCat-2.5 1.6T-A48B (meituan-longcat/LongCat-2.5) implements Sparse Mixture-of-Experts LLM via LongcatCausalLM (38 layers, D=8192; 5,177 HF downloads).",
  "mechanisms": [
    "LongcatCausalLM backbone (pro_v)",
    "38 layers with D=8192, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/768 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 38,
    "heads": 64,
    "vocab": 163840,
    "contextLength": 524288,
    "experts": 768
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "524,288 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "38 layers / 64 heads",
        "detail": "D=8192 - LongcatCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LongCat-2.5 1.6T-A48B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LongCat-2.5 1.6T-A48B Live Walkthrough",
    "focusSummary": "Traces LongCat-2.5 1.6T-A48B across Sparse Mixture-of-Experts LLM (38 layers, D=8192).",
    "stageNarrations": {}
  }
})
