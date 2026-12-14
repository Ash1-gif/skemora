import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "parler-tts/parler-tts-large-v1",
  "archKey": "parler_tts_parler_tts_large_v1_arch",
  "family": "audio",
  "subfamilyId": "audio.ar_codec_tts_music",
  "priority": "P4",
  "displayName": "Parler-TTS",
  "paperOrFamily": "parler-tts - Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)",
  "summary": "Parler-TTS (parler-tts/parler-tts-large-v1) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via ParlerTTSForConditionalGeneration (24 layers, D=2048; 6,012 HF downloads).",
  "mechanisms": [
    "ParlerTTSForConditionalGeneration backbone (parler_tts)",
    "24 layers with D=2048, 32 heads",
    "Subfamily family grammar: Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 32,
    "vocab": 32128,
    "contextLength": 512
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "512 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 32 heads",
        "detail": "D=2048 - ParlerTTSForConditionalGeneration"
      }
    ],
    "stageOverrides": {
      "ctts_xattn": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Optional Text / Audio Conditioning Cross-Attention Bridge",
            "sublabel": "D=2048",
            "kind": "cross_attn",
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
      },
      "ctts_ar": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Autoregressive Delay-Pattern / MTP Codec Transformer LM",
            "sublabel": "D=2048",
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
    "focusLabel": "Parler-TTS Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "ctts_cond",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "ctts_xattn",
        "archetype": "cross_attn_cond",
        "headCount": 32
      },
      {
        "stageId": "ctts_ar",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "ctts_voc",
        "archetype": "flow_tts",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Parler-TTS Live Walkthrough",
    "focusSummary": "Traces Parler-TTS across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (24 layers, D=2048).",
    "stageNarrations": {
      "ctts_cond": {
        "headline": "Parler-TTS: Text Prompt & Reference Speaker Embedding + Delay Codecs",
        "summary": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Parler-TTS (D=2048).",
        "formula": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
        "intuition": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_xattn": {
        "headline": "Parler-TTS: Optional Text / Audio Conditioning Cross-Attention Bridge",
        "summary": "Aligns acoustic generation frames dynamically with text syllables or music descriptions (T5/Qwen condition). Configured on Parler-TTS (D=2048).",
        "formula": "H_cond = CrossAttn(Q=H_ar, K_V=Enc(PromptText))",
        "intuition": "Transforms activations along PROMPT XATTN inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_ar": {
        "headline": "Parler-TTS: Autoregressive Delay-Pattern / MTP Codec Transformer LM",
        "summary": "Predicts next multi-codebook acoustic frame tuples step by step along temporal sequence T. Configured on Parler-TTS (D=2048).",
        "formula": "logits_{t, q} = Linear_q(CausalLM_L(H_t))",
        "intuition": "Transforms activations along AR CODEC LM inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_voc": {
        "headline": "Parler-TTS: Multi-Codebook Acoustic Codec -> Waveform Synthesizer",
        "summary": "Sums generated codebook tables and synthesizes high-fidelity speech or 32kHz/44.1kHz stereo music. Configured on Parler-TTS (D=2048).",
        "formula": "wav = CodecDecode(c_{1:T, 1:Q})",
        "intuition": "Transforms activations along CODEC VOCODER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      }
    }
  }
})
