import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolLM2-135M-Instruct",
  "archKey": "huggingfacetb_smollm2_135m_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "SmolLM2-135M-Instruct",
  "paperOrFamily": "HuggingFaceTB - Causal Dense LLM Decoder",
  "summary": "SmolLM2-135M-Instruct (HuggingFaceTB/SmolLM2-135M-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=576; 1,119,180 HF downloads).",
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
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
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
    "focusLabel": "SmolLM2-135M-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolLM2-135M-Instruct Live Walkthrough",
    "focusSummary": "Traces SmolLM2-135M-Instruct across Causal Dense LLM Decoder (30 layers, D=576).",
    "stageNarrations": {}
  }
})
