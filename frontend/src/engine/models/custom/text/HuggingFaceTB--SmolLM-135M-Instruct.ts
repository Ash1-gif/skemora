import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolLM-135M-Instruct",
  "archKey": "huggingfacetb_smollm_135m_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "SmolLM-135M",
  "paperOrFamily": "HuggingFaceTB - Causal Dense LLM Decoder",
  "summary": "SmolLM-135M (HuggingFaceTB/SmolLM-135M-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=576; 41,062 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "30 layers with D=576, 9 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 576,
    "layers": 30,
    "heads": 9,
    "kvHeads": 3,
    "intermediate": 1536,
    "vocab": 49152,
    "contextLength": 2048
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,048 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "30 layers / 9 heads (3 KV)",
        "detail": "D=576 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolLM-135M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolLM-135M Live Walkthrough",
    "focusSummary": "Traces SmolLM-135M across Causal Dense LLM Decoder (30 layers, D=576).",
    "stageNarrations": {}
  }
})
