import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "moonshotai/Kimi-Linear-48B-A3B-Base",
  "archKey": "moonshotai_kimi_linear_48b_a3b_base_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_linear_attention",
  "priority": "P4",
  "displayName": "Kimi Linear 48B-A3B",
  "paperOrFamily": "moonshotai - Hybrid Linear Attention + Causal GQA",
  "summary": "Kimi Linear 48B-A3B (moonshotai/Kimi-Linear-48B-A3B-Base) implements Hybrid Linear Attention + Causal GQA via KimiLinearForCausalLM (27 layers, D=2304; 5,349 HF downloads).",
  "mechanisms": [
    "KimiLinearForCausalLM backbone (kimi_linear)",
    "27 layers with D=2304, 32 heads",
    "Subfamily family grammar: Hybrid Linear Attention + Causal GQA",
    "Mixture-of-Experts routing (2/256 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed",
    "attn.gated_deltanet"
  ],
  "defaultDims": {
    "hidden": 2304,
    "layers": 27,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 9216,
    "vocab": 163840,
    "contextLength": 1048576,
    "experts": 256
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,048,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "27 layers / 32 heads (32 KV)",
        "detail": "D=2304 - KimiLinearForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Kimi Linear 48B-A3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Kimi Linear 48B-A3B Live Walkthrough",
    "focusSummary": "Traces Kimi Linear 48B-A3B across Hybrid Linear Attention + Causal GQA (27 layers, D=2304).",
    "stageNarrations": {}
  }
})
