import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "m-a-p/YuE2-3B",
  "archKey": "m_a_p_yue2_3b_arch",
  "family": "audio",
  "subfamilyId": "audio.ar_codec_tts_music",
  "priority": "P3",
  "displayName": "YuE2 3B",
  "paperOrFamily": "m-a-p - Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)",
  "summary": "YuE2 3B (m-a-p/YuE2-3B) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via YuE2ForCausalLM (28 layers, D=2048; 17,927 HF downloads).",
  "mechanisms": [
    "YuE2ForCausalLM backbone (yue2)",
    "28 layers with D=2048, 16 heads",
    "Subfamily family grammar: Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 28,
    "heads": 16,
    "kvHeads": 8,
    "intermediate": 6144,
    "vocab": 184704,
    "contextLength": 24576
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "24,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 16 heads (8 KV)",
        "detail": "D=2048 - YuE2ForCausalLM"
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
    "focusLabel": "YuE2 3B Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "ctts_cond",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "ctts_xattn",
        "archetype": "cross_attn_cond",
        "headCount": 16
      },
      {
        "stageId": "ctts_ar",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "ctts_voc",
        "archetype": "flow_tts",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "YuE2 3B Live Walkthrough",
    "focusSummary": "Traces YuE2 3B across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (28 layers, D=2048).",
    "stageNarrations": {
      "ctts_cond": {
        "headline": "YuE2 3B: Text Prompt & Reference Speaker Embedding + Delay Codecs",
        "summary": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on YuE2 3B (D=2048).",
        "formula": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
        "intuition": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_xattn": {
        "headline": "YuE2 3B: Optional Text / Audio Conditioning Cross-Attention Bridge",
        "summary": "Aligns acoustic generation frames dynamically with text syllables or music descriptions (T5/Qwen condition). Configured on YuE2 3B (D=2048).",
        "formula": "H_cond = CrossAttn(Q=H_ar, K_V=Enc(PromptText))",
        "intuition": "Transforms activations along PROMPT XATTN inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_ar": {
        "headline": "YuE2 3B: Autoregressive Delay-Pattern / MTP Codec Transformer LM",
        "summary": "Predicts next multi-codebook acoustic frame tuples step by step along temporal sequence T. Configured on YuE2 3B (D=2048).",
        "formula": "logits_{t, q} = Linear_q(CausalLM_L(H_t))",
        "intuition": "Transforms activations along AR CODEC LM inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_voc": {
        "headline": "YuE2 3B: Multi-Codebook Acoustic Codec -> Waveform Synthesizer",
        "summary": "Sums generated codebook tables and synthesizes high-fidelity speech or 32kHz/44.1kHz stereo music. Configured on YuE2 3B (D=2048).",
        "formula": "wav = CodecDecode(c_{1:T, 1:Q})",
        "intuition": "Transforms activations along CODEC VOCODER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      }
    }
  }
})
