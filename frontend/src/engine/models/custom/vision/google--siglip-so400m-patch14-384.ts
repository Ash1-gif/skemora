import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/siglip-so400m-patch14-384",
  "archKey": "google_siglip_so400m_patch14_384_arch",
  "family": "vision",
  "subfamilyId": "vision.siglip_naflex_pooler",
  "priority": "P1",
  "displayName": "SigLIP SO400M",
  "paperOrFamily": "google - SigLIP NaFlex & Attention-Pool Vision Encoder",
  "summary": "SigLIP SO400M (google/siglip-so400m-patch14-384) implements SigLIP NaFlex & Attention-Pool Vision Encoder via SiglipModel (27 layers, D=1152; 1,010,069 HF downloads).",
  "mechanisms": [
    "SiglipModel backbone (siglip)",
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
        "detail": "D=1152 - SiglipModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SigLIP SO400M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SigLIP SO400M Live Walkthrough",
    "focusSummary": "Traces SigLIP SO400M across SigLIP NaFlex & Attention-Pool Vision Encoder (27 layers, D=1152).",
    "stageNarrations": {}
  }
})
