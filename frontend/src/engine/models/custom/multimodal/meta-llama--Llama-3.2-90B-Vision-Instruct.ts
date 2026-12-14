import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meta-llama/Llama-3.2-90B-Vision-Instruct",
  "archKey": "meta_llama_llama_3_2_90b_vision_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.cross_attention_vlm",
  "priority": "P5",
  "displayName": "Llama 3.2 90B Vision",
  "paperOrFamily": "meta-llama - Gated Cross-Attention VLM (Mllama / Flamingo)",
  "summary": "Llama 3.2 90B Vision (meta-llama/Llama-3.2-90B-Vision-Instruct) implements Gated Cross-Attention VLM (Mllama / Flamingo) via MllamaForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 231 HF downloads).",
  "mechanisms": [
    "MllamaForConditionalGeneration backbone (mllama)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Gated Cross-Attention VLM (Mllama / Flamingo)"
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
        "detail": "MllamaForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Gated Cross-Attention VLM",
        "detail": "MllamaForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Llama 3.2 90B Vision Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama 3.2 90B Vision Live Walkthrough",
    "focusSummary": "Traces Llama 3.2 90B Vision across Gated Cross-Attention VLM (Mllama / Flamingo) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
