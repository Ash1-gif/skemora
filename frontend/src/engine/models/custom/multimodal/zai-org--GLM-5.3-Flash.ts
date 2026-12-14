import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/GLM-5.3-Flash",
  "archKey": "zai_org_glm_5_3_flash_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P1",
  "displayName": "P0 (Flagship)",
  "paperOrFamily": "zai-org - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "P0 (Flagship) (zai-org/GLM-5.3-Flash) implements Spatial-Merger / Pixel-Unshuffle VLM via Glm5NextForConditionalGeneration (45 layers, D=4096; 4,476,364 HF downloads).",
  "mechanisms": [
    "Glm5NextForConditionalGeneration backbone (glm5_next)",
    "45 layers with D=4096, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (8/288 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 45,
    "heads": 64,
    "kvHeads": 64,
    "intermediate": 12288,
    "vocab": 154880,
    "contextLength": 1048576,
    "experts": 288,
    "activeExperts": 8,
    "resolution": "448x448"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "448x448"
      }
    ],
    "rightCallouts": [
      {
        "title": "45 layers / 64 heads (64 KV)",
        "detail": "D=4096 - Glm5NextForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "P0 (Flagship) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "P0 (Flagship) Live Walkthrough",
    "focusSummary": "Traces P0 (Flagship) across Spatial-Merger / Pixel-Unshuffle VLM (45 layers, D=4096).",
    "stageNarrations": {}
  }
})
