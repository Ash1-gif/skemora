import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Salesforce/Llama-xLAM-2-8b-fc-r",
  "archKey": "salesforce_llama_xlam_2_8b_fc_r_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Llama-xLAM-2-8b-fc-r",
  "paperOrFamily": "Salesforce - Causal Dense LLM Decoder",
  "summary": "Llama-xLAM-2-8b-fc-r (Salesforce/Llama-xLAM-2-8b-fc-r) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 172,736 HF downloads).",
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
    "focusLabel": "Llama-xLAM-2-8b-fc-r Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-xLAM-2-8b-fc-r Live Walkthrough",
    "focusSummary": "Traces Llama-xLAM-2-8b-fc-r across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
