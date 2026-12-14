import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/OLMoE-1B-7B-0924-Instruct",
  "archKey": "allenai_olmoe_1b_7b_0924_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "OLMoE 1B-7B",
  "paperOrFamily": "allenai - Sparse Mixture-of-Experts LLM",
  "summary": "OLMoE 1B-7B (allenai/OLMoE-1B-7B-0924-Instruct) implements Sparse Mixture-of-Experts LLM via OlmoeForCausalLM (16 layers, D=2048; 10,572 HF downloads).",
  "mechanisms": [
    "OlmoeForCausalLM backbone (olmoe)",
    "16 layers with D=2048, 16 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/64 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 16,
    "heads": 16,
    "kvHeads": 16,
    "intermediate": 1024,
    "vocab": 50304,
    "contextLength": 4096,
    "experts": 64,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "16 layers / 16 heads (16 KV)",
        "detail": "D=2048 - OlmoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OLMoE 1B-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OLMoE 1B-7B Live Walkthrough",
    "focusSummary": "Traces OLMoE 1B-7B across Sparse Mixture-of-Experts LLM (16 layers, D=2048).",
    "stageNarrations": {}
  }
})
