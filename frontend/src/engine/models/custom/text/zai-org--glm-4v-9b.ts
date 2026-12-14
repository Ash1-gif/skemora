import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/glm-4v-9b",
  "archKey": "zai_org_glm_4v_9b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P4",
  "displayName": "GLM-4V 9B",
  "paperOrFamily": "zai-org - Causal Parallel-Block LLM",
  "summary": "GLM-4V 9B (zai-org/glm-4v-9b) implements Causal Parallel-Block LLM via ChatGLMModel (63 layers, D=4096; 11,664 HF downloads).",
  "mechanisms": [
    "ChatGLMModel backbone (chatglm)",
    "63 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 63,
    "heads": 32,
    "intermediate": 15360,
    "vocab": 151552,
    "resolution": "1120x1120"
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1120x1120"
      }
    ],
    "rightCallouts": [
      {
        "title": "63 layers / 32 heads",
        "detail": "D=4096 - ChatGLMModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GLM-4V 9B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GLM-4V 9B Live Walkthrough",
    "focusSummary": "Traces GLM-4V 9B across Causal Parallel-Block LLM (63 layers, D=4096).",
    "stageNarrations": {}
  }
})
