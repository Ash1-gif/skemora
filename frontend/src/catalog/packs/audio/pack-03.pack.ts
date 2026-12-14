import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "facebook/wav2vec2-large-xlsr-53"
    ],
    "displayName": "XLSR-53 Large",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "XLSR-53 Large (facebook/wav2vec2-large-xlsr-53) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForPreTraining (24 layers, D=1024; 100,816 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_wav2vec2_large_xlsr_53_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 32
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "XLSR-53 Large (facebook/wav2vec2-large-xlsr-53) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForPreTraining (24 layers, D=1024; 100,816 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "XLSR-53 Large Live Walkthrough",
          "narration": "Traces XLSR-53 Large across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_wav2vec2_large_.spotlight",
          "title": "XLSR-53 Large: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on XLSR-53 Large (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "XLSR-53 Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "fishaudio/fish-speech-1.5"
    ],
    "displayName": "Fish Speech 1.5",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Fish Speech 1.5 (fishaudio/fish-speech-1.5) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (24 layers, D=1024; 6,917 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "fishaudio_fish_speech_1_5_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 102048,
      "contextLength": 8192
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Fish Speech 1.5 (fishaudio/fish-speech-1.5) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (24 layers, D=1024; 6,917 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Fish Speech 1.5 Live Walkthrough",
          "narration": "Traces Fish Speech 1.5 across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fishaudio_fish_speech_1_.spotlight",
          "title": "Fish Speech 1.5: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Fish Speech 1.5 (D=1024).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Fish Speech 1.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "fishaudio/openaudio-s1-mini"
    ],
    "displayName": "openaudio-s1-mini",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "openaudio-s1-mini (fishaudio/openaudio-s1-mini) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 2,660 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "fishaudio_openaudio_s1_mini_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "openaudio-s1-mini (fishaudio/openaudio-s1-mini) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 2,660 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "openaudio-s1-mini Live Walkthrough",
          "narration": "Traces openaudio-s1-mini across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fishaudio_openaudio_s1_m.spotlight",
          "title": "openaudio-s1-mini: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on openaudio-s1-mini (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "openaudio-s1-mini",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "funasr/paraformer-zh"
    ],
    "displayName": "FunASR Paraformer",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "FunASR Paraformer (funasr/paraformer-zh) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 4,536 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "funasr_paraformer_zh_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio Encoder-Decoder ASR",
        "tooltip": "FunASR Paraformer (funasr/paraformer-zh) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 4,536 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FunASR Paraformer Live Walkthrough",
          "narration": "Traces FunASR Paraformer across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "funasr_paraformer_zh_arc.spotlight",
          "title": "FunASR Paraformer: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on FunASR Paraformer (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "FunASR Paraformer",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/magenta-realtime-2"
    ],
    "displayName": "Magenta Realtime 2",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "Magenta Realtime 2 (google/magenta-realtime-2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 42,166 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_magenta_realtime_2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "Magenta Realtime 2 (google/magenta-realtime-2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 42,166 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Magenta Realtime 2 Live Walkthrough",
          "narration": "Traces Magenta Realtime 2 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_magenta_realtime_.spotlight",
          "title": "Magenta Realtime 2: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on Magenta Realtime 2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "Magenta Realtime 2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/magenta-realtime-3"
    ],
    "displayName": "Magenta Realtime 3",
    "extendsSubFamily": "audio.enhancement_separation",
    "curatedSummary": "Magenta Realtime 3 (google/magenta-realtime-3) implements Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer) via Hybrid Time-Freq Audio Source (4 architectural stages, multi-stage latent tensor pipeline; 14,969 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_magenta_realtime_3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Hybrid Time-Freq Audio",
        "tooltip": "Magenta Realtime 3 (google/magenta-realtime-3) implements Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer) via Hybrid Time-Freq Audio Source (4 architectural stages, multi-stage latent tensor pipeline; 14,969 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Magenta Realtime 3 Live Walkthrough",
          "narration": "Traces Magenta Realtime 3 across Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_magenta_realtime_.spotlight",
          "title": "Magenta Realtime 3: Time-Domain Waveform U-Net Conv Branch (Phase Preserved)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_t = TimeEncoder_UNet(raw_mix)",
          "narration": "Encodes raw time-domain pressure samples directly without discarding fine phase transients. Configured on Magenta Realtime 3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along WAVEFORM U-NET inside Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer).",
          "contrastTag": "Magenta Realtime 3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "gradium/phonon-40m-en"
    ],
    "displayName": "Phonon 40M English",
    "extendsSubFamily": "audio.conversational_speech_ar",
    "curatedSummary": "Phonon 40M English (gradium/phonon-40m-en) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via GradiumPhononTTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 15,680 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "gradium_phonon_40m_en_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Backbone + Depth Dual-AR",
        "tooltip": "Phonon 40M English (gradium/phonon-40m-en) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via GradiumPhononTTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 15,680 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Phonon 40M English Live Walkthrough",
          "narration": "Traces Phonon 40M English across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "gradium_phonon_40m_en_ar.spotlight",
          "title": "Phonon 40M English: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
          "narration": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on Phonon 40M English (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi).",
          "contrastTag": "Phonon 40M English",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "gradium/phonon-40m-multilingual"
    ],
    "displayName": "Phonon 40M Multilingual",
    "extendsSubFamily": "audio.conversational_speech_ar",
    "curatedSummary": "Phonon 40M Multilingual (gradium/phonon-40m-multilingual) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via GradiumPhononTTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 25,473 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "gradium_phonon_40m_multilingual_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Backbone + Depth Dual-AR",
        "tooltip": "Phonon 40M Multilingual (gradium/phonon-40m-multilingual) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via GradiumPhononTTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 25,473 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Phonon 40M Multilingual Live Walkthrough",
          "narration": "Traces Phonon 40M Multilingual across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "gradium_phonon_40m_multi.spotlight",
          "title": "Phonon 40M Multilingual: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
          "narration": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on Phonon 40M Multilingual (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi).",
          "contrastTag": "Phonon 40M Multilingual",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "hexgrad/Kokoro-82M"
    ],
    "displayName": "Kokoro 82M",
    "extendsSubFamily": "audio.neural_vocoder",
    "curatedSummary": "Kokoro 82M (hexgrad/Kokoro-82M) implements Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) via Neural Vocoder & (3 layers, D=512; 14,090,918 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "hexgrad_kokoro_82m_arch",
      "hidden": 512,
      "layers": 3
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3 layers",
        "tooltip": "Kokoro 82M (hexgrad/Kokoro-82M) implements Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) via Neural Vocoder & (3 layers, D=512; 14,090,918 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Kokoro 82M Live Walkthrough",
          "narration": "Traces Kokoro 82M across Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) (3 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hexgrad_kokoro_82m_arch.spotlight",
          "title": "Kokoro 82M: Acoustic / Style / PLBERT Duration Conditioning Pre-Net",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = StyleAdaIN(DurationAlignedPhonemes_or_Mel, s_style)",
          "narration": "Prepares aligned Mel frames or StyleTTS/Kokoro linguistic-prosodic features modulated by speaker style vectors. Configured on Kokoro 82M (D=512).",
          "insightCallout": "Transforms activations along STYLE + MEL COND inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN).",
          "contrastTag": "Kokoro 82M",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "hkchengrex/MMAudio"
    ],
    "displayName": "MMAudio",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "MMAudio (hkchengrex/MMAudio) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "hkchengrex_mmaudio_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "MMAudio (hkchengrex/MMAudio) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MMAudio Live Walkthrough",
          "narration": "Traces MMAudio across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hkchengrex_mmaudio_arch.spotlight",
          "title": "MMAudio: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on MMAudio (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "MMAudio",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "inworld/voice-isolator"
    ],
    "displayName": "Inworld Voice Isolator",
    "extendsSubFamily": "audio.enhancement_separation",
    "curatedSummary": "Inworld Voice Isolator (inworld/voice-isolator) implements Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer) via Hybrid Time-Freq Audio Source (4 architectural stages, multi-stage latent tensor pipeline; 78,857 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "inworld_voice_isolator_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Hybrid Time-Freq Audio",
        "tooltip": "Inworld Voice Isolator (inworld/voice-isolator) implements Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer) via Hybrid Time-Freq Audio Source (4 architectural stages, multi-stage latent tensor pipeline; 78,857 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Inworld Voice Isolator Live Walkthrough",
          "narration": "Traces Inworld Voice Isolator across Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "inworld_voice_isolator_a.spotlight",
          "title": "Inworld Voice Isolator: Time-Domain Waveform U-Net Conv Branch (Phase Preserved)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_t = TimeEncoder_UNet(raw_mix)",
          "narration": "Encodes raw time-domain pressure samples directly without discarding fine phase transients. Configured on Inworld Voice Isolator (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along WAVEFORM U-NET inside Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer).",
          "contrastTag": "Inworld Voice Isolator",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "jbetker/tortoise-tts-v2"
    ],
    "displayName": "Tortoise-TTS",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Tortoise-TTS (jbetker/tortoise-tts-v2) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "jbetker_tortoise_tts_v2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "Tortoise-TTS (jbetker/tortoise-tts-v2) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Tortoise-TTS Live Walkthrough",
          "narration": "Traces Tortoise-TTS across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "jbetker_tortoise_tts_v2_.spotlight",
          "title": "Tortoise-TTS: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Tortoise-TTS (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Tortoise-TTS",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "jonatasgrosman/wav2vec2-large-xlsr-53-english"
    ],
    "displayName": "Wav2Vec2 XLSR-53 English",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "Wav2Vec2 XLSR-53 English (jonatasgrosman/wav2vec2-large-xlsr-53-english) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (24 layers, D=1024; 117,083 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "jonatasgrosman_wav2vec2_large_xlsr_53_english_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 33
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Wav2Vec2 XLSR-53 English (jonatasgrosman/wav2vec2-large-xlsr-53-english) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (24 layers, D=1024; 117,083 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wav2Vec2 XLSR-53 English Live Walkthrough",
          "narration": "Traces Wav2Vec2 XLSR-53 English across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "jonatasgrosman_wav2vec2_.spotlight",
          "title": "Wav2Vec2 XLSR-53 English: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on Wav2Vec2 XLSR-53 English (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "Wav2Vec2 XLSR-53 English",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "kyutai/mimi"
    ],
    "displayName": "Mimi Audio Codec",
    "extendsSubFamily": "audio.neural_codec_rvq_fsq",
    "curatedSummary": "Mimi Audio Codec (kyutai/mimi) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via MimiModel (8 layers, D=512; 245,393 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "kyutai_mimi_arch",
      "hidden": 512,
      "layers": 8,
      "heads": 8,
      "kvHeads": 8,
      "intermediate": 2048,
      "contextLength": 8000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "8 layers / 8 heads (8 KV)",
        "tooltip": "Mimi Audio Codec (kyutai/mimi) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via MimiModel (8 layers, D=512; 245,393 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Mimi Audio Codec Live Walkthrough",
          "narration": "Traces Mimi Audio Codec across Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) (8 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kyutai_mimi_arch.spotlight",
          "title": "Mimi Audio Codec: Streaming Causal SEANet Conv1d + Snake/ELU Downsampler",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z = CausalSEANet_Enc(waveform_24kHz) [stride 2x4x5x6x8]",
          "narration": "Compresses 24kHz mono/stereo waveforms ~320x-1920x via nested dilated residual units and strided Conv1d bottlenecks. Configured on Mimi Audio Codec (D=512).",
          "insightCallout": "Transforms activations along SEANET ENCODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec).",
          "contrastTag": "Mimi Audio Codec",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "kyutai/moshiko-pytorch-bf16"
    ],
    "displayName": "Kyutai Moshi",
    "extendsSubFamily": "audio.conversational_speech_ar",
    "curatedSummary": "Kyutai Moshi (kyutai/moshiko-pytorch-bf16) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via Backbone + Depth Dual-AR Speech (4 architectural stages, multi-stage latent tensor pipeline; 290,579 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "kyutai_moshiko_pytorch_bf16_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Backbone + Depth Dual-AR",
        "tooltip": "Kyutai Moshi (kyutai/moshiko-pytorch-bf16) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via Backbone + Depth Dual-AR Speech (4 architectural stages, multi-stage latent tensor pipeline; 290,579 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Kyutai Moshi Live Walkthrough",
          "narration": "Traces Kyutai Moshi across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kyutai_moshiko_pytorch_b.spotlight",
          "title": "Kyutai Moshi: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
          "narration": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on Kyutai Moshi (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi).",
          "contrastTag": "Kyutai Moshi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "kyutai/stt-2.6b-en"
    ],
    "displayName": "Kyutai STT 2.6B",
    "extendsSubFamily": "audio.conversational_speech_ar",
    "curatedSummary": "Kyutai STT 2.6B (kyutai/stt-2.6b-en) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via Backbone + Depth Dual-AR Speech (48 layers, D=2048; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "kyutai_stt_2_6b_en_arch",
      "hidden": 2048,
      "layers": 48,
      "heads": 32
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "48 layers / 32 heads",
        "tooltip": "Kyutai STT 2.6B (kyutai/stt-2.6b-en) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via Backbone + Depth Dual-AR Speech (48 layers, D=2048; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Kyutai STT 2.6B Live Walkthrough",
          "narration": "Traces Kyutai STT 2.6B across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (48 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kyutai_stt_2_6b_en_arch.spotlight",
          "title": "Kyutai STT 2.6B: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
          "narration": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on Kyutai STT 2.6B (D=2048).",
          "insightCallout": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi).",
          "contrastTag": "Kyutai STT 2.6B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "kyutai/tts-1.6b-en_fr"
    ],
    "displayName": "tts-1.6b-en_fr",
    "extendsSubFamily": "audio.conversational_speech_ar",
    "curatedSummary": "tts-1.6b-en_fr (kyutai/tts-1.6b-en_fr) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via Backbone + Depth Dual-AR Speech (16 layers, D=2048; 106,745 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "kyutai_tts_1_6b_en_fr_arch",
      "hidden": 2048,
      "layers": 16,
      "heads": 16
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers / 16 heads",
        "tooltip": "tts-1.6b-en_fr (kyutai/tts-1.6b-en_fr) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via Backbone + Depth Dual-AR Speech (16 layers, D=2048; 106,745 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "tts-1.6b-en_fr Live Walkthrough",
          "narration": "Traces tts-1.6b-en_fr across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (16 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kyutai_tts_1_6b_en_fr_ar.spotlight",
          "title": "tts-1.6b-en_fr: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
          "narration": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on tts-1.6b-en_fr (D=2048).",
          "insightCallout": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi).",
          "contrastTag": "tts-1.6b-en_fr",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "m-a-p/YuE2-3B"
    ],
    "displayName": "YuE2 3B",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "YuE2 3B (m-a-p/YuE2-3B) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via YuE2ForCausalLM (28 layers, D=2048; 17,927 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "m_a_p_yue2_3b_arch",
      "hidden": 2048,
      "layers": 28,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 6144,
      "vocab": 184704,
      "contextLength": 24576
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 16 heads (8 KV)",
        "tooltip": "YuE2 3B (m-a-p/YuE2-3B) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via YuE2ForCausalLM (28 layers, D=2048; 17,927 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YuE2 3B Live Walkthrough",
          "narration": "Traces YuE2 3B across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (28 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "m_a_p_yue2_3b_arch.spotlight",
          "title": "YuE2 3B: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on YuE2 3B (D=2048).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "YuE2 3B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/OmniParser-v2.0"
    ],
    "displayName": "OmniParser-v2.0",
    "extendsSubFamily": "audio.speech_emotion_prosody",
    "curatedSummary": "OmniParser-v2.0 (microsoft/OmniParser-v2.0) implements Speech Emotion & Global Style Token Prosody Encoder (SER / GST) via Speech Emotion & Global Style (4 architectural stages, multi-stage latent tensor pipeline; 3,829 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_omniparser_v2_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Speech Emotion & Global",
        "tooltip": "OmniParser-v2.0 (microsoft/OmniParser-v2.0) implements Speech Emotion & Global Style Token Prosody Encoder (SER / GST) via Speech Emotion & Global Style (4 architectural stages, multi-stage latent tensor pipeline; 3,829 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OmniParser-v2.0 Live Walkthrough",
          "narration": "Traces OmniParser-v2.0 across Speech Emotion & Global Style Token Prosody Encoder (SER / GST) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_omniparser_v2_.spotlight",
          "title": "OmniParser-v2.0: Log-Mel Spectrogram & Low-Level Acoustic Frame Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "S = LogMel_Norm(utterance_wav)",
          "narration": "Captures spectral energy slopes, pitch contours, jitter, and micro-pauses carrying emotional affect. Configured on OmniParser-v2.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROSODY MEL STEM inside Speech Emotion & Global Style Token Prosody Encoder (SER / GST).",
          "contrastTag": "OmniParser-v2.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/VibeVoice-1.5B"
    ],
    "displayName": "VibeVoice 1.5B",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "VibeVoice 1.5B (microsoft/VibeVoice-1.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via VibeVoiceForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 48,110 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_vibevoice_1_5b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "VibeVoice 1.5B (microsoft/VibeVoice-1.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via VibeVoiceForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 48,110 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "VibeVoice 1.5B Live Walkthrough",
          "narration": "Traces VibeVoice 1.5B across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_vibevoice_1_5b.spotlight",
          "title": "VibeVoice 1.5B: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on VibeVoice 1.5B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "VibeVoice 1.5B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/speecht5_asr"
    ],
    "displayName": "SpeechT5 ASR",
    "extendsSubFamily": "audio.speech_unified_prepost",
    "curatedSummary": "SpeechT5 ASR (microsoft/speecht5_asr) implements Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5) via SpeechT5ForSpeechToText (12 layers, D=768; 2,379 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_speecht5_asr_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 81
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "SpeechT5 ASR (microsoft/speecht5_asr) implements Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5) via SpeechT5ForSpeechToText (12 layers, D=768; 2,379 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SpeechT5 ASR Live Walkthrough",
          "narration": "Traces SpeechT5 ASR across Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_speecht5_asr_a.spotlight",
          "title": "SpeechT5 ASR: Modality-Specific Speech/Text Pre-Nets + X-Vector Speaker Proj",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_in = SpeechPreNet(Mel) or TextPreNet(toks) + SpeakerXVect(xvec)",
          "narration": "Selects interchangeable acoustic or text input pre-nets and injects 512-d speaker x-vector embeddings for voice-preserving tasks. Configured on SpeechT5 ASR (D=768).",
          "insightCallout": "Transforms activations along SPEECH/TEXT PRE-NET inside Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5).",
          "contrastTag": "SpeechT5 ASR",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/speecht5_tts"
    ],
    "displayName": "SpeechT5",
    "extendsSubFamily": "audio.speech_unified_prepost",
    "curatedSummary": "SpeechT5 (microsoft/speecht5_tts) implements Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5) via SpeechT5ForTextToSpeech (12 layers, D=768; 459,612 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_speecht5_tts_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 81
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "SpeechT5 (microsoft/speecht5_tts) implements Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5) via SpeechT5ForTextToSpeech (12 layers, D=768; 459,612 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SpeechT5 Live Walkthrough",
          "narration": "Traces SpeechT5 across Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_speecht5_tts_a.spotlight",
          "title": "SpeechT5: Modality-Specific Speech/Text Pre-Nets + X-Vector Speaker Proj",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_in = SpeechPreNet(Mel) or TextPreNet(toks) + SpeakerXVect(xvec)",
          "narration": "Selects interchangeable acoustic or text input pre-nets and injects 512-d speaker x-vector embeddings for voice-preserving tasks. Configured on SpeechT5 (D=768).",
          "insightCallout": "Transforms activations along SPEECH/TEXT PRE-NET inside Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5).",
          "contrastTag": "SpeechT5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/wavlm-base-plus"
    ],
    "displayName": "WavLM Base+",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "WavLM Base+ (microsoft/wavlm-base-plus) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via WavLMModel (12 layers, D=768; 583,201 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_wavlm_base_plus_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 32
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "WavLM Base+ (microsoft/wavlm-base-plus) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via WavLMModel (12 layers, D=768; 583,201 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "WavLM Base+ Live Walkthrough",
          "narration": "Traces WavLM Base+ across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_wavlm_base_plu.spotlight",
          "title": "WavLM Base+: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on WavLM Base+ (D=768).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "WavLM Base+",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/wavlm-large"
    ],
    "displayName": "Wav2Vec2 / HuBERT / WavLM (Audio SSL)",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "Wav2Vec2 / HuBERT / WavLM (Audio SSL) (microsoft/wavlm-large) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via WavLMModel (24 layers, D=1024; 3,880,197 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "microsoft_wavlm_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 32
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Wav2Vec2 / HuBERT / WavLM (Audio SSL) (microsoft/wavlm-large) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via WavLMModel (24 layers, D=1024; 3,880,197 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wav2Vec2 / HuBERT / WavLM (Audio SSL) Live Walkthrough",
          "narration": "Traces Wav2Vec2 / HuBERT / WavLM (Audio SSL) across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_wavlm_large_ar.spotlight",
          "title": "Wav2Vec2 / HuBERT / WavLM (Audio SSL): 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on Wav2Vec2 / HuBERT / WavLM (Audio SSL) (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "Wav2Vec2 / HuBERT / WavL",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "myshell-ai/MeloTTS-English"
    ],
    "displayName": "MeloTTS",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "MeloTTS (myshell-ai/MeloTTS-English) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 127,341 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "myshell_ai_melotts_english_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "MeloTTS (myshell-ai/MeloTTS-English) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 127,341 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MeloTTS Live Walkthrough",
          "narration": "Traces MeloTTS across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "myshell_ai_melotts_engli.spotlight",
          "title": "MeloTTS: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on MeloTTS (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "MeloTTS",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "myshell-ai/OpenVoiceV2"
    ],
    "displayName": "OpenVoice v2",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "OpenVoice v2 (myshell-ai/OpenVoiceV2) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "myshell_ai_openvoicev2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "OpenVoice v2 (myshell-ai/OpenVoiceV2) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OpenVoice v2 Live Walkthrough",
          "narration": "Traces OpenVoice v2 across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "myshell_ai_openvoicev2_a.spotlight",
          "title": "OpenVoice v2: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on OpenVoice v2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "OpenVoice v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nari-labs/Dia-1.6B"
    ],
    "displayName": "Dia 1.6B",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "Dia 1.6B (nari-labs/Dia-1.6B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 4,221 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nari_labs_dia_1_6b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "Dia 1.6B (nari-labs/Dia-1.6B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 4,221 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Dia 1.6B Live Walkthrough",
          "narration": "Traces Dia 1.6B across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nari_labs_dia_1_6b_arch.spotlight",
          "title": "Dia 1.6B: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on Dia 1.6B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "Dia 1.6B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "neuphonic/neucodec"
    ],
    "displayName": "NeuCodec",
    "extendsSubFamily": "audio.neural_codec_rvq_fsq",
    "curatedSummary": "NeuCodec (neuphonic/neucodec) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via NeuCodecModel (4 architectural stages, multi-stage latent tensor pipeline; 59,097 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "neuphonic_neucodec_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Neural Audio Codec",
        "tooltip": "NeuCodec (neuphonic/neucodec) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via NeuCodecModel (4 architectural stages, multi-stage latent tensor pipeline; 59,097 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NeuCodec Live Walkthrough",
          "narration": "Traces NeuCodec across Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "neuphonic_neucodec_arch.spotlight",
          "title": "NeuCodec: Streaming Causal SEANet Conv1d + Snake/ELU Downsampler",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z = CausalSEANet_Enc(waveform_24kHz) [stride 2x4x5x6x8]",
          "narration": "Compresses 24kHz mono/stereo waveforms ~320x-1920x via nested dilated residual units and strided Conv1d bottlenecks. Configured on NeuCodec (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SEANET ENCODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec).",
          "contrastTag": "NeuCodec",
          "importance": 3
        }
      }
    ]
  }
])
