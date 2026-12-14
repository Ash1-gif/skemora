import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sarvamai/sarvam-1",
  "archKey": "sarvamai_sarvam_1_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Sarvam-1 (2B)",
  "paperOrFamily": "sarvamai - Causal Dense LLM Decoder",
  "summary": "Sarvam-1 (2B) (sarvamai/sarvam-1) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=2048; 5,569 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "28 layers with D=2048, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 28,
    "heads": 16,
    "kvHeads": 8,
    "intermediate": 11008,
    "vocab": 68096,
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
        "title": "28 layers / 16 heads (8 KV)",
        "detail": "D=2048 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Sarvam-1 (2B) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Sarvam-1 (2B) Live Walkthrough",
    "focusSummary": "Traces Sarvam-1 (2B) across Causal Dense LLM Decoder (28 layers, D=2048).",
    "stageNarrations": {}
  }
})
