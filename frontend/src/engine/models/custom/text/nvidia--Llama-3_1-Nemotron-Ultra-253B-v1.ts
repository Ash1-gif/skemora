import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/Llama-3_1-Nemotron-Ultra-253B-v1",
  "archKey": "nvidia_llama_3_1_nemotron_ultra_253b_v1_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Llama-3_1-Nemotron-Ultra-253B-v1",
  "paperOrFamily": "nvidia - Causal Dense LLM Decoder",
  "summary": "Llama-3_1-Nemotron-Ultra-253B-v1 (nvidia/Llama-3_1-Nemotron-Ultra-253B-v1) implements Causal Dense LLM Decoder via DeciLMForCausalLM (162 layers, D=16384; 3,736 HF downloads).",
  "mechanisms": [
    "DeciLMForCausalLM backbone (nemotron-nas)",
    "162 layers with D=16384, 128 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 16384,
    "layers": 162,
    "heads": 128,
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
        "title": "162 layers / 128 heads",
        "detail": "D=16384 - DeciLMForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Llama-3_1-Nemotron-Ultra-253B-v1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-3_1-Nemotron-Ultra-253B-v1 Live Walkthrough",
    "focusSummary": "Traces Llama-3_1-Nemotron-Ultra-253B-v1 across Causal Dense LLM Decoder (162 layers, D=16384).",
    "stageNarrations": {}
  }
})
