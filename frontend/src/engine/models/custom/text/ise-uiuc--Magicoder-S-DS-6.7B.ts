import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ise-uiuc/Magicoder-S-DS-6.7B",
  "archKey": "ise_uiuc_magicoder_s_ds_6_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Magicoder S-DS-6.7B",
  "paperOrFamily": "ise-uiuc - Causal Dense LLM Decoder",
  "summary": "Magicoder S-DS-6.7B (ise-uiuc/Magicoder-S-DS-6.7B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 1,088 HF downloads).",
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
    "vocab": 32256,
    "contextLength": 16384
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "16,384 tokens"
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
    "focusLabel": "Magicoder S-DS-6.7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Magicoder S-DS-6.7B Live Walkthrough",
    "focusSummary": "Traces Magicoder S-DS-6.7B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
