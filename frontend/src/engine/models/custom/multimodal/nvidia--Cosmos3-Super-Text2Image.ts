import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/Cosmos3-Super-Text2Image",
  "archKey": "nvidia_cosmos3_super_text2image_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.thinker_talker_omni",
  "priority": "P5",
  "displayName": "NVIDIA Cosmos3-Super-Text2Image",
  "paperOrFamily": "nvidia - Thinker-Talker Omni Multimodal System (Qwen-Omni)",
  "summary": "NVIDIA Cosmos3-Super-Text2Image (nvidia/Cosmos3-Super-Text2Image) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Cosmos3ForConditionalGeneration (64 layers, D=5120; 1,892 HF downloads).",
  "mechanisms": [
    "Cosmos3ForConditionalGeneration backbone (cosmos3_omni)",
    "64 layers with D=5120, 64 heads",
    "Subfamily family grammar: Thinker-Talker Omni Multimodal System (Qwen-Omni)"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 25600,
    "vocab": 151936,
    "contextLength": 262144
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers / 64 heads (8 KV)",
        "detail": "D=5120 - Cosmos3ForConditionalGeneration"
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
            "sublabel": "D=5120",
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
    "focusLabel": "NVIDIA Cosmos3-Super-Text2Image Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "omni_vis",
        "archetype": "vision_vit",
        "headCount": 64
      },
      {
        "stageId": "omni_aud",
        "archetype": "mel_conformer",
        "headCount": 64
      },
      {
        "stageId": "omni_thinker",
        "archetype": "transformer_gqa",
        "headCount": 64
      },
      {
        "stageId": "omni_talker",
        "archetype": "rvq_codec",
        "headCount": 64
      },
      {
        "stageId": "omni_wav",
        "archetype": "flow_tts",
        "headCount": 64
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "NVIDIA Cosmos3-Super-Text2Image Live Walkthrough",
    "focusSummary": "Traces NVIDIA Cosmos3-Super-Text2Image across Thinker-Talker Omni Multimodal System (Qwen-Omni) (64 layers, D=5120).",
    "stageNarrations": {
      "omni_vis": {
        "headline": "NVIDIA Cosmos3-Super-Text2Image: NaViT / Dynamic Vision + Video Frame Encoder",
        "summary": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on NVIDIA Cosmos3-Super-Text2Image (D=5120).",
        "formula": "Z_vis = Merger(ViT(images_or_video))",
        "intuition": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_aud": {
        "headline": "NVIDIA Cosmos3-Super-Text2Image: Streaming Audio Front-End & Acoustic Stem",
        "summary": "Processes streaming microphone audio and ambient sounds into frame-aligned acoustic tokens. Configured on NVIDIA Cosmos3-Super-Text2Image (D=5120).",
        "formula": "Z_aud = AudioEnc(Mel(waveform))",
        "intuition": "Transforms activations along AUDIO STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_thinker": {
        "headline": "NVIDIA Cosmos3-Super-Text2Image: Omni Thinker Core LLM (Time-Aligned M-RoPE)",
        "summary": "Unified Thinker Transformer fuses audio, video, and text with time-aligned TMRoPE and streams hidden states to both text and speech branches. Configured on NVIDIA Cosmos3-Super-Text2Image (D=5120).",
        "formula": "H_think = ThinkerLLM(Concat(Z_vis, Z_aud, E_txt))",
        "intuition": "Transforms activations along THINKER LLM inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_talker": {
        "headline": "NVIDIA Cosmos3-Super-Text2Image: Dual-AR Talker Codec Predictor (RVQ Audio Units)",
        "summary": "Generates discrete speech codec tokens across coarse semantic and fine acoustic codebooks concurrently with text output. Configured on NVIDIA Cosmos3-Super-Text2Image (D=5120).",
        "formula": "c_t = TalkerRVQ(CrossAttn(H_think))",
        "intuition": "Transforms activations along TALKER CODEC inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      },
      "omni_wav": {
        "headline": "NVIDIA Cosmos3-Super-Text2Image: Streaming DiT Flow / BigVGAN Token2Wav Synthesizer",
        "summary": "Converts generated speech codec codes into low-latency continuous spoken waveform in real time. Configured on NVIDIA Cosmos3-Super-Text2Image (D=5120).",
        "formula": "wav_out = StreamingVocoder(c_t)",
        "intuition": "Transforms activations along TOKEN2WAV inside Thinker-Talker Omni Multimodal System (Qwen-Omni)."
      }
    }
  }
})
