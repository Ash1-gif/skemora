import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/medgemma-4b-it",
  "archKey": "google_medgemma_4b_it_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P2",
  "displayName": "MedGemma 4B",
  "paperOrFamily": "google - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "MedGemma 4B (google/medgemma-4b-it) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Gemma3ForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 341,576 HF downloads).",
  "mechanisms": [
    "Gemma3ForConditionalGeneration backbone (gemma3)",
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
        "detail": "Gemma3ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Token-Concat MLP VLM",
        "detail": "Gemma3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MedGemma 4B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MedGemma 4B Live Walkthrough",
    "focusSummary": "Traces MedGemma 4B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
