import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "InfiX-ai/InfiX-V1-base",
  "archKey": "infix_ai_infix_v1_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "InfiX-V1 209B-A14B",
  "paperOrFamily": "InfiX-ai - Causal Dense LLM Decoder",
  "summary": "InfiX-V1 209B-A14B (InfiX-ai/InfiX-V1-base) implements Causal Dense LLM Decoder via InfixV1ForCausalLM (42 layers, D=4096; 6,130 HF downloads).",
  "mechanisms": [
    "InfixV1ForCausalLM backbone (infix_v1)",
    "42 layers with D=4096, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder",
    "Mixture-of-Experts routing (13/288 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 42,
    "heads": 64,
    "kvHeads": 4,
    "intermediate": 15488,
    "vocab": 129280,
    "contextLength": 262144,
    "experts": 288,
    "activeExperts": 13
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "42 layers / 64 heads (4 KV)",
        "detail": "D=4096 - InfixV1ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "InfiX-V1 209B-A14B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "InfiX-V1 209B-A14B Live Walkthrough",
    "focusSummary": "Traces InfiX-V1 209B-A14B across Causal Dense LLM Decoder (42 layers, D=4096).",
    "stageNarrations": {}
  }
})
