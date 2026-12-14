import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "SHSLab/Step-5-Preview-BF16",
  "archKey": "shslab_step_5_preview_bf16_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "Step-5 Preview 600B",
  "paperOrFamily": "SHSLab - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Step-5 Preview 600B (SHSLab/Step-5-Preview-BF16) implements Spatial-Merger / Pixel-Unshuffle VLM via MMGPTStepRoboticsForCausalLM (92 layers, D=4096; 110 HF downloads).",
  "mechanisms": [
    "MMGPTStepRoboticsForCausalLM backbone (step3p5v)",
    "92 layers with D=4096, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (8/352 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 92,
    "heads": 64,
    "intermediate": 13824,
    "vocab": 128896,
    "contextLength": 1048576,
    "experts": 352,
    "activeExperts": 8,
    "resolution": "728x728"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "728x728"
      }
    ],
    "rightCallouts": [
      {
        "title": "92 layers / 64 heads",
        "detail": "D=4096 - MMGPTStepRoboticsForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Step-5 Preview 600B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Step-5 Preview 600B Live Walkthrough",
    "focusSummary": "Traces Step-5 Preview 600B across Spatial-Merger / Pixel-Unshuffle VLM (92 layers, D=4096).",
    "stageNarrations": {}
  }
})
