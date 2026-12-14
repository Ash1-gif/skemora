import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ai-sage/GigaChat4-708B-A41B",
  "archKey": "ai_sage_gigachat4_708b_a41b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "GigaChat 4 708B-A41B",
  "paperOrFamily": "ai-sage - Sparse Mixture-of-Experts LLM",
  "summary": "GigaChat 4 708B-A41B (ai-sage/GigaChat4-708B-A41B) implements Sparse Mixture-of-Experts LLM via GigaChat4ForCausalLM (64 layers, D=7168; 3,475 HF downloads).",
  "mechanisms": [
    "GigaChat4ForCausalLM backbone (gigachat4)",
    "64 layers with D=7168, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 64,
    "heads": 64,
    "kvHeads": 64,
    "intermediate": 18432,
    "vocab": 128256,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 8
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
        "title": "64 layers / 64 heads (64 KV)",
        "detail": "D=7168 - GigaChat4ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GigaChat 4 708B-A41B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GigaChat 4 708B-A41B Live Walkthrough",
    "focusSummary": "Traces GigaChat 4 708B-A41B across Sparse Mixture-of-Experts LLM (64 layers, D=7168).",
    "stageNarrations": {}
  }
})
