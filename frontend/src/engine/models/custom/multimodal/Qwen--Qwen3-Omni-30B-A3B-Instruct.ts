import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-Omni-30B-A3B-Instruct",
  "archKey": "qwen_qwen3_omni_30b_a3b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.thinker_talker_omni",
  "priority": "P2",
  "displayName": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker)",
  "paperOrFamily": "Qwen - Thinker-Talker Omni Multimodal System (Qwen-Omni)",
  "summary": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (Qwen/Qwen3-Omni-30B-A3B-Instruct) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Qwen3OmniMoeForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 285,054 HF downloads).",
  "mechanisms": [
    "Qwen3OmniMoeForConditionalGeneration backbone (qwen3_omni_moe)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Thinker-Talker Omni Multimodal System (Qwen-Omni)"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Qwen3OmniMoeForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Thinker-Talker Omni",
        "detail": "Qwen3OmniMoeForConditionalGene"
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
    "focusLabel": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) Tensor Flow",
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
    "tourTitle": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) across Thinker-Talker Omni Multimodal System (Qwen-Omni) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "omni_vis": {
        "headline": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker): NaViT / Dynamic Vision + Video Frame Encoder",
        "summary": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (multi-stage latent tensor pipeline).",
        "formula": "Z_vis = Merger(ViT(images_or_video))",
        "intuition": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_aud": {
        "headline": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker): Streaming Audio Front-End & Acoustic Stem",
        "summary": "Processes streaming microphone audio and ambient sounds into frame-aligned acoustic tokens. Configured on Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (multi-stage latent tensor pipeline).",
        "formula": "Z_aud = AudioEnc(Mel(waveform))",
        "intuition": "Transforms activations along AUDIO STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_thinker": {
        "headline": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker): Omni Thinker Core LLM (Time-Aligned M-RoPE)",
        "summary": "Unified Thinker Transformer fuses audio, video, and text with time-aligned TMRoPE and streams hidden states to both text and speech branches. Configured on Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (multi-stage latent tensor pipeline).",
        "formula": "H_think = ThinkerLLM(Concat(Z_vis, Z_aud, E_txt))",
        "intuition": "Transforms activations along THINKER LLM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_talker": {
        "headline": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker): Dual-AR Talker Codec Predictor (RVQ Audio Units)",
        "summary": "Generates discrete speech codec tokens across coarse semantic and fine acoustic codebooks concurrently with text output. Configured on Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (multi-stage latent tensor pipeline).",
        "formula": "c_t = TalkerRVQ(CrossAttn(H_think))",
        "intuition": "Transforms activations along TALKER CODEC inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_wav": {
        "headline": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker): Streaming DiT Flow / BigVGAN Token2Wav Synthesizer",
        "summary": "Converts generated speech codec codes into low-latency continuous spoken waveform in real time. Configured on Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (multi-stage latent tensor pipeline).",
        "formula": "wav_out = StreamingVocoder(c_t)",
        "intuition": "Transforms activations along TOKEN2WAV inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      }
    }
  }
})
