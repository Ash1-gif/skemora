import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/paligemma2-10b-pt-448",
  "archKey": "google_paligemma2_10b_pt_448_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P5",
  "displayName": "PaliGemma 2 10B",
  "paperOrFamily": "google - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "PaliGemma 2 10B (google/paligemma2-10b-pt-448) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via PaliGemmaForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 793 HF downloads).",
  "mechanisms": [
    "PaliGemmaForConditionalGeneration backbone (paligemma)",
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
        "detail": "PaliGemmaForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Token-Concat MLP VLM",
        "detail": "PaliGemmaForConditionalGenerat"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "PaliGemma 2 10B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "PaliGemma 2 10B Live Walkthrough",
    "focusSummary": "Traces PaliGemma 2 10B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
