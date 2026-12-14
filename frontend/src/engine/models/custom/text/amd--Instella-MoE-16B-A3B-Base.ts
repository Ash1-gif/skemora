import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "amd/Instella-MoE-16B-A3B-Base",
  "archKey": "amd_instella_moe_16b_a3b_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P5",
  "displayName": "Instella-MoE 16B-A3B",
  "paperOrFamily": "amd - Sparse Mixture-of-Experts LLM",
  "summary": "Instella-MoE 16B-A3B (amd/Instella-MoE-16B-A3B-Base) implements Sparse Mixture-of-Experts LLM via InstellaMoEForCausalLM (27 layers, D=2048; 346 HF downloads).",
  "mechanisms": [
    "InstellaMoEForCausalLM backbone (deepseek_v3)",
    "27 layers with D=2048, 16 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (6/64 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 27,
    "heads": 16,
    "kvHeads": 16,
    "intermediate": 10944,
    "vocab": 128896,
    "contextLength": 65536,
    "experts": 64,
    "activeExperts": 6
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "65,536 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "27 layers / 16 heads (16 KV)",
        "detail": "D=2048 - InstellaMoEForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Instella-MoE 16B-A3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Instella-MoE 16B-A3B Live Walkthrough",
    "focusSummary": "Traces Instella-MoE 16B-A3B across Sparse Mixture-of-Experts LLM (27 layers, D=2048).",
    "stageNarrations": {}
  }
})
