import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "transfo-xl/transfo-xl-wt103",
  "archKey": "transfo_xl_transfo_xl_wt103_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Transformer-XL",
  "paperOrFamily": "transfo-xl - Causal Dense LLM Decoder",
  "summary": "Transformer-XL (transfo-xl/transfo-xl-wt103) implements Causal Dense LLM Decoder via TransfoXLLMHeadModel (18 layers, D=1024; 3,169 HF downloads).",
  "mechanisms": [
    "TransfoXLLMHeadModel backbone (transfo-xl)",
    "18 layers with D=1024, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 18,
    "heads": 16,
    "vocab": 267735
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "TransfoXLLMHeadModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "18 layers / 16 heads",
        "detail": "D=1024 - TransfoXLLMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Transformer-XL Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Transformer-XL Live Walkthrough",
    "focusSummary": "Traces Transformer-XL across Causal Dense LLM Decoder (18 layers, D=1024).",
    "stageNarrations": {}
  }
})
