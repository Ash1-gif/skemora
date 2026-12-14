import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openbmb/MiniCPM-o-4_5",
  "archKey": "openbmb_minicpm_o_4_5_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.thinker_talker_omni",
  "priority": "P2",
  "displayName": "MiniCPM-o 4.5",
  "paperOrFamily": "openbmb - Thinker-Talker Omni Multimodal System (Qwen-Omni)",
  "summary": "MiniCPM-o 4.5 (openbmb/MiniCPM-o-4_5) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via MiniCPMO (36 layers, D=4096; 139,990 HF downloads).",
  "mechanisms": [
    "MiniCPMO backbone (minicpmo)",
    "36 layers with D=4096, 32 heads",
    "Subfamily family grammar: Thinker-Talker Omni Multimodal System (Qwen-Omni)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 12288,
    "vocab": 151748,
    "contextLength": 40960,
    "resolution": "448x448"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "448x448"
      }
    ],
    "rightCallouts": [
      {
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=4096 - MiniCPMO"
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
            "sublabel": "D=4096",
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
    "focusLabel": "MiniCPM-o 4.5 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "omni_vis",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "omni_aud",
        "archetype": "mel_conformer",
        "headCount": 32
      },
      {
        "stageId": "omni_thinker",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "omni_talker",
        "archetype": "rvq_codec",
        "headCount": 32
      },
      {
        "stageId": "omni_wav",
        "archetype": "flow_tts",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "MiniCPM-o 4.5 Live Walkthrough",
    "focusSummary": "Traces MiniCPM-o 4.5 across Thinker-Talker Omni Multimodal System (Qwen-Omni) (36 layers, D=4096).",
    "stageNarrations": {
      "omni_vis": {
        "headline": "MiniCPM-o 4.5: NaViT / Dynamic Vision + Video Frame Encoder",
        "summary": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on MiniCPM-o 4.5 (D=4096).",
        "formula": "Z_vis = Merger(ViT(images_or_video))",
        "intuition": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_aud": {
        "headline": "MiniCPM-o 4.5: Streaming Audio Front-End & Acoustic Stem",
        "summary": "Processes streaming microphone audio and ambient sounds into frame-aligned acoustic tokens. Configured on MiniCPM-o 4.5 (D=4096).",
        "formula": "Z_aud = AudioEnc(Mel(waveform))",
        "intuition": "Transforms activations along AUDIO STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_thinker": {
        "headline": "MiniCPM-o 4.5: Omni Thinker Core LLM (Time-Aligned M-RoPE)",
        "summary": "Unified Thinker Transformer fuses audio, video, and text with time-aligned TMRoPE and streams hidden states to both text and speech branches. Configured on MiniCPM-o 4.5 (D=4096).",
        "formula": "H_think = ThinkerLLM(Concat(Z_vis, Z_aud, E_txt))",
        "intuition": "Transforms activations along THINKER LLM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_talker": {
        "headline": "MiniCPM-o 4.5: Dual-AR Talker Codec Predictor (RVQ Audio Units)",
        "summary": "Generates discrete speech codec tokens across coarse semantic and fine acoustic codebooks concurrently with text output. Configured on MiniCPM-o 4.5 (D=4096).",
        "formula": "c_t = TalkerRVQ(CrossAttn(H_think))",
        "intuition": "Transforms activations along TALKER CODEC inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_wav": {
        "headline": "MiniCPM-o 4.5: Streaming DiT Flow / BigVGAN Token2Wav Synthesizer",
        "summary": "Converts generated speech codec codes into low-latency continuous spoken waveform in real time. Configured on MiniCPM-o 4.5 (D=4096).",
        "formula": "wav_out = StreamingVocoder(c_t)",
        "intuition": "Transforms activations along TOKEN2WAV inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      }
    }
  }
})
