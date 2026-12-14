import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/personaplex-7b-v1",
  "archKey": "nvidia_personaplex_7b_v1_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.thinker_talker_omni",
  "priority": "P2",
  "displayName": "PersonaPlex 7B v1",
  "paperOrFamily": "nvidia - Thinker-Talker Omni Multimodal System (Qwen-Omni)",
  "summary": "PersonaPlex 7B v1 (nvidia/personaplex-7b-v1) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Thinker-Talker Omni Multimodal (5 architectural stages, multi-stage latent tensor pipeline; 327,578 HF downloads).",
  "mechanisms": [
    "Thinker-Talker Omni Multimodal backbone (personaplex)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Thinker-Talker Omni Multimodal System (Qwen-Omni)"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Thinker-Talker Omni Multimodal"
      }
    ],
    "rightCallouts": [
      {
        "title": "Thinker-Talker Omni",
        "detail": "Thinker-Talker Omni Multimodal"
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
            "sublabel": "[B, S_omni, D]",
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
    "focusLabel": "PersonaPlex 7B v1 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "omni_vis",
        "archetype": "vision_vit"
      },
      {
        "stageId": "omni_aud",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "omni_thinker",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "omni_talker",
        "archetype": "rvq_codec"
      },
      {
        "stageId": "omni_wav",
        "archetype": "flow_tts"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "PersonaPlex 7B v1 Live Walkthrough",
    "focusSummary": "Traces PersonaPlex 7B v1 across Thinker-Talker Omni Multimodal System (Qwen-Omni) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "omni_vis": {
        "headline": "PersonaPlex 7B v1: NaViT / Dynamic Vision + Video Frame Encoder",
        "summary": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on PersonaPlex 7B v1 (multi-stage latent tensor pipeline).",
        "formula": "Z_vis = Merger(ViT(images_or_video))",
        "intuition": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_aud": {
        "headline": "PersonaPlex 7B v1: Streaming Audio Front-End & Acoustic Stem",
        "summary": "Processes streaming microphone audio and ambient sounds into frame-aligned acoustic tokens. Configured on PersonaPlex 7B v1 (multi-stage latent tensor pipeline).",
        "formula": "Z_aud = AudioEnc(Mel(waveform))",
        "intuition": "Transforms activations along AUDIO STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_thinker": {
        "headline": "PersonaPlex 7B v1: Omni Thinker Core LLM (Time-Aligned M-RoPE)",
        "summary": "Unified Thinker Transformer fuses audio, video, and text with time-aligned TMRoPE and streams hidden states to both text and speech branches. Configured on PersonaPlex 7B v1 (multi-stage latent tensor pipeline).",
        "formula": "H_think = ThinkerLLM(Concat(Z_vis, Z_aud, E_txt))",
        "intuition": "Transforms activations along THINKER LLM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_talker": {
        "headline": "PersonaPlex 7B v1: Dual-AR Talker Codec Predictor (RVQ Audio Units)",
        "summary": "Generates discrete speech codec tokens across coarse semantic and fine acoustic codebooks concurrently with text output. Configured on PersonaPlex 7B v1 (multi-stage latent tensor pipeline).",
        "formula": "c_t = TalkerRVQ(CrossAttn(H_think))",
        "intuition": "Transforms activations along TALKER CODEC inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_wav": {
        "headline": "PersonaPlex 7B v1: Streaming DiT Flow / BigVGAN Token2Wav Synthesizer",
        "summary": "Converts generated speech codec codes into low-latency continuous spoken waveform in real time. Configured on PersonaPlex 7B v1 (multi-stage latent tensor pipeline).",
        "formula": "wav_out = StreamingVocoder(c_t)",
        "intuition": "Transforms activations along TOKEN2WAV inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      }
    }
  }
})
