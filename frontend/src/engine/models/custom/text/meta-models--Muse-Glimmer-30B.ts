import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meta-models/Muse-Glimmer-30B",
  "archKey": "meta_models_muse_glimmer_30b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "Muse Glimmer 30B",
  "paperOrFamily": "meta-models - Sparse Mixture-of-Experts LLM",
  "summary": "Muse Glimmer 30B (meta-models/Muse-Glimmer-30B) implements Sparse Mixture-of-Experts LLM via MuseGlimmerForConditionalGeneration (52 layers, D=6656; 159,633 HF downloads).",
  "mechanisms": [
    "MuseGlimmerForConditionalGeneration backbone (muse_glimmer)",
    "52 layers with D=6656, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 6656,
    "layers": 52,
    "heads": 32,
    "kvHeads": 2,
    "intermediate": 19968,
    "vocab": 202048,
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
        "title": "52 layers / 32 heads (2 KV)",
        "detail": "D=6656 - MuseGlimmerForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Muse Glimmer 30B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Muse Glimmer 30B Live Walkthrough",
    "focusSummary": "Traces Muse Glimmer 30B across Sparse Mixture-of-Experts LLM (52 layers, D=6656).",
    "stageNarrations": {}
  }
})
