import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Salesforce/codegen25-7b-multi",
  "archKey": "salesforce_codegen25_7b_multi_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "CodeGen 2.5 7B",
  "paperOrFamily": "Salesforce - Causal Dense LLM Decoder",
  "summary": "CodeGen 2.5 7B (Salesforce/codegen25-7b-multi) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 828 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 11008,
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
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "CodeGen 2.5 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "CodeGen 2.5 7B Live Walkthrough",
    "focusSummary": "Traces CodeGen 2.5 7B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
