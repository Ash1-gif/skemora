import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Snowflake/snowflake-arctic-embed-m",
  "archKey": "snowflake_snowflake_arctic_embed_m_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "snowflake-arctic-embed-m",
  "paperOrFamily": "Snowflake - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "snowflake-arctic-embed-m (Snowflake/snowflake-arctic-embed-m) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 376,524 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "snowflake-arctic-embed-m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "snowflake-arctic-embed-m Live Walkthrough",
    "focusSummary": "Traces snowflake-arctic-embed-m across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
