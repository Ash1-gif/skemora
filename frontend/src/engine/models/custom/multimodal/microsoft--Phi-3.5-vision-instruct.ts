import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Phi-3.5-vision-instruct",
  "archKey": "microsoft_phi_3_5_vision_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "Phi-3.5-Vision",
  "paperOrFamily": "microsoft - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Phi-3.5-Vision (microsoft/Phi-3.5-vision-instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Phi3VForCausalLM (32 layers, D=3072; 277,256 HF downloads).",
  "mechanisms": [
    "Phi3VForCausalLM backbone (phi3_v)",
    "32 layers with D=3072, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 8192,
    "vocab": 32064,
    "contextLength": 131072
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=3072 - Phi3VForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-3.5-Vision Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-3.5-Vision Live Walkthrough",
    "focusSummary": "Traces Phi-3.5-Vision across Spatial-Merger / Pixel-Unshuffle VLM (32 layers, D=3072).",
    "stageNarrations": {}
  }
})
