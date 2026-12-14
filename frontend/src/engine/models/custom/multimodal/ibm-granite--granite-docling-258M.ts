import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-granite/granite-docling-258M",
  "archKey": "ibm_granite_granite_docling_258m_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "Granite-Docling",
  "paperOrFamily": "ibm-granite - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Granite-Docling (ibm-granite/granite-docling-258M) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (30 layers, D=576; 480,450 HF downloads).",
  "mechanisms": [
    "Idefics3ForConditionalGeneration backbone (idefics3)",
    "30 layers with D=576, 9 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 576,
    "layers": 30,
    "heads": 9,
    "kvHeads": 3,
    "intermediate": 1536,
    "vocab": 100352,
    "contextLength": 8192,
    "resolution": "512x512"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "512x512"
      }
    ],
    "rightCallouts": [
      {
        "title": "30 layers / 9 heads (3 KV)",
        "detail": "D=576 - Idefics3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Granite-Docling Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Granite-Docling Live Walkthrough",
    "focusSummary": "Traces Granite-Docling across Spatial-Merger / Pixel-Unshuffle VLM (30 layers, D=576).",
    "stageNarrations": {}
  }
})
