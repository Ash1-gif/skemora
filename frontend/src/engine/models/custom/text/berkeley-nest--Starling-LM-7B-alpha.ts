import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "berkeley-nest/Starling-LM-7B-alpha",
  "archKey": "berkeley_nest_starling_lm_7b_alpha_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Starling-LM-7B",
  "paperOrFamily": "berkeley-nest - Causal Dense LLM Decoder",
  "summary": "Starling-LM-7B (berkeley-nest/Starling-LM-7B-alpha) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 1,721 HF downloads).",
  "mechanisms": [
    "MistralForCausalLM backbone (mistral)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 32002,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Starling-LM-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Starling-LM-7B Live Walkthrough",
    "focusSummary": "Traces Starling-LM-7B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
