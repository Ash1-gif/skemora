import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "zai-org/CogVideoX-2b"
    ],
    "displayName": "CogVideoX 2B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "CogVideoX 2B (zai-org/CogVideoX-2b) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXPipeline (30 layers, D=4096; 12,264 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zai_org_cogvideox_2b_arch",
      "hidden": 4096,
      "layers": 30,
      "heads": 30,
      "vocab": 32128
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "30 layers / 30 heads",
        "tooltip": "CogVideoX 2B (zai-org/CogVideoX-2b) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXPipeline (30 layers, D=4096; 12,264 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CogVideoX 2B Live Walkthrough",
          "narration": "Traces CogVideoX 2B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (30 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "zai_org_cogvideox_2b_arc.spotlight",
          "title": "CogVideoX 2B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on CogVideoX 2B (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "CogVideoX 2B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "zai-org/CogVideoX-5b"
    ],
    "displayName": "CogVideoX-5B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "CogVideoX-5B (zai-org/CogVideoX-5b) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXPipeline (42 layers, D=4096; 7,469 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zai_org_cogvideox_5b_arch",
      "hidden": 4096,
      "layers": 42,
      "heads": 48,
      "vocab": 32128
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "42 layers / 48 heads",
        "tooltip": "CogVideoX-5B (zai-org/CogVideoX-5b) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXPipeline (42 layers, D=4096; 7,469 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CogVideoX-5B Live Walkthrough",
          "narration": "Traces CogVideoX-5B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (42 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "zai_org_cogvideox_5b_arc.spotlight",
          "title": "CogVideoX-5B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on CogVideoX-5B (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "CogVideoX-5B",
          "importance": 3
        }
      }
    ]
  }
])
