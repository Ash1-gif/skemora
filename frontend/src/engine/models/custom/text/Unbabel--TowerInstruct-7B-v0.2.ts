import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Unbabel/TowerInstruct-7B-v0.2",
  "archKey": "unbabel_towerinstruct_7b_v0_2_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "TowerInstruct-7B-v0.2",
  "paperOrFamily": "Unbabel - Causal Dense LLM Decoder",
  "summary": "TowerInstruct-7B-v0.2 (Unbabel/TowerInstruct-7B-v0.2) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 1,297 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 11008,
    "vocab": 32007,
    "contextLength": 4096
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
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "TowerInstruct-7B-v0.2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "TowerInstruct-7B-v0.2 Live Walkthrough",
    "focusSummary": "Traces TowerInstruct-7B-v0.2 across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
