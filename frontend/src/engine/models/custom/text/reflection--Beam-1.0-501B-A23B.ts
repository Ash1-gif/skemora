import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "reflection/Beam-1.0-501B-A23B",
  "archKey": "reflection_beam_1_0_501b_a23b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Reflection Beam 501B",
  "paperOrFamily": "reflection - Sparse Mixture-of-Experts LLM",
  "summary": "Reflection Beam 501B (reflection/Beam-1.0-501B-A23B) implements Sparse Mixture-of-Experts LLM via BeamForCausalLM (52 layers, D=5120; 13,465 HF downloads).",
  "mechanisms": [
    "BeamForCausalLM backbone (beam)",
    "52 layers with D=5120, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 52,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 20480,
    "vocab": 151936,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,048,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "52 layers / 48 heads (8 KV)",
        "detail": "D=5120 - BeamForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Reflection Beam 501B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Reflection Beam 501B Live Walkthrough",
    "focusSummary": "Traces Reflection Beam 501B across Sparse Mixture-of-Experts LLM (52 layers, D=5120).",
    "stageNarrations": {}
  }
})
