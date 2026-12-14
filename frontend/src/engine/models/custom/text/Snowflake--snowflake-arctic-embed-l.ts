import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Snowflake/snowflake-arctic-embed-l",
  "archKey": "snowflake_snowflake_arctic_embed_l_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "Snowflake Arctic Embed L",
  "paperOrFamily": "Snowflake - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "Snowflake Arctic Embed L (Snowflake/snowflake-arctic-embed-l) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 179,080 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 30522,
    "contextLength": 512
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "512 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Snowflake Arctic Embed L Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Snowflake Arctic Embed L Live Walkthrough",
    "focusSummary": "Traces Snowflake Arctic Embed L across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
