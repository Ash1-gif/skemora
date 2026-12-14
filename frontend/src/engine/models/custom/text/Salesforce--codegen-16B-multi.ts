import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Salesforce/codegen-16B-multi",
  "archKey": "salesforce_codegen_16b_multi_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P5",
  "displayName": "CodeGen 16B Multi",
  "paperOrFamily": "Salesforce - Causal Parallel-Block LLM",
  "summary": "CodeGen 16B Multi (Salesforce/codegen-16B-multi) implements Causal Parallel-Block LLM via CodeGenForCausalLM (34 layers, D=6144; 582 HF downloads).",
  "mechanisms": [
    "CodeGenForCausalLM backbone (codegen)",
    "34 layers with D=6144, 24 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 34,
    "heads": 24,
    "vocab": 51200,
    "contextLength": 2048
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,048 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "34 layers / 24 heads",
        "detail": "D=6144 - CodeGenForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "CodeGen 16B Multi Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "CodeGen 16B Multi Live Walkthrough",
    "focusSummary": "Traces CodeGen 16B Multi across Causal Parallel-Block LLM (34 layers, D=6144).",
    "stageNarrations": {}
  }
})
