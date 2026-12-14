import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "stabilityai/stable-audio-3-medium"
    ],
    "displayName": "Stable Audio 3 Medium",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "Stable Audio 3 Medium (stabilityai/stable-audio-3-medium) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 107,514 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stabilityai_stable_audio_3_medium_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "Stable Audio 3 Medium (stabilityai/stable-audio-3-medium) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 107,514 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Audio 3 Medium Live Walkthrough",
          "narration": "Traces Stable Audio 3 Medium across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_audio.spotlight",
          "title": "Stable Audio 3 Medium: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on Stable Audio 3 Medium (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "Stable Audio 3 Medium",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-audio-open-1.0"
    ],
    "displayName": "Stable Audio Open 1.0",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "Stable Audio Open 1.0 (stabilityai/stable-audio-open-1.0) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 22,407 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stabilityai_stable_audio_open_1_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "Stable Audio Open 1.0 (stabilityai/stable-audio-open-1.0) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 22,407 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Audio Open 1.0 Live Walkthrough",
          "narration": "Traces Stable Audio Open 1.0 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_audio.spotlight",
          "title": "Stable Audio Open 1.0: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on Stable Audio Open 1.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "Stable Audio Open 1.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stabilityai/stable-audio-open-small"
    ],
    "displayName": "Stable Audio Open Small",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "Stable Audio Open Small (stabilityai/stable-audio-open-small) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 20,182 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stabilityai_stable_audio_open_small_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "Stable Audio Open Small (stabilityai/stable-audio-open-small) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 20,182 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Audio Open Small Live Walkthrough",
          "narration": "Traces Stable Audio Open Small across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "stabilityai_stable_audio.spotlight",
          "title": "Stable Audio Open Small: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on Stable Audio Open Small (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "Stable Audio Open Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "suno/bark-small"
    ],
    "displayName": "bark-small",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "bark-small (suno/bark-small) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via BarkModel (4 architectural stages, multi-stage latent tensor pipeline; 16,619 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "suno_bark_small_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "bark-small (suno/bark-small) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via BarkModel (4 architectural stages, multi-stage latent tensor pipeline; 16,619 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "bark-small Live Walkthrough",
          "narration": "Traces bark-small across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "suno_bark_small_arch.spotlight",
          "title": "bark-small: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on bark-small (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "bark-small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "suno/bark"
    ],
    "displayName": "Bark",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Bark (suno/bark) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via BarkModel (4 architectural stages, multi-stage latent tensor pipeline; 11,905 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "suno_bark_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "Bark (suno/bark) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via BarkModel (4 architectural stages, multi-stage latent tensor pipeline; 11,905 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Bark Live Walkthrough",
          "narration": "Traces Bark across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "suno_bark_arch.spotlight",
          "title": "Bark: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Bark (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Bark",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "yl4579/StyleTTS2-LibriTTS"
    ],
    "displayName": "StyleTTS 2",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "StyleTTS 2 (yl4579/StyleTTS2-LibriTTS) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "yl4579_styletts2_libritts_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "StyleTTS 2 (yl4579/StyleTTS2-LibriTTS) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "StyleTTS 2 Live Walkthrough",
          "narration": "Traces StyleTTS 2 across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "yl4579_styletts2_libritt.spotlight",
          "title": "StyleTTS 2: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on StyleTTS 2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "StyleTTS 2",
          "importance": 3
        }
      }
    ]
  }
])
