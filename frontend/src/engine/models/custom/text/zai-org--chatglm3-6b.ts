import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/chatglm3-6b",
  "archKey": "zai_org_chatglm3_6b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P3",
  "displayName": "ChatGLM3-6B",
  "paperOrFamily": "zai-org - Causal Parallel-Block LLM",
  "summary": "ChatGLM3-6B (zai-org/chatglm3-6b) implements Causal Parallel-Block LLM via ChatGLMModel (28 layers, D=4096; 38,183 HF downloads).",
  "mechanisms": [
    "ChatGLMModel backbone (chatglm)",
    "28 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 28,
    "heads": 32,
    "vocab": 65024
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "ChatGLMModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 32 heads",
        "detail": "D=4096 - ChatGLMModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ChatGLM3-6B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ChatGLM3-6B Live Walkthrough",
    "focusSummary": "Traces ChatGLM3-6B across Causal Parallel-Block LLM (28 layers, D=4096).",
    "stageNarrations": {}
  }
})
