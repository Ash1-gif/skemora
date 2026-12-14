import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "m-a-p/YuE-s1-7B-anneal-en-cot",
  "archKey": "m_a_p_yue_s1_7b_anneal_en_cot_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "YuE 7B",
  "paperOrFamily": "m-a-p - Causal Dense LLM Decoder",
  "summary": "YuE 7B (m-a-p/YuE-s1-7B-anneal-en-cot) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 2,555 HF downloads).",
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
    "kvHeads": 4,
    "intermediate": 11008,
    "vocab": 83968,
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
        "title": "32 layers / 32 heads (4 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "YuE 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "YuE 7B Live Walkthrough",
    "focusSummary": "Traces YuE 7B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
