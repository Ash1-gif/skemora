import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/paligemma2-3b-pt-224",
  "archKey": "google_paligemma2_3b_pt_224_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P4",
  "displayName": "PaliGemma 2 3B 224",
  "paperOrFamily": "google - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "PaliGemma 2 3B 224 (google/paligemma2-3b-pt-224) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via PaliGemmaForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 4,195 HF downloads).",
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
    "focusLabel": "PaliGemma 2 3B 224 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "PaliGemma 2 3B 224 Live Walkthrough",
    "focusSummary": "Traces PaliGemma 2 3B 224 across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
