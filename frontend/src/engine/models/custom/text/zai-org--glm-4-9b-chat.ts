import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/glm-4-9b-chat",
  "archKey": "zai_org_glm_4_9b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P3",
  "displayName": "GLM-4-9B-Chat",
  "paperOrFamily": "zai-org - Causal Parallel-Block LLM",
  "summary": "GLM-4-9B-Chat (zai-org/glm-4-9b-chat) implements Causal Parallel-Block LLM via ChatGLMModel (40 layers, D=4096; 34,602 HF downloads).",
  "mechanisms": [
    "ChatGLMModel backbone (chatglm)",
    "40 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 40,
    "heads": 32,
    "vocab": 151552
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
        "title": "40 layers / 32 heads",
        "detail": "D=4096 - ChatGLMModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GLM-4-9B-Chat Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GLM-4-9B-Chat Live Walkthrough",
    "focusSummary": "Traces GLM-4-9B-Chat across Causal Parallel-Block LLM (40 layers, D=4096).",
    "stageNarrations": {}
  }
})
