import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/siglip2-so400m-patch14-384",
  "archKey": "google_siglip2_so400m_patch14_384_arch",
  "family": "vision",
  "subfamilyId": "vision.siglip_naflex_pooler",
  "priority": "P2",
  "displayName": "SigLIP 2 SO400M",
  "paperOrFamily": "google - SigLIP NaFlex & Attention-Pool Vision Encoder",
  "summary": "SigLIP 2 SO400M (google/siglip2-so400m-patch14-384) implements SigLIP NaFlex & Attention-Pool Vision Encoder via SigLIP NaFlex & Attention-Pool (27 layers, D=1152; 586,018 HF downloads).",
  "mechanisms": [
    "SigLIP NaFlex & Attention-Pool backbone (siglip)",
    "27 layers with D=1152, 16 heads",
    "Subfamily family grammar: SigLIP NaFlex & Attention-Pool Vision Encoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1152,
    "layers": 27,
    "heads": 16,
    "intermediate": 4304,
    "vocab": 256000,
    "resolution": "384x384"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "384x384"
      }
    ],
    "rightCallouts": [
      {
        "title": "27 layers / 16 heads",
        "detail": "D=1152 - SigLIP NaFlex & Attention-Pool"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SigLIP 2 SO400M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SigLIP 2 SO400M Live Walkthrough",
    "focusSummary": "Traces SigLIP 2 SO400M across SigLIP NaFlex & Attention-Pool Vision Encoder (27 layers, D=1152).",
    "stageNarrations": {}
  }
})
