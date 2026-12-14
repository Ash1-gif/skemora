import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/shieldgemma-2-4b-it",
  "archKey": "google_shieldgemma_2_4b_it_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P4",
  "displayName": "ShieldGemma 2 4B",
  "paperOrFamily": "google - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "ShieldGemma 2 4B (google/shieldgemma-2-4b-it) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via ShieldGemma2ForImageClassification (3 architectural stages, multi-stage latent tensor pipeline; 8,380 HF downloads).",
  "mechanisms": [
    "ShieldGemma2ForImageClassification backbone (shieldgemma2)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "ShieldGemma2ForImageClassification"
      }
    ],
    "rightCallouts": [
      {
        "title": "Token-Concat MLP VLM",
        "detail": "ShieldGemma2ForImageClassifica"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ShieldGemma 2 4B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ShieldGemma 2 4B Live Walkthrough",
    "focusSummary": "Traces ShieldGemma 2 4B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
