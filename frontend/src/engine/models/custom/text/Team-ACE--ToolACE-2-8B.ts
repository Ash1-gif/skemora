import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Team-ACE/ToolACE-2-8B",
  "archKey": "team_ace_toolace_2_8b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "ToolACE-2-8B",
  "paperOrFamily": "Team-ACE - Causal Dense LLM Decoder",
  "summary": "ToolACE-2-8B (Team-ACE/ToolACE-2-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 371 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 128256,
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
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ToolACE-2-8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ToolACE-2-8B Live Walkthrough",
    "focusSummary": "Traces ToolACE-2-8B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
