import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "agentica-org/DeepCoder-14B-Preview",
  "archKey": "agentica_org_deepcoder_14b_preview_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "DeepCoder-14B-Preview",
  "paperOrFamily": "agentica-org - Causal Dense LLM Decoder",
  "summary": "DeepCoder-14B-Preview (agentica-org/DeepCoder-14B-Preview) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (48 layers, D=5120; 1,137 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "48 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 48,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 13824,
    "vocab": 152064,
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
        "title": "48 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepCoder-14B-Preview Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepCoder-14B-Preview Live Walkthrough",
    "focusSummary": "Traces DeepCoder-14B-Preview across Causal Dense LLM Decoder (48 layers, D=5120).",
    "stageNarrations": {}
  }
})
