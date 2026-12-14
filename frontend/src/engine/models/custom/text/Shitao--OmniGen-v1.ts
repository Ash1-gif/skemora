import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Shitao/OmniGen-v1",
  "archKey": "shitao_omnigen_v1_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "OmniGen",
  "paperOrFamily": "Shitao - Causal Dense LLM Decoder",
  "summary": "OmniGen (Shitao/OmniGen-v1) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 8,728 HF downloads).",
  "mechanisms": [
    "Phi3ForCausalLM backbone (phi3)",
    "32 layers with D=3072, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 8192,
    "vocab": 32064,
    "contextLength": 131072
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=3072 - Phi3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OmniGen Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OmniGen Live Walkthrough",
    "focusSummary": "Traces OmniGen across Causal Dense LLM Decoder (32 layers, D=3072).",
    "stageNarrations": {}
  }
})
