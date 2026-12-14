import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sarvamai/sarvam-30b",
  "archKey": "sarvamai_sarvam_30b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Sarvam 30B",
  "paperOrFamily": "sarvamai - Sparse Mixture-of-Experts LLM",
  "summary": "Sarvam 30B (sarvamai/sarvam-30b) implements Sparse Mixture-of-Experts LLM via SarvamMoEForCausalLM (19 layers, D=4096; 4,576 HF downloads).",
  "mechanisms": [
    "SarvamMoEForCausalLM backbone (sarvam_moe)",
    "19 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (6/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 19,
    "heads": 64,
    "kvHeads": 4,
    "intermediate": 8192,
    "vocab": 262144,
    "contextLength": 131072,
    "experts": 128,
    "activeExperts": 6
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
        "title": "19 layers / 64 heads (4 KV)",
        "detail": "D=4096 - SarvamMoEForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Sarvam 30B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Sarvam 30B Live Walkthrough",
    "focusSummary": "Traces Sarvam 30B across Sparse Mixture-of-Experts LLM (19 layers, D=4096).",
    "stageNarrations": {}
  }
})
