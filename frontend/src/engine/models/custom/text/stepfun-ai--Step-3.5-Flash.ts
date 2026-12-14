import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "stepfun-ai/Step-3.5-Flash",
  "archKey": "stepfun_ai_step_3_5_flash_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "Step 3.5 Flash 196B",
  "paperOrFamily": "stepfun-ai - Sparse Mixture-of-Experts LLM",
  "summary": "Step 3.5 Flash 196B (stepfun-ai/Step-3.5-Flash) implements Sparse Mixture-of-Experts LLM via Step3p5ForCausalLM (45 layers, D=4096; 177,816 HF downloads).",
  "mechanisms": [
    "Step3p5ForCausalLM backbone (step3p5)",
    "45 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/288 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 45,
    "heads": 64,
    "intermediate": 11264,
    "vocab": 128896,
    "contextLength": 262144,
    "experts": 288,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "45 layers / 64 heads",
        "detail": "D=4096 - Step3p5ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Step 3.5 Flash 196B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Step 3.5 Flash 196B Live Walkthrough",
    "focusSummary": "Traces Step 3.5 Flash 196B across Sparse Mixture-of-Experts LLM (45 layers, D=4096).",
    "stageNarrations": {}
  }
})
