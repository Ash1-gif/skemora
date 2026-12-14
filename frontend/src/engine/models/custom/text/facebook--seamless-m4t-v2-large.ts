import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/seamless-m4t-v2-large",
  "archKey": "facebook_seamless_m4t_v2_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "SeamlessM4T v2 Large",
  "paperOrFamily": "facebook - Sequence-to-Sequence Encoder-Decoder",
  "summary": "SeamlessM4T v2 Large (facebook/seamless-m4t-v2-large) implements Sequence-to-Sequence Encoder-Decoder via SeamlessM4Tv2Model (24 layers, D=1024; 440,613 HF downloads).",
  "mechanisms": [
    "SeamlessM4Tv2Model backbone (seamless_m4t_v2)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 8192,
    "vocab": 256102,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - SeamlessM4Tv2Model"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SeamlessM4T v2 Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SeamlessM4T v2 Large Live Walkthrough",
    "focusSummary": "Traces SeamlessM4T v2 Large across Sequence-to-Sequence Encoder-Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
