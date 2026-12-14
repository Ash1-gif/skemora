import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openbmb/MiniCPM-o-2_6",
  "archKey": "openbmb_minicpm_o_2_6_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.thinker_talker_omni",
  "priority": "P3",
  "displayName": "MiniCPM-o 2.6",
  "paperOrFamily": "openbmb - Thinker-Talker Omni Multimodal System (Qwen-Omni)",
  "summary": "MiniCPM-o 2.6 (openbmb/MiniCPM-o-2_6) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via MiniCPMO (28 layers, D=3584; 40,076 HF downloads).",
  "mechanisms": [
    "MiniCPMO backbone (minicpmo)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Thinker-Talker Omni Multimodal System (Qwen-Omni)"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 28,
    "heads": 28,
    "kvHeads": 4,
    "intermediate": 18944,
    "vocab": 151700,
    "contextLength": 32768,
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
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - MiniCPMO"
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
            "sublabel": "D=3584",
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
    "focusLabel": "MiniCPM-o 2.6 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "omni_vis",
        "archetype": "vision_vit",
        "headCount": 28
      },
      {
        "stageId": "omni_aud",
        "archetype": "mel_conformer",
        "headCount": 28
      },
      {
        "stageId": "omni_thinker",
        "archetype": "transformer_gqa",
        "headCount": 28
      },
      {
        "stageId": "omni_talker",
        "archetype": "rvq_codec",
        "headCount": 28
      },
      {
        "stageId": "omni_wav",
        "archetype": "flow_tts",
        "headCount": 28
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "MiniCPM-o 2.6 Live Walkthrough",
    "focusSummary": "Traces MiniCPM-o 2.6 across Thinker-Talker Omni Multimodal System (Qwen-Omni) (28 layers, D=3584).",
    "stageNarrations": {
      "omni_vis": {
        "headline": "MiniCPM-o 2.6: NaViT / Dynamic Vision + Video Frame Encoder",
        "summary": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on MiniCPM-o 2.6 (D=3584).",
        "formula": "Z_vis = Merger(ViT(images_or_video))",
        "intuition": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_aud": {
        "headline": "MiniCPM-o 2.6: Streaming Audio Front-End & Acoustic Stem",
        "summary": "Processes streaming microphone audio and ambient sounds into frame-aligned acoustic tokens. Configured on MiniCPM-o 2.6 (D=3584).",
        "formula": "Z_aud = AudioEnc(Mel(waveform))",
        "intuition": "Transforms activations along AUDIO STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_thinker": {
        "headline": "MiniCPM-o 2.6: Omni Thinker Core LLM (Time-Aligned M-RoPE)",
        "summary": "Unified Thinker Transformer fuses audio, video, and text with time-aligned TMRoPE and streams hidden states to both text and speech branches. Configured on MiniCPM-o 2.6 (D=3584).",
        "formula": "H_think = ThinkerLLM(Concat(Z_vis, Z_aud, E_txt))",
        "intuition": "Transforms activations along THINKER LLM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_talker": {
        "headline": "MiniCPM-o 2.6: Dual-AR Talker Codec Predictor (RVQ Audio Units)",
        "summary": "Generates discrete speech codec tokens across coarse semantic and fine acoustic codebooks concurrently with text output. Configured on MiniCPM-o 2.6 (D=3584).",
        "formula": "c_t = TalkerRVQ(CrossAttn(H_think))",
        "intuition": "Transforms activations along TALKER CODEC inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_wav": {
        "headline": "MiniCPM-o 2.6: Streaming DiT Flow / BigVGAN Token2Wav Synthesizer",
        "summary": "Converts generated speech codec codes into low-latency continuous spoken waveform in real time. Configured on MiniCPM-o 2.6 (D=3584).",
        "formula": "wav_out = StreamingVocoder(c_t)",
        "intuition": "Transforms activations along TOKEN2WAV inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      }
    }
  }
})
