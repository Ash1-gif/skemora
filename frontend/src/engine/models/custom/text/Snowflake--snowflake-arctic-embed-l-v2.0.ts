import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Snowflake/snowflake-arctic-embed-l-v2.0",
  "archKey": "snowflake_snowflake_arctic_embed_l_v2_0_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "Snowflake Arctic Embed L v2.0",
  "paperOrFamily": "Snowflake - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "Snowflake Arctic Embed L v2.0 (Snowflake/snowflake-arctic-embed-l-v2.0) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaModel (24 layers, D=1024; 7,241,111 HF downloads).",
  "mechanisms": [
    "XLMRobertaModel backbone (xlm-roberta)",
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
    "vocab": 250002,
    "contextLength": 8194
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,194 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - XLMRobertaModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Snowflake Arctic Embed L v2.0 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Snowflake Arctic Embed L v2.0 Live Walkthrough",
    "focusSummary": "Traces Snowflake Arctic Embed L v2.0 across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
