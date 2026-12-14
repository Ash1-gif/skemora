import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "kaiyuy/leandojo-lean4-tacgen-byt5-small",
  "archKey": "kaiyuy_leandojo_lean4_tacgen_byt5_small_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P5",
  "displayName": "LeanDojo ReProver",
  "paperOrFamily": "kaiyuy - Sequence-to-Sequence Encoder-Decoder",
  "summary": "LeanDojo ReProver (kaiyuy/leandojo-lean4-tacgen-byt5-small) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=1472; 412 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "12 layers with D=1472, 6 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1472,
    "layers": 12,
    "heads": 6,
    "vocab": 384
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "T5ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 6 heads",
        "detail": "D=1472 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LeanDojo ReProver Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LeanDojo ReProver Live Walkthrough",
    "focusSummary": "Traces LeanDojo ReProver across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1472).",
    "stageNarrations": {}
  }
})
