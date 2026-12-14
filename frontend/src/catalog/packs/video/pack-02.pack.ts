import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "ali-vilab/i2vgen-xl"
    ],
    "displayName": "I2VGen-XL",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "I2VGen-XL (ali-vilab/i2vgen-xl) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via I2VGenXLPipeline (24 layers, D=1024; 1,055 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ali_vilab_i2vgen_xl_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 64,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "32x32"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 64 heads",
        "tooltip": "I2VGen-XL (ali-vilab/i2vgen-xl) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via I2VGenXLPipeline (24 layers, D=1024; 1,055 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "I2VGen-XL Live Walkthrough",
          "narration": "Traces I2VGen-XL across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ali_vilab_i2vgen_xl_arch.spotlight",
          "title": "I2VGen-XL: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on I2VGen-XL (D=1024).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "I2VGen-XL",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "cerspense/zeroscope_v2_576w"
    ],
    "displayName": "Zeroscope v2",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "Zeroscope v2 (cerspense/zeroscope_v2_576w) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via TextToVideoSDPipeline (23 layers, D=1024; 2,087 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "cerspense_zeroscope_v2_576w_arch",
      "hidden": 1024,
      "layers": 23,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "32x32"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "23 layers / 16 heads",
        "tooltip": "Zeroscope v2 (cerspense/zeroscope_v2_576w) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via TextToVideoSDPipeline (23 layers, D=1024; 2,087 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Zeroscope v2 Live Walkthrough",
          "narration": "Traces Zeroscope v2 across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (23 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "cerspense_zeroscope_v2_5.spotlight",
          "title": "Zeroscope v2: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on Zeroscope v2 (D=1024).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "Zeroscope v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "damo-vilab/text-to-video-ms-1.7b"
    ],
    "displayName": "ModelScope T2V",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "ModelScope T2V (damo-vilab/text-to-video-ms-1.7b) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via TextToVideoSDPipeline (23 layers, D=1024; 4,212 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "damo_vilab_text_to_video_ms_1_7b_arch",
      "hidden": 1024,
      "layers": 23,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "32x32"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "23 layers / 16 heads",
        "tooltip": "ModelScope T2V (damo-vilab/text-to-video-ms-1.7b) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via TextToVideoSDPipeline (23 layers, D=1024; 4,212 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ModelScope T2V Live Walkthrough",
          "narration": "Traces ModelScope T2V across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (23 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "damo_vilab_text_to_video.spotlight",
          "title": "ModelScope T2V: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on ModelScope T2V (D=1024).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "ModelScope T2V",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/sam2-hiera-large"
    ],
    "displayName": "SAM 2 (Hiera Large)",
    "extendsSubFamily": "video.streaming_memory",
    "curatedSummary": "SAM 2 (Hiera Large) (facebook/sam2-hiera-large) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam2VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 21,179 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_sam2_hiera_large_arch",
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Streaming Video Memory",
        "tooltip": "SAM 2 (Hiera Large) (facebook/sam2-hiera-large) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam2VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 21,179 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SAM 2 (Hiera Large) Live Walkthrough",
          "narration": "Traces SAM 2 (Hiera Large) across Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_sam2_hiera_larg.spotlight",
          "title": "SAM 2 (Hiera Large): Streaming Frame Visual Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_t = FrameEncoder(I_t)",
          "narration": "Encodes live incoming video frame t online without needing future frames. Configured on SAM 2 (Hiera Large) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along FRAME ENC inside Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem).",
          "contrastTag": "SAM 2 (Hiera Large)",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/sam2.1-hiera-base-plus"
    ],
    "displayName": "SAM 2.1 Hiera Base+",
    "extendsSubFamily": "video.streaming_memory",
    "curatedSummary": "SAM 2.1 Hiera Base+ (facebook/sam2.1-hiera-base-plus) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam2VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 43,395 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_sam2_1_hiera_base_plus_arch",
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Streaming Video Memory",
        "tooltip": "SAM 2.1 Hiera Base+ (facebook/sam2.1-hiera-base-plus) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam2VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 43,395 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SAM 2.1 Hiera Base+ Live Walkthrough",
          "narration": "Traces SAM 2.1 Hiera Base+ across Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_sam2_1_hiera_ba.spotlight",
          "title": "SAM 2.1 Hiera Base+: Streaming Frame Visual Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_t = FrameEncoder(I_t)",
          "narration": "Encodes live incoming video frame t online without needing future frames. Configured on SAM 2.1 Hiera Base+ (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along FRAME ENC inside Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem).",
          "contrastTag": "SAM 2.1 Hiera Base+",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/sam2.1-hiera-large"
    ],
    "displayName": "SAM 2.1 Hiera Large",
    "extendsSubFamily": "video.streaming_memory",
    "curatedSummary": "SAM 2.1 Hiera Large (facebook/sam2.1-hiera-large) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam2VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 420,444 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_sam2_1_hiera_large_arch",
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Streaming Video Memory",
        "tooltip": "SAM 2.1 Hiera Large (facebook/sam2.1-hiera-large) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam2VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 420,444 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SAM 2.1 Hiera Large Live Walkthrough",
          "narration": "Traces SAM 2.1 Hiera Large across Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_sam2_1_hiera_la.spotlight",
          "title": "SAM 2.1 Hiera Large: Streaming Frame Visual Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_t = FrameEncoder(I_t)",
          "narration": "Encodes live incoming video frame t online without needing future frames. Configured on SAM 2.1 Hiera Large (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along FRAME ENC inside Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem).",
          "contrastTag": "SAM 2.1 Hiera Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/sam3"
    ],
    "displayName": "SAM 3 (Text + Prompt Concept Segmentation)",
    "extendsSubFamily": "video.streaming_memory",
    "curatedSummary": "SAM 3 (Text + Prompt Concept Segmentation) (facebook/sam3) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam3VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 1,177,924 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebook_sam3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Streaming Video Memory",
        "tooltip": "SAM 3 (Text + Prompt Concept Segmentation) (facebook/sam3) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam3VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 1,177,924 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SAM 3 (Text + Prompt Concept Segmentation) Live Walkthrough",
          "narration": "Traces SAM 3 (Text + Prompt Concept Segmentation) across Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_sam3_arch.spotlight",
          "title": "SAM 3 (Text + Prompt Concept Segmentation): Streaming Frame Visual Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_t = FrameEncoder(I_t)",
          "narration": "Encodes live incoming video frame t online without needing future frames. Configured on SAM 3 (Text + Prompt Concept Segmentation) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along FRAME ENC inside Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem).",
          "contrastTag": "SAM 3 (Text + Prompt Con",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/timesformer-base-finetuned-k400"
    ],
    "displayName": "TimeSformer",
    "extendsSubFamily": "video.factorized_spatiotemporal_transformer",
    "curatedSummary": "TimeSformer (facebook/timesformer-base-finetuned-k400) implements Divided Space-Time Video Transformer (TimeSformer) via TimesformerForVideoClassification (12 layers, D=768; 11,100 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_timesformer_base_finetuned_k400_arch",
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
        "tooltip": "TimeSformer (facebook/timesformer-base-finetuned-k400) implements Divided Space-Time Video Transformer (TimeSformer) via TimesformerForVideoClassification (12 layers, D=768; 11,100 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "TimeSformer Live Walkthrough",
          "narration": "Traces TimeSformer across Divided Space-Time Video Transformer (TimeSformer) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_timesformer_bas.spotlight",
          "title": "TimeSformer: Frame Patchify + Spatial & Temporal Pos Embed",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = PatchEmbed_2D(V) + E_space + E_time",
          "narration": "Splits each video frame into 2D patches tagged with separate spatial and temporal positional signals. Configured on TimeSformer (D=768).",
          "insightCallout": "Transforms activations along 2D+T EMBED inside Divided Space-Time Video Transformer (TimeSformer).",
          "contrastTag": "TimeSformer",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "fudan-generative-ai/hallo"
    ],
    "displayName": "Hallo",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "Hallo (fudan-generative-ai/hallo) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 6,191 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "fudan_generative_ai_hallo_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Spatio-Temporal Motion U-Net",
        "tooltip": "Hallo (fudan-generative-ai/hallo) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; 6,191 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hallo Live Walkthrough",
          "narration": "Traces Hallo across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fudan_generative_ai_hall.spotlight",
          "title": "Hallo: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on Hallo (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "Hallo",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "fudan-generative-ai/hallo2"
    ],
    "displayName": "Hallo2",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "Hallo2 (fudan-generative-ai/hallo2) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "fudan_generative_ai_hallo2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Spatio-Temporal Motion U-Net",
        "tooltip": "Hallo2 (fudan-generative-ai/hallo2) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via Spatio-Temporal Motion U-Net (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hallo2 Live Walkthrough",
          "narration": "Traces Hallo2 across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fudan_generative_ai_hall.spotlight",
          "title": "Hallo2: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on Hallo2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "Hallo2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "guoyww/animatediff-motion-adapter-v1-5-2"
    ],
    "displayName": "AnimateDiff",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "AnimateDiff (guoyww/animatediff-motion-adapter-v1-5-2) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via MotionAdapter (5 architectural stages, D=1280; 32,395 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "guoyww_animatediff_motion_adapter_v1_5_2_arch",
      "hidden": 1280
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Spatio-Temporal",
        "tooltip": "AnimateDiff (guoyww/animatediff-motion-adapter-v1-5-2) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via MotionAdapter (5 architectural stages, D=1280; 32,395 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AnimateDiff Live Walkthrough",
          "narration": "Traces AnimateDiff across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (5 architectural stages, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "guoyww_animatediff_motio.spotlight",
          "title": "AnimateDiff: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on AnimateDiff (D=1280).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "AnimateDiff",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "hpcai-tech/Open-Sora-v2"
    ],
    "displayName": "Open-Sora-v2",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Open-Sora-v2 (hpcai-tech/Open-Sora-v2) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 7,601 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "hpcai_tech_open_sora_v2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "Open-Sora-v2 (hpcai-tech/Open-Sora-v2) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 7,601 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Open-Sora-v2 Live Walkthrough",
          "narration": "Traces Open-Sora-v2 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hpcai_tech_open_sora_v2_.spotlight",
          "title": "Open-Sora-v2: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Open-Sora-v2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Open-Sora-v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "hpcai-tech/OpenSora-STDiT-v3"
    ],
    "displayName": "Open-Sora",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Open-Sora (hpcai-tech/OpenSora-STDiT-v3) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via STDiT3 (28 layers, D=1152; 458 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "hpcai_tech_opensora_stdit_v3_arch",
      "hidden": 1152,
      "layers": 28,
      "heads": 16,
      "contextLength": 300
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 16 heads",
        "tooltip": "Open-Sora (hpcai-tech/OpenSora-STDiT-v3) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via STDiT3 (28 layers, D=1152; 458 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Open-Sora Live Walkthrough",
          "narration": "Traces Open-Sora across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (28 layers, D=1152)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hpcai_tech_opensora_stdi.spotlight",
          "title": "Open-Sora: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Open-Sora (D=1152).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Open-Sora",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "hunyuanvideo-community/HunyuanVideo"
    ],
    "displayName": "HunyuanVideo",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "HunyuanVideo (hunyuanvideo-community/HunyuanVideo) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoPipeline (32 layers, D=4096; 13,484 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "hunyuanvideo_community_hunyuanvideo_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 128320,
      "contextLength": 8192
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 24 heads (8 KV)",
        "tooltip": "HunyuanVideo (hunyuanvideo-community/HunyuanVideo) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoPipeline (32 layers, D=4096; 13,484 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HunyuanVideo Live Walkthrough",
          "narration": "Traces HunyuanVideo across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hunyuanvideo_community_h.spotlight",
          "title": "HunyuanVideo: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on HunyuanVideo (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "HunyuanVideo",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lllyasviel/FramePackI2V_HY"
    ],
    "displayName": "FramePack",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "FramePack (lllyasviel/FramePackI2V_HY) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoTransformer3DModelPacked (20 layers, D=3072; 335,349 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "lllyasviel_framepacki2v_hy_arch",
      "hidden": 3072,
      "layers": 20,
      "heads": 24
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "20 layers / 24 heads",
        "tooltip": "FramePack (lllyasviel/FramePackI2V_HY) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoTransformer3DModelPacked (20 layers, D=3072; 335,349 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FramePack Live Walkthrough",
          "narration": "Traces FramePack across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (20 layers, D=3072)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lllyasviel_framepacki2v_.spotlight",
          "title": "FramePack: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on FramePack (D=3072).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "FramePack",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lllyasviel/FramePack_F1_I2V_HY_20250503"
    ],
    "displayName": "FramePack_F1_I2V_HY_20250503",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "FramePack_F1_I2V_HY_20250503 (lllyasviel/FramePack_F1_I2V_HY_20250503) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoTransformer3DModelPacked (20 layers, D=3072; 128,513 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "lllyasviel_framepack_f1_i2v_hy_20250503_arch",
      "hidden": 3072,
      "layers": 20,
      "heads": 24
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "20 layers / 24 heads",
        "tooltip": "FramePack_F1_I2V_HY_20250503 (lllyasviel/FramePack_F1_I2V_HY_20250503) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoTransformer3DModelPacked (20 layers, D=3072; 128,513 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FramePack_F1_I2V_HY_20250503 Live Walkthrough",
          "narration": "Traces FramePack_F1_I2V_HY_20250503 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (20 layers, D=3072)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lllyasviel_framepack_f1_.spotlight",
          "title": "FramePack_F1_I2V_HY_20250503: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on FramePack_F1_I2V_HY_20250503 (D=3072).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "FramePack_F1_I2V_HY_2025",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/Cosmos-1.0-Diffusion-7B-Text2World"
    ],
    "displayName": "NVIDIA Cosmos Predict1 7B",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "NVIDIA Cosmos Predict1 7B (nvidia/Cosmos-1.0-Diffusion-7B-Text2World) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 69 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_cosmos_1_0_diffusion_7b_text2world_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "NVIDIA Cosmos Predict1 7B (nvidia/Cosmos-1.0-Diffusion-7B-Text2World) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 69 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA Cosmos Predict1 7B Live Walkthrough",
          "narration": "Traces NVIDIA Cosmos Predict1 7B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_cosmos_1_0_diffus.spotlight",
          "title": "NVIDIA Cosmos Predict1 7B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on NVIDIA Cosmos Predict1 7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "NVIDIA Cosmos Predict1 7",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/DreamDojo"
    ],
    "displayName": "NVIDIA DreamDojo",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "NVIDIA DreamDojo (nvidia/DreamDojo) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 280 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_dreamdojo_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "NVIDIA DreamDojo (nvidia/DreamDojo) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 280 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA DreamDojo Live Walkthrough",
          "narration": "Traces NVIDIA DreamDojo across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_dreamdojo_arch.spotlight",
          "title": "NVIDIA DreamDojo: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on NVIDIA DreamDojo (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "NVIDIA DreamDojo",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "rhymes-ai/Allegro"
    ],
    "displayName": "Allegro",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Allegro (rhymes-ai/Allegro) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via AllegroPipeline (32 layers, D=4096; 296 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "rhymes_ai_allegro_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 24,
      "vocab": 32128,
      "resolution": "90x90"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 24 heads",
        "tooltip": "Allegro (rhymes-ai/Allegro) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via AllegroPipeline (32 layers, D=4096; 296 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Allegro Live Walkthrough",
          "narration": "Traces Allegro across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "rhymes_ai_allegro_arch.spotlight",
          "title": "Allegro: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Allegro (D=4096).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Allegro",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "sand-ai/MAGI-1"
    ],
    "displayName": "MAGI-1",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "MAGI-1 (sand-ai/MAGI-1) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "sand_ai_magi_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "MAGI-1 (sand-ai/MAGI-1) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MAGI-1 Live Walkthrough",
          "narration": "Traces MAGI-1 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "sand_ai_magi_1_arch.spotlight",
          "title": "MAGI-1: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on MAGI-1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "MAGI-1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-video-diffusion-img2vid-xt"
    ],
    "displayName": "Stable Video Diffusion (SVD)",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "Stable Video Diffusion (SVD) (stabilityai/stable-video-diffusion-img2vid-xt) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via StableVideoDiffusionPipeline (2 layers, D=1024; 252,990 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stabilityai_stable_video_diffusion_img2vid_xt_arch",
      "hidden": 1024,
      "layers": 2,
      "heads": 5,
      "resolution": "96x96"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers / 5 heads",
        "tooltip": "Stable Video Diffusion (SVD) (stabilityai/stable-video-diffusion-img2vid-xt) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via StableVideoDiffusionPipeline (2 layers, D=1024; 252,990 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Video Diffusion (SVD) Live Walkthrough",
          "narration": "Traces Stable Video Diffusion (SVD) across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (2 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_video.spotlight",
          "title": "Stable Video Diffusion (SVD): CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on Stable Video Diffusion (SVD) (D=1024).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "Stable Video Diffusion (",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-video-diffusion-img2vid"
    ],
    "displayName": "Stable Video Diffusion",
    "extendsSubFamily": "video.diffusion_unet_temporal",
    "curatedSummary": "Stable Video Diffusion (stabilityai/stable-video-diffusion-img2vid) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via StableVideoDiffusionPipeline (2 layers, D=1024; 56,576 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stabilityai_stable_video_diffusion_img2vid_arch",
      "hidden": 1024,
      "layers": 2,
      "heads": 5,
      "resolution": "96x96"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers / 5 heads",
        "tooltip": "Stable Video Diffusion (stabilityai/stable-video-diffusion-img2vid) implements Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) via StableVideoDiffusionPipeline (2 layers, D=1024; 56,576 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Video Diffusion Live Walkthrough",
          "narration": "Traces Stable Video Diffusion across Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL) (2 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_video.spotlight",
          "title": "Stable Video Diffusion: CLIP Image / Text Conditioning & Motion Bucket",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c = CLIP(img_or_txt); m_emb = Embed(fps, motion_id)",
          "narration": "Conditions temporal synthesis on reference frame, prompt, frame rate, and motion bucket strength. Configured on Stable Video Diffusion (D=1024).",
          "insightCallout": "Transforms activations along CLIP + MOTION inside Spatio-Temporal Motion U-Net (SVD / AnimateDiff / I2VGenXL).",
          "contrastTag": "Stable Video Diffusion",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/sv3d"
    ],
    "displayName": "sv3d",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "sv3d (stabilityai/sv3d) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "stabilityai_sv3d_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "sv3d (stabilityai/sv3d) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "sv3d Live Walkthrough",
          "narration": "Traces sv3d across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_sv3d_arch.spotlight",
          "title": "sv3d: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on sv3d (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "sv3d",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stepfun-ai/stepvideo-t2v"
    ],
    "displayName": "Step-Video-T2V",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "Step-Video-T2V (stepfun-ai/stepvideo-t2v) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via StepVideoPipeline (48 layers, D=6144; 216 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "stepfun_ai_stepvideo_t2v_arch",
      "hidden": 6144,
      "layers": 48,
      "heads": 48
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "48 layers / 48 heads",
        "tooltip": "Step-Video-T2V (stepfun-ai/stepvideo-t2v) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via StepVideoPipeline (48 layers, D=6144; 216 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Step-Video-T2V Live Walkthrough",
          "narration": "Traces Step-Video-T2V across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (48 layers, D=6144)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stepfun_ai_stepvideo_t2v.spotlight",
          "title": "Step-Video-T2V: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Step-Video-T2V (D=6144).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "Step-Video-T2V",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/HunyuanVideo-1.5"
    ],
    "displayName": "HunyuanVideo-1.5",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "HunyuanVideo-1.5 (tencent/HunyuanVideo-1.5) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideo_1_5_Pipeline (2 layers, D=1024; 2,153 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tencent_hunyuanvideo_1_5_arch",
      "hidden": 1024,
      "layers": 2,
      "resolution": "256x256"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "HunyuanVideo-1.5 (tencent/HunyuanVideo-1.5) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideo_1_5_Pipeline (2 layers, D=1024; 2,153 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HunyuanVideo-1.5 Live Walkthrough",
          "narration": "Traces HunyuanVideo-1.5 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (2 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuanvideo_1_5.spotlight",
          "title": "HunyuanVideo-1.5: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on HunyuanVideo-1.5 (D=1024).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "HunyuanVideo-1.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/HunyuanVideo-I2V"
    ],
    "displayName": "HunyuanVideo-I2V",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "HunyuanVideo-I2V (tencent/HunyuanVideo-I2V) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 1,179 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tencent_hunyuanvideo_i2v_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "HunyuanVideo-I2V (tencent/HunyuanVideo-I2V) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 1,179 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HunyuanVideo-I2V Live Walkthrough",
          "narration": "Traces HunyuanVideo-I2V across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuanvideo_i2v.spotlight",
          "title": "HunyuanVideo-I2V: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on HunyuanVideo-I2V (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "HunyuanVideo-I2V",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/HunyuanVideo"
    ],
    "displayName": "HunyuanVideo / HunyuanVideo 1.5",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "HunyuanVideo / HunyuanVideo 1.5 (tencent/HunyuanVideo) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 19,010 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "tencent_hunyuanvideo_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "HunyuanVideo / HunyuanVideo 1.5 (tencent/HunyuanVideo) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 19,010 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HunyuanVideo / HunyuanVideo 1.5 Live Walkthrough",
          "narration": "Traces HunyuanVideo / HunyuanVideo 1.5 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuanvideo_arc.spotlight",
          "title": "HunyuanVideo / HunyuanVideo 1.5: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on HunyuanVideo / HunyuanVideo 1.5 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "HunyuanVideo / HunyuanVi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tencent/MimicMotion"
    ],
    "displayName": "MimicMotion",
    "extendsSubFamily": "video.diffusion_dit_flow_generation",
    "curatedSummary": "MimicMotion (tencent/MimicMotion) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tencent_mimicmotion_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3D-RoPE Spatiotemporal Video",
        "tooltip": "MimicMotion (tencent/MimicMotion) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MimicMotion Live Walkthrough",
          "narration": "Traces MimicMotion across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_mimicmotion_arch.spotlight",
          "title": "MimicMotion: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = PromptProj(T5_or_LLM(prompt))",
          "narration": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on MimicMotion (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo).",
          "contrastTag": "MimicMotion",
          "importance": 3
        }
      }
    ]
  }
])
