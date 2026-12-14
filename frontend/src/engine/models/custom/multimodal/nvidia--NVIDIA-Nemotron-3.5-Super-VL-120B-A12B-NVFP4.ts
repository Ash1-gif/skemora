import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4",
  "archKey": "nvidia_nvidia_nemotron_3_5_super_vl_120b_a12b_nvfp4_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.thinker_talker_omni",
  "priority": "P3",
  "displayName": "Nemotron 3.5 Super VL 120B-A12B",
  "paperOrFamily": "nvidia - Thinker-Talker Omni Multimodal System (Qwen-Omni)",
  "summary": "Nemotron 3.5 Super VL 120B-A12B (nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via NemotronH_Omni_Reasoning_V3 (32 layers, D=1280; 105,505 HF downloads).",
  "mechanisms": [
    "NemotronH_Omni_Reasoning_V3 backbone (nemotron_h_omni)",
    "32 layers with D=1280, 16 heads",
    "Subfamily family grammar: Thinker-Talker Omni Multimodal System (Qwen-Omni)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 32,
    "heads": 16,
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 16 heads",
        "detail": "D=1280 - NemotronH_Omni_Reasoning_V3"
      }
    ],
    "stageOverrides": {
      "omni_thinker": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Omni Thinker Core LLM (Time-Aligned M-RoPE)",
            "sublabel": "D=1280",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Nemotron 3.5 Super VL 120B-A12B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "omni_vis",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "omni_aud",
        "archetype": "mel_conformer",
        "headCount": 16
      },
      {
        "stageId": "omni_thinker",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "omni_talker",
        "archetype": "rvq_codec",
        "headCount": 16
      },
      {
        "stageId": "omni_wav",
        "archetype": "flow_tts",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Nemotron 3.5 Super VL 120B-A12B Live Walkthrough",
    "focusSummary": "Traces Nemotron 3.5 Super VL 120B-A12B across Thinker-Talker Omni Multimodal System (Qwen-Omni) (32 layers, D=1280).",
    "stageNarrations": {
      "omni_vis": {
        "headline": "Nemotron 3.5 Super VL 120B-A12B: NaViT / Dynamic Vision + Video Frame Encoder",
        "summary": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on Nemotron 3.5 Super VL 120B-A12B (D=1280).",
        "formula": "Z_vis = Merger(ViT(images_or_video))",
        "intuition": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_aud": {
        "headline": "Nemotron 3.5 Super VL 120B-A12B: Streaming Audio Front-End & Acoustic Stem",
        "summary": "Processes streaming microphone audio and ambient sounds into frame-aligned acoustic tokens. Configured on Nemotron 3.5 Super VL 120B-A12B (D=1280).",
        "formula": "Z_aud = AudioEnc(Mel(waveform))",
        "intuition": "Transforms activations along AUDIO STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_thinker": {
        "headline": "Nemotron 3.5 Super VL 120B-A12B: Omni Thinker Core LLM (Time-Aligned M-RoPE)",
        "summary": "Unified Thinker Transformer fuses audio, video, and text with time-aligned TMRoPE and streams hidden states to both text and speech branches. Configured on Nemotron 3.5 Super VL 120B-A12B (D=1280).",
        "formula": "H_think = ThinkerLLM(Concat(Z_vis, Z_aud, E_txt))",
        "intuition": "Transforms activations along THINKER LLM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_talker": {
        "headline": "Nemotron 3.5 Super VL 120B-A12B: Dual-AR Talker Codec Predictor (RVQ Audio Units)",
        "summary": "Generates discrete speech codec tokens across coarse semantic and fine acoustic codebooks concurrently with text output. Configured on Nemotron 3.5 Super VL 120B-A12B (D=1280).",
        "formula": "c_t = TalkerRVQ(CrossAttn(H_think))",
        "intuition": "Transforms activations along TALKER CODEC inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_wav": {
        "headline": "Nemotron 3.5 Super VL 120B-A12B: Streaming DiT Flow / BigVGAN Token2Wav Synthesizer",
        "summary": "Converts generated speech codec codes into low-latency continuous spoken waveform in real time. Configured on Nemotron 3.5 Super VL 120B-A12B (D=1280).",
        "formula": "wav_out = StreamingVocoder(c_t)",
        "intuition": "Transforms activations along TOKEN2WAV inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      }
    }
  }
})
