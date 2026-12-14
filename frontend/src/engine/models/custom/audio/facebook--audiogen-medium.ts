import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/audiogen-medium",
  "archKey": "facebook_audiogen_medium_arch",
  "family": "audio",
  "subfamilyId": "audio.ar_codec_tts_music",
  "priority": "P3",
  "displayName": "AudioGen Medium",
  "paperOrFamily": "facebook - Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)",
  "summary": "AudioGen Medium (facebook/audiogen-medium) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 29,341 HF downloads).",
  "mechanisms": [
    "Autoregressive Codec TTS & Music backbone (ar_codec_tts_music)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Autoregressive Codec TTS & Music"
      }
    ],
    "rightCallouts": [
      {
        "title": "Autoregressive Codec TTS &",
        "detail": "Autoregressive Codec TTS &"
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
            "sublabel": "[B, T, D]",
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
            "sublabel": "[B, T, D]",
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
    "focusLabel": "AudioGen Medium Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "ctts_cond",
        "archetype": "vision_vit"
      },
      {
        "stageId": "ctts_xattn",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "ctts_ar",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "ctts_voc",
        "archetype": "flow_tts"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "AudioGen Medium Live Walkthrough",
    "focusSummary": "Traces AudioGen Medium across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ctts_cond": {
        "headline": "AudioGen Medium: Text Prompt & Reference Speaker Embedding + Delay Codecs",
        "summary": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on AudioGen Medium (multi-stage latent tensor pipeline).",
        "formula": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
        "intuition": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_xattn": {
        "headline": "AudioGen Medium: Optional Text / Audio Conditioning Cross-Attention Bridge",
        "summary": "Aligns acoustic generation frames dynamically with text syllables or music descriptions (T5/Qwen condition). Configured on AudioGen Medium (multi-stage latent tensor pipeline).",
        "formula": "H_cond = CrossAttn(Q=H_ar, K_V=Enc(PromptText))",
        "intuition": "Transforms activations along PROMPT XATTN inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_ar": {
        "headline": "AudioGen Medium: Autoregressive Delay-Pattern / MTP Codec Transformer LM",
        "summary": "Predicts next multi-codebook acoustic frame tuples step by step along temporal sequence T. Configured on AudioGen Medium (multi-stage latent tensor pipeline).",
        "formula": "logits_{t, q} = Linear_q(CausalLM_L(H_t))",
        "intuition": "Transforms activations along AR CODEC LM inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      },
      "ctts_voc": {
        "headline": "AudioGen Medium: Multi-Codebook Acoustic Codec -> Waveform Synthesizer",
        "summary": "Sums generated codebook tables and synthesizes high-fidelity speech or 32kHz/44.1kHz stereo music. Configured on AudioGen Medium (multi-stage latent tensor pipeline).",
        "formula": "wav = CodecDecode(c_{1:T, 1:Q})",
        "intuition": "Transforms activations along CODEC VOCODER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)."
      }
    }
  }
})
