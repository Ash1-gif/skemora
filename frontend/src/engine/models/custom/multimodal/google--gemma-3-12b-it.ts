import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/gemma-3-12b-it",
  "archKey": "google_gemma_3_12b_it_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P2",
  "displayName": "Gemma 3 12B",
  "paperOrFamily": "google - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "Gemma 3 12B (google/gemma-3-12b-it) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Gemma3ForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 312,546 HF downloads).",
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
    "focusLabel": "Gemma 3 12B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Gemma 3 12B Live Walkthrough",
    "focusSummary": "Traces Gemma 3 12B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
