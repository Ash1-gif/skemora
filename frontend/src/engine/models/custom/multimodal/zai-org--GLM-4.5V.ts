import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/GLM-4.5V",
  "archKey": "zai_org_glm_4_5v_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "GLM-4.5V",
  "paperOrFamily": "zai-org - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "GLM-4.5V (zai-org/GLM-4.5V) implements Spatial-Merger / Pixel-Unshuffle VLM via Glm4vMoeForConditionalGeneration (46 layers, D=4096; 18,170 HF downloads).",
  "mechanisms": [
    "Glm4vMoeForConditionalGeneration backbone (glm4v_moe)",
    "46 layers with D=4096, 96 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 46,
    "heads": 96,
    "kvHeads": 8,
    "intermediate": 10944,
    "vocab": 151552,
    "contextLength": 65536,
    "experts": 128,
    "activeExperts": 8,
    "resolution": "336x336"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "336x336"
      }
    ],
    "rightCallouts": [
      {
        "title": "46 layers / 96 heads (8 KV)",
        "detail": "D=4096 - Glm4vMoeForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GLM-4.5V Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GLM-4.5V Live Walkthrough",
    "focusSummary": "Traces GLM-4.5V across Spatial-Merger / Pixel-Unshuffle VLM (46 layers, D=4096).",
    "stageNarrations": {}
  }
})
