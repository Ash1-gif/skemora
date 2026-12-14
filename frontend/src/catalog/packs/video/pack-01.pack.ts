import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "BadToBest/EchoMimic"
    ],
    "displayName": "EchoMimic",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "EchoMimic (BadToBest/EchoMimic) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 2 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "badtobest_echomimic_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Spatio-Temporal Motion U-Net",
        "tooltip": "EchoMimic (BadToBest/EchoMimic) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 2 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "EchoMimic Live Walkthrough",
          "narration": "Traces EchoMimic across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "badtobest_echomimic_arch.spotlight",
          "title": "EchoMimic: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on EchoMimic (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "EchoMimic",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ByteDance/AnimateDiff-Lightning"
    ],
    "displayName": "AnimateDiff Lightning",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "AnimateDiff Lightning (ByteDance/AnimateDiff-Lightning) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 103,238 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "bytedance_animatediff_lightning_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Spatio-Temporal Motion U-Net",
        "tooltip": "AnimateDiff Lightning (ByteDance/AnimateDiff-Lightning) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 103,238 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AnimateDiff Lightning Live Walkthrough",
          "narration": "Traces AnimateDiff Lightning across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "bytedance_animatediff_li.spotlight",
          "title": "AnimateDiff Lightning: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on AnimateDiff Lightning (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "AnimateDiff Lightning",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "KwaiVGI/LivePortrait"
    ],
    "displayName": "LivePortrait",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "LivePortrait (KwaiVGI/LivePortrait) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 31,717 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "kwaivgi_liveportrait_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Spatio-Temporal Motion U-Net",
        "tooltip": "LivePortrait (KwaiVGI/LivePortrait) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 31,717 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LivePortrait Live Walkthrough",
          "narration": "Traces LivePortrait across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kwaivgi_liveportrait_arc.spotlight",
          "title": "LivePortrait: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on LivePortrait (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "LivePortrait",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LanguageBind/Open-Sora-Plan-v1.3.0"
    ],
    "displayName": "Open-Sora-Plan",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Open-Sora-Plan (LanguageBind/Open-Sora-Plan-v1.3.0) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 31 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "languagebind_open_sora_plan_v1_3_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "Open-Sora-Plan (LanguageBind/Open-Sora-Plan-v1.3.0) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 31 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Open-Sora-Plan Live Walkthrough",
          "narration": "Traces Open-Sora-Plan across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "languagebind_open_sora_p.spotlight",
          "title": "Open-Sora-Plan: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Open-Sora-Plan (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Open-Sora-Plan",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Lightricks/LTX-2.3"
    ],
    "displayName": "LTX-2.3",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "LTX-2.3 (Lightricks/LTX-2.3) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 1,184,451 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "lightricks_ltx_2_3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "LTX-2.3 (Lightricks/LTX-2.3) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 1,184,451 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LTX-2.3 Live Walkthrough",
          "narration": "Traces LTX-2.3 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lightricks_ltx_2_3_arch.spotlight",
          "title": "LTX-2.3: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on LTX-2.3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "LTX-2.3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Lightricks/LTX-2.5-Diffusers"
    ],
    "displayName": "LTX-2.5 Diffusers",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "LTX-2.5 Diffusers (Lightricks/LTX-2.5-Diffusers) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 50,306 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "lightricks_ltx_2_5_diffusers_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "LTX-2.5 Diffusers (Lightricks/LTX-2.5-Diffusers) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 50,306 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LTX-2.5 Diffusers Live Walkthrough",
          "narration": "Traces LTX-2.5 Diffusers across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lightricks_ltx_2_5_diffu.spotlight",
          "title": "LTX-2.5 Diffusers: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on LTX-2.5 Diffusers (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "LTX-2.5 Diffusers",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Lightricks/LTX-2.5"
    ],
    "displayName": "LTX-2.5",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "LTX-2.5 (Lightricks/LTX-2.5) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 3,249,537 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "lightricks_ltx_2_5_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "LTX-2.5 (Lightricks/LTX-2.5) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 3,249,537 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LTX-2.5 Live Walkthrough",
          "narration": "Traces LTX-2.5 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lightricks_ltx_2_5_arch.spotlight",
          "title": "LTX-2.5: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on LTX-2.5 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "LTX-2.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Lightricks/LTX-2"
    ],
    "displayName": "LTX-2",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "LTX-2 (Lightricks/LTX-2) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via LTX2Pipeline (48 layers, D=4096; 606,136 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "lightricks_ltx_2_arch",
      "hidden": 4096,
      "layers": 48,
      "heads": 32
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "48 layers / 32 heads",
        "tooltip": "LTX-2 (Lightricks/LTX-2) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via LTX2Pipeline (48 layers, D=4096; 606,136 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LTX-2 Live Walkthrough",
          "narration": "Traces LTX-2 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (48 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lightricks_ltx_2_arch.spotlight",
          "title": "LTX-2: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on LTX-2 (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "LTX-2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Lightricks/LTX-Video"
    ],
    "displayName": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT)",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (Lightricks/LTX-Video) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via LTXPipeline (28 layers, D=4096; 2,295,720 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "lightricks_ltx_video_arch",
      "hidden": 4096,
      "layers": 28,
      "heads": 32,
      "vocab": 32128
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 32 heads",
        "tooltip": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (Lightricks/LTX-Video) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via LTXPipeline (28 layers, D=4096; 2,295,720 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) Live Walkthrough",
          "narration": "Traces LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (28 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lightricks_ltx_video_arc.spotlight",
          "title": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT): Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "LTX-Video / LTX-2.3 / LT",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MCG-NJU/videomae-base"
    ],
    "displayName": "VideoMAE",
    "extendsSubFamily": "video.masked_video_pretraining",
    "curatedSummary": "VideoMAE (MCG-NJU/videomae-base) implements Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat) via VideoMAEForPreTraining (12 layers, D=768; 24,518 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mcg_nju_videomae_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "VideoMAE (MCG-NJU/videomae-base) implements Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat) via VideoMAEForPreTraining (12 layers, D=768; 24,518 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "VideoMAE Live Walkthrough",
          "narration": "Traces VideoMAE across Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "mcg_nju_videomae_base_ar.spotlight",
          "title": "VideoMAE: 3D Tube Masking Stem (Keep ~10% Unmasked)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_vis = Keep10Pct(TubeletEmbed(V) + Sincos3D)",
          "narration": "Drops 90% of spatiotemporal tubes consistently across frames preventing trivial adjacent-frame leakage. Configured on VideoMAE (D=768).",
          "insightCallout": "Transforms activations along 90% TUBE MASK inside Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat).",
          "contrastTag": "VideoMAE",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Motif-Technologies/Motif-3-Beta"
    ],
    "displayName": "Motif 3 Beta",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Motif 3 Beta (Motif-Technologies/Motif-3-Beta) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via MotifForCausalLM (53 layers, D=4096; 328 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "motif_technologies_motif_3_beta_arch",
      "hidden": 4096,
      "layers": 53,
      "heads": 80,
      "kvHeads": 16,
      "intermediate": 12288,
      "vocab": 220160,
      "contextLength": 262144,
      "experts": 384
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "53 layers / 80 heads (16 KV)",
        "tooltip": "Motif 3 Beta (Motif-Technologies/Motif-3-Beta) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via MotifForCausalLM (53 layers, D=4096; 328 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Motif 3 Beta Live Walkthrough",
          "narration": "Traces Motif 3 Beta across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (53 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "motif_technologies_motif.spotlight",
          "title": "Motif 3 Beta: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Motif 3 Beta (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Motif 3 Beta",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "OpenGVLab/InternVideo2-Stage2_1B-224p-f4"
    ],
    "displayName": "InternVideo2",
    "extendsSubFamily": "video.joint_spatiotemporal_transformer",
    "curatedSummary": "InternVideo2 (OpenGVLab/InternVideo2-Stage2_1B-224p-f4) implements Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP) via Joint Spatiotemporal Tubelet (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "opengvlab_internvideo2_stage2_1b_224p_f4_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Joint Spatiotemporal Tubelet",
        "tooltip": "InternVideo2 (OpenGVLab/InternVideo2-Stage2_1B-224p-f4) implements Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP) via Joint Spatiotemporal Tubelet (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "InternVideo2 Live Walkthrough",
          "narration": "Traces InternVideo2 across Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "opengvlab_internvideo2_s.spotlight",
          "title": "InternVideo2: 3D Spatio-Temporal Tubelet Conv3D Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Conv3d(Video, kernel=(p_t, p_h, p_w)) + Pos3D",
          "narration": "Extracts non-overlapping 3D volumetric tubelets directly across consecutive video frames. Configured on InternVideo2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TUBELET 3D inside Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP).",
          "contrastTag": "InternVideo2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Skywork/SkyReels-V1-Hunyuan-T2V"
    ],
    "displayName": "SkyReels-V1",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "SkyReels-V1 (Skywork/SkyReels-V1-Hunyuan-T2V) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoTransformer3DModel (20 layers, D=3072; 2,609 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "skywork_skyreels_v1_hunyuan_t2v_arch",
      "hidden": 3072,
      "layers": 20,
      "heads": 24
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "20 layers / 24 heads",
        "tooltip": "SkyReels-V1 (Skywork/SkyReels-V1-Hunyuan-T2V) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoTransformer3DModel (20 layers, D=3072; 2,609 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SkyReels-V1 Live Walkthrough",
          "narration": "Traces SkyReels-V1 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (20 layers, D=3072)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "skywork_skyreels_v1_huny.spotlight",
          "title": "SkyReels-V1: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on SkyReels-V1 (D=3072).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "SkyReels-V1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Skywork/SkyReels-V2-DF-14B-540P"
    ],
    "displayName": "SkyReels-V2",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "SkyReels-V2 (Skywork/SkyReels-V2-DF-14B-540P) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 115 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "skywork_skyreels_v2_df_14b_540p_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "intermediate": 13824
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 40 heads",
        "tooltip": "SkyReels-V2 (Skywork/SkyReels-V2-DF-14B-540P) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 115 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SkyReels-V2 Live Walkthrough",
          "narration": "Traces SkyReels-V2 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (40 layers, D=5120)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "skywork_skyreels_v2_df_1.spotlight",
          "title": "SkyReels-V2: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on SkyReels-V2 (D=5120).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "SkyReels-V2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "THUDM/CogVideoX-2b"
    ],
    "displayName": "CogVideoX-2b",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "CogVideoX-2b (THUDM/CogVideoX-2b) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXPipeline (30 layers, D=4096; 12,264 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "thudm_cogvideox_2b_arch",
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
        "tooltip": "CogVideoX-2b (THUDM/CogVideoX-2b) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXPipeline (30 layers, D=4096; 12,264 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CogVideoX-2b Live Walkthrough",
          "narration": "Traces CogVideoX-2b across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (30 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "thudm_cogvideox_2b_arch.spotlight",
          "title": "CogVideoX-2b: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on CogVideoX-2b (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "CogVideoX-2b",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "THUDM/CogVideoX-5b-I2V"
    ],
    "displayName": "CogVideoX-5b-I2V",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "CogVideoX-5b-I2V (THUDM/CogVideoX-5b-I2V) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXImageToVideoPipeline (42 layers, D=4096; 5,932 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "thudm_cogvideox_5b_i2v_arch",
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
        "tooltip": "CogVideoX-5b-I2V (THUDM/CogVideoX-5b-I2V) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXImageToVideoPipeline (42 layers, D=4096; 5,932 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CogVideoX-5b-I2V Live Walkthrough",
          "narration": "Traces CogVideoX-5b-I2V across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (42 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "thudm_cogvideox_5b_i2v_a.spotlight",
          "title": "CogVideoX-5b-I2V: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on CogVideoX-5b-I2V (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "CogVideoX-5b-I2V",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "THUDM/CogVideoX-5b"
    ],
    "displayName": "CogVideoX-5b",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "CogVideoX-5b (THUDM/CogVideoX-5b) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXPipeline (42 layers, D=4096; 7,469 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "thudm_cogvideox_5b_arch",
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
        "tooltip": "CogVideoX-5b (THUDM/CogVideoX-5b) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via CogVideoXPipeline (42 layers, D=4096; 7,469 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CogVideoX-5b Live Walkthrough",
          "narration": "Traces CogVideoX-5b across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (42 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "thudm_cogvideox_5b_arch.spotlight",
          "title": "CogVideoX-5b: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on CogVideoX-5b (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "CogVideoX-5b",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "TMElyralab/MuseTalk"
    ],
    "displayName": "MuseTalk",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "MuseTalk (TMElyralab/MuseTalk) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tmelyralab_musetalk_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Spatio-Temporal Motion U-Net",
        "tooltip": "MuseTalk (TMElyralab/MuseTalk) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MuseTalk Live Walkthrough",
          "narration": "Traces MuseTalk across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tmelyralab_musetalk_arch.spotlight",
          "title": "MuseTalk: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on MuseTalk (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "MuseTalk",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.1-I2V-14B-480P"
    ],
    "displayName": "Wan 2.1 I2V 14B 480P",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan 2.1 I2V 14B 480P (Wan-AI/Wan2.1-I2V-14B-480P) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 199,542 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "wan_ai_wan2_1_i2v_14b_480p_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "intermediate": 13824
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 40 heads",
        "tooltip": "Wan 2.1 I2V 14B 480P (Wan-AI/Wan2.1-I2V-14B-480P) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 199,542 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan 2.1 I2V 14B 480P Live Walkthrough",
          "narration": "Traces Wan 2.1 I2V 14B 480P across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (40 layers, D=5120)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_1_i2v_14b_48.spotlight",
          "title": "Wan 2.1 I2V 14B 480P: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan 2.1 I2V 14B 480P (D=5120).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan 2.1 I2V 14B 480P",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.1-I2V-14B-720P"
    ],
    "displayName": "Wan 2.1 I2V 14B 720P",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan 2.1 I2V 14B 720P (Wan-AI/Wan2.1-I2V-14B-720P) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 35,920 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "wan_ai_wan2_1_i2v_14b_720p_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "intermediate": 13824
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 40 heads",
        "tooltip": "Wan 2.1 I2V 14B 720P (Wan-AI/Wan2.1-I2V-14B-720P) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 35,920 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan 2.1 I2V 14B 720P Live Walkthrough",
          "narration": "Traces Wan 2.1 I2V 14B 720P across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (40 layers, D=5120)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_1_i2v_14b_72.spotlight",
          "title": "Wan 2.1 I2V 14B 720P: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan 2.1 I2V 14B 720P (D=5120).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan 2.1 I2V 14B 720P",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.1-T2V-1.3B"
    ],
    "displayName": "Wan 2.1 T2V 1.3B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan 2.1 T2V 1.3B (Wan-AI/Wan2.1-T2V-1.3B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (30 layers, D=1536; 99,290 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "wan_ai_wan2_1_t2v_1_3b_arch",
      "hidden": 1536,
      "layers": 30,
      "heads": 12,
      "intermediate": 8960
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "30 layers / 12 heads",
        "tooltip": "Wan 2.1 T2V 1.3B (Wan-AI/Wan2.1-T2V-1.3B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (30 layers, D=1536; 99,290 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan 2.1 T2V 1.3B Live Walkthrough",
          "narration": "Traces Wan 2.1 T2V 1.3B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (30 layers, D=1536)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_1_t2v_1_3b_a.spotlight",
          "title": "Wan 2.1 T2V 1.3B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan 2.1 T2V 1.3B (D=1536).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan 2.1 T2V 1.3B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.1-T2V-14B"
    ],
    "displayName": "Wan 2.1 T2V 14B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan 2.1 T2V 14B (Wan-AI/Wan2.1-T2V-14B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 190,030 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "wan_ai_wan2_1_t2v_14b_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "intermediate": 13824
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 40 heads",
        "tooltip": "Wan 2.1 T2V 14B (Wan-AI/Wan2.1-T2V-14B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 190,030 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan 2.1 T2V 14B Live Walkthrough",
          "narration": "Traces Wan 2.1 T2V 14B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (40 layers, D=5120)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_1_t2v_14b_ar.spotlight",
          "title": "Wan 2.1 T2V 14B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan 2.1 T2V 14B (D=5120).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan 2.1 T2V 14B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.1-VACE-14B"
    ],
    "displayName": "Wan2.1-VACE-14B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan2.1-VACE-14B (Wan-AI/Wan2.1-VACE-14B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 137,961 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "wan_ai_wan2_1_vace_14b_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "intermediate": 13824
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 40 heads",
        "tooltip": "Wan2.1-VACE-14B (Wan-AI/Wan2.1-VACE-14B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (40 layers, D=5120; 137,961 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan2.1-VACE-14B Live Walkthrough",
          "narration": "Traces Wan2.1-VACE-14B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (40 layers, D=5120)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_1_vace_14b_a.spotlight",
          "title": "Wan2.1-VACE-14B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan2.1-VACE-14B (D=5120).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan2.1-VACE-14B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.2-I2V-A14B"
    ],
    "displayName": "Wan2.2-I2V-A14B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan2.2-I2V-A14B (Wan-AI/Wan2.2-I2V-A14B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 10,127 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "wan_ai_wan2_2_i2v_a14b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "Wan2.2-I2V-A14B (Wan-AI/Wan2.2-I2V-A14B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 10,127 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan2.2-I2V-A14B Live Walkthrough",
          "narration": "Traces Wan2.2-I2V-A14B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_2_i2v_a14b_a.spotlight",
          "title": "Wan2.2-I2V-A14B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan2.2-I2V-A14B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan2.2-I2V-A14B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.2-T2V-A14B-Diffusers"
    ],
    "displayName": "Wan 2.2 T2V A14B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan 2.2 T2V A14B (Wan-AI/Wan2.2-T2V-A14B-Diffusers) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via WanPipeline (40 layers, D=4096; 200,433 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "wan_ai_wan2_2_t2v_a14b_diffusers_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 40,
      "intermediate": 13824,
      "vocab": 256384
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 40 heads",
        "tooltip": "Wan 2.2 T2V A14B (Wan-AI/Wan2.2-T2V-A14B-Diffusers) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via WanPipeline (40 layers, D=4096; 200,433 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan 2.2 T2V A14B Live Walkthrough",
          "narration": "Traces Wan 2.2 T2V A14B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (40 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_2_t2v_a14b_d.spotlight",
          "title": "Wan 2.2 T2V A14B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan 2.2 T2V A14B (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan 2.2 T2V A14B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.2-T2V-A14B"
    ],
    "displayName": "Wan 2.2 T2V A14B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan 2.2 T2V A14B (Wan-AI/Wan2.2-T2V-A14B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 8,101 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "wan_ai_wan2_2_t2v_a14b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "Wan 2.2 T2V A14B (Wan-AI/Wan2.2-T2V-A14B) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 8,101 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan 2.2 T2V A14B Live Walkthrough",
          "narration": "Traces Wan 2.2 T2V A14B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_2_t2v_a14b_a.spotlight",
          "title": "Wan 2.2 T2V A14B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan 2.2 T2V A14B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan 2.2 T2V A14B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.2-TI2V-5B-Diffusers"
    ],
    "displayName": "Wan 2.2 TI2V 5B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan 2.2 TI2V 5B (Wan-AI/Wan2.2-TI2V-5B-Diffusers) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via WanPipeline (30 layers, D=4096; 218,386 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "wan_ai_wan2_2_ti2v_5b_diffusers_arch",
      "hidden": 4096,
      "layers": 30,
      "heads": 24,
      "intermediate": 14336,
      "vocab": 256384
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "30 layers / 24 heads",
        "tooltip": "Wan 2.2 TI2V 5B (Wan-AI/Wan2.2-TI2V-5B-Diffusers) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via WanPipeline (30 layers, D=4096; 218,386 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan 2.2 TI2V 5B Live Walkthrough",
          "narration": "Traces Wan 2.2 TI2V 5B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (30 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_2_ti2v_5b_di.spotlight",
          "title": "Wan 2.2 TI2V 5B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan 2.2 TI2V 5B (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan 2.2 TI2V 5B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Wan-AI/Wan2.2-TI2V-5B"
    ],
    "displayName": "Wan2.2-TI2V-5B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Wan2.2-TI2V-5B fuses an UMT5-XXL prompt encoder with a 16x16x4 causal 3D video VAE and a 30-layer, 24-head (D=3072) 3D Axial-RoPE Rectified-Flow DiT backbone for text-and-image-to-video synthesis.",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "wan_ai_wan2_2_ti2v_5b_arch",
      "hidden": 3072,
      "layers": 30,
      "heads": 24,
      "intermediate": 14336
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "30 DiT layers / 24 heads",
        "tooltip": "Wan2.2-TI2V-5B fuses an UMT5-XXL prompt encoder with a 16x16x4 causal 3D video VAE and a 30-layer, 24-head (D=3072) 3D Axial-RoPE Rectified-Flow DiT backbone for text-and-image-to-video synthesis."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wan2.2-TI2V-5B Live Walkthrough",
          "narration": "Traces Wan2.2-TI2V-5B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (30 layers, D=3072)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wan_ai_wan2_2_ti2v_5b_ar.spotlight",
          "title": "Wan2.2-TI2V-5B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan2.2-TI2V-5B (D=3072).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Wan2.2-TI2V-5B",
          "importance": 3
        }
      }
    ]
  }
])
