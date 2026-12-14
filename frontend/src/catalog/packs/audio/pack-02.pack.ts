import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "coqui/XTTS-v2"
    ],
    "displayName": "XTTS v2",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "XTTS v2 (coqui/XTTS-v2) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 4,334,955 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "coqui_xtts_v2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "XTTS v2 (coqui/XTTS-v2) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 4,334,955 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "XTTS v2 Live Walkthrough",
          "narration": "Traces XTTS v2 across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "coqui_xtts_v2_arch.spotlight",
          "title": "XTTS v2: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on XTTS v2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "XTTS v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "cvssp/audioldm-m-full"
    ],
    "displayName": "AudioLDM",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "AudioLDM (cvssp/audioldm-m-full) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AudioLDMPipeline (12 layers, D=768; 383 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "cvssp_audioldm_m_full_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 514,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "AudioLDM (cvssp/audioldm-m-full) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AudioLDMPipeline (12 layers, D=768; 383 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AudioLDM Live Walkthrough",
          "narration": "Traces AudioLDM across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "cvssp_audioldm_m_full_ar.spotlight",
          "title": "AudioLDM: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on AudioLDM (D=768).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "AudioLDM",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "cvssp/audioldm-s-full-v2"
    ],
    "displayName": "audioldm-s-full-v2",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "audioldm-s-full-v2 (cvssp/audioldm-s-full-v2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AudioLDMPipeline (12 layers, D=768; 2,462 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "cvssp_audioldm_s_full_v2_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 514,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "audioldm-s-full-v2 (cvssp/audioldm-s-full-v2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AudioLDMPipeline (12 layers, D=768; 2,462 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "audioldm-s-full-v2 Live Walkthrough",
          "narration": "Traces audioldm-s-full-v2 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "cvssp_audioldm_s_full_v2.spotlight",
          "title": "audioldm-s-full-v2: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on audioldm-s-full-v2 (D=768).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "audioldm-s-full-v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "cvssp/audioldm2"
    ],
    "displayName": "AudioLDM 2",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "AudioLDM 2 (cvssp/audioldm2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AudioLDM2Pipeline (16 layers, D=768; 12,101 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "cvssp_audioldm2_arch",
      "hidden": 768,
      "layers": 16,
      "resolution": "256x256"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers",
        "tooltip": "AudioLDM 2 (cvssp/audioldm2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AudioLDM2Pipeline (16 layers, D=768; 12,101 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AudioLDM 2 Live Walkthrough",
          "narration": "Traces AudioLDM 2 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (16 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "cvssp_audioldm2_arch.spotlight",
          "title": "AudioLDM 2: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on AudioLDM 2 (D=768).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "AudioLDM 2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "declare-lab/tango2"
    ],
    "displayName": "Tango 2",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "Tango 2 (declare-lab/tango2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 69 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "declare_lab_tango2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "Tango 2 (declare-lab/tango2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 69 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Tango 2 Live Walkthrough",
          "narration": "Traces Tango 2 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "declare_lab_tango2_arch.spotlight",
          "title": "Tango 2: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on Tango 2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "Tango 2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "descript/dac_44khz"
    ],
    "displayName": "Descript Audio Codec (DAC)",
    "extendsSubFamily": "audio.neural_codec_rvq_fsq",
    "curatedSummary": "Descript Audio Codec (DAC) (descript/dac_44khz) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via DacModel (4 architectural stages, D=1024; 106,427 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "descript_dac_44khz_arch",
      "hidden": 1024
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Neural Audio Codec",
        "tooltip": "Descript Audio Codec (DAC) (descript/dac_44khz) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via DacModel (4 architectural stages, D=1024; 106,427 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Descript Audio Codec (DAC) Live Walkthrough",
          "narration": "Traces Descript Audio Codec (DAC) across Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) (4 architectural stages, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "descript_dac_44khz_arch.spotlight",
          "title": "Descript Audio Codec (DAC): Streaming Causal SEANet Conv1d + Snake/ELU Downsampler",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z = CausalSEANet_Enc(waveform_24kHz) [stride 2x4x5x6x8]",
          "narration": "Compresses 24kHz mono/stereo waveforms ~320x-1920x via nested dilated residual units and strided Conv1d bottlenecks. Configured on Descript Audio Codec (DAC) (D=1024).",
          "insightCallout": "Transforms activations along SEANET ENCODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec).",
          "contrastTag": "Descript Audio Codec (DA",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "distil-whisper/distil-large-v3"
    ],
    "displayName": "Distil-Whisper Large v3",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Distil-Whisper Large v3 (distil-whisper/distil-large-v3) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (32 layers, D=1280; 525,440 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "distil_whisper_distil_large_v3_arch",
      "hidden": 1280,
      "layers": 32,
      "heads": 20,
      "intermediate": 5120,
      "vocab": 51866
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 20 heads",
        "tooltip": "Distil-Whisper Large v3 (distil-whisper/distil-large-v3) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (32 layers, D=1280; 525,440 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Distil-Whisper Large v3 Live Walkthrough",
          "narration": "Traces Distil-Whisper Large v3 across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (32 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "distil_whisper_distil_la.spotlight",
          "title": "Distil-Whisper Large v3: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Distil-Whisper Large v3 (D=1280).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Distil-Whisper Large v3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "distil-whisper/distil-medium.en"
    ],
    "displayName": "Distil-Whisper Medium EN",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Distil-Whisper Medium EN (distil-whisper/distil-medium.en) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (24 layers, D=1024; 27,976 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "distil_whisper_distil_medium_en_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 51864
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Distil-Whisper Medium EN (distil-whisper/distil-medium.en) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (24 layers, D=1024; 27,976 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Distil-Whisper Medium EN Live Walkthrough",
          "narration": "Traces Distil-Whisper Medium EN across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "distil_whisper_distil_me.spotlight",
          "title": "Distil-Whisper Medium EN: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Distil-Whisper Medium EN (D=1024).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Distil-Whisper Medium EN",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ehcalabres/wav2vec2-lg-xlsr-en-speech-emotion-recognition"
    ],
    "displayName": "wav2vec2-lg-xlsr-en-speech-emotion-recognition",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "wav2vec2-lg-xlsr-en-speech-emotion-recognition (ehcalabres/wav2vec2-lg-xlsr-en-speech-emotion-recognition) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForSequenceClassification (24 layers, D=1024; 11,316 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ehcalabres_wav2vec2_lg_xlsr_en_speech_emotion_recognition_arch",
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
        "tooltip": "wav2vec2-lg-xlsr-en-speech-emotion-recognition (ehcalabres/wav2vec2-lg-xlsr-en-speech-emotion-recognition) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForSequenceClassification (24 layers, D=1024; 11,316 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "wav2vec2-lg-xlsr-en-speech-emotion-recognition Live Walkthrough",
          "narration": "Traces wav2vec2-lg-xlsr-en-speech-emotion-recognition across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ehcalabres_wav2vec2_lg_x.spotlight",
          "title": "wav2vec2-lg-xlsr-en-speech-emotion-recognition: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on wav2vec2-lg-xlsr-en-speech-emotion-recognition (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "wav2vec2-lg-xlsr-en-spee",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "espnet/owsm_v3.1_ebf"
    ],
    "displayName": "owsm_v3.1_ebf",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "owsm_v3.1_ebf (espnet/owsm_v3.1_ebf) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 87 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "espnet_owsm_v3_1_ebf_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "owsm_v3.1_ebf (espnet/owsm_v3.1_ebf) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 87 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "owsm_v3.1_ebf Live Walkthrough",
          "narration": "Traces owsm_v3.1_ebf across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "espnet_owsm_v3_1_ebf_arc.spotlight",
          "title": "owsm_v3.1_ebf: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on owsm_v3.1_ebf (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "owsm_v3.1_ebf",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/audiogen-medium"
    ],
    "displayName": "AudioGen Medium",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "AudioGen Medium (facebook/audiogen-medium) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 29,341 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_audiogen_medium_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "AudioGen Medium (facebook/audiogen-medium) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 29,341 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AudioGen Medium Live Walkthrough",
          "narration": "Traces AudioGen Medium across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_audiogen_medium.spotlight",
          "title": "AudioGen Medium: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on AudioGen Medium (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "AudioGen Medium",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/encodec_24khz"
    ],
    "displayName": "EnCodec 24kHz",
    "extendsSubFamily": "audio.neural_codec_rvq_fsq",
    "curatedSummary": "EnCodec 24kHz (facebook/encodec_24khz) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via EncodecModel (4 architectural stages, D=128; 40,860 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_encodec_24khz_arch",
      "hidden": 128
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Neural Audio Codec",
        "tooltip": "EnCodec 24kHz (facebook/encodec_24khz) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via EncodecModel (4 architectural stages, D=128; 40,860 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "EnCodec 24kHz Live Walkthrough",
          "narration": "Traces EnCodec 24kHz across Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) (4 architectural stages, D=128)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_encodec_24khz_a.spotlight",
          "title": "EnCodec 24kHz: Streaming Causal SEANet Conv1d + Snake/ELU Downsampler",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z = CausalSEANet_Enc(waveform_24kHz) [stride 2x4x5x6x8]",
          "narration": "Compresses 24kHz mono/stereo waveforms ~320x-1920x via nested dilated residual units and strided Conv1d bottlenecks. Configured on EnCodec 24kHz (D=128).",
          "insightCallout": "Transforms activations along SEANET ENCODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec).",
          "contrastTag": "EnCodec 24kHz",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/fastspeech2-en-ljspeech"
    ],
    "displayName": "FastSpeech 2",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "FastSpeech 2 (facebook/fastspeech2-en-ljspeech) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 832 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "facebook_fastspeech2_en_ljspeech_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "FastSpeech 2 (facebook/fastspeech2-en-ljspeech) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 832 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FastSpeech 2 Live Walkthrough",
          "narration": "Traces FastSpeech 2 across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_fastspeech2_en_.spotlight",
          "title": "FastSpeech 2: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on FastSpeech 2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "FastSpeech 2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/hubert-large-ll60k"
    ],
    "displayName": "HuBERT Large",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "HuBERT Large (facebook/hubert-large-ll60k) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via HubertModel (24 layers, D=1024; 195,437 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_hubert_large_ll60k_arch",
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
        "tooltip": "HuBERT Large (facebook/hubert-large-ll60k) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via HubertModel (24 layers, D=1024; 195,437 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HuBERT Large Live Walkthrough",
          "narration": "Traces HuBERT Large across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_hubert_large_ll.spotlight",
          "title": "HuBERT Large: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on HuBERT Large (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "HuBERT Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/hubert-large-ls960-ft"
    ],
    "displayName": "HuBERT Large LS960",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "HuBERT Large LS960 (facebook/hubert-large-ls960-ft) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via HubertForCTC (24 layers, D=1024; 68,086 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_hubert_large_ls960_ft_arch",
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
        "tooltip": "HuBERT Large LS960 (facebook/hubert-large-ls960-ft) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via HubertForCTC (24 layers, D=1024; 68,086 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HuBERT Large LS960 Live Walkthrough",
          "narration": "Traces HuBERT Large LS960 across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_hubert_large_ls.spotlight",
          "title": "HuBERT Large LS960: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on HuBERT Large LS960 (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "HuBERT Large LS960",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/jasco-chords-drums-400M"
    ],
    "displayName": "JASCO",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "JASCO (facebook/jasco-chords-drums-400M) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "facebook_jasco_chords_drums_400m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "JASCO (facebook/jasco-chords-drums-400M) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "JASCO Live Walkthrough",
          "narration": "Traces JASCO across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_jasco_chords_dr.spotlight",
          "title": "JASCO: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on JASCO (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "JASCO",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/magnet-medium-10secs"
    ],
    "displayName": "MAGNeT",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "MAGNeT (facebook/magnet-medium-10secs) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 96 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "facebook_magnet_medium_10secs_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "MAGNeT (facebook/magnet-medium-10secs) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 96 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MAGNeT Live Walkthrough",
          "narration": "Traces MAGNeT across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_magnet_medium_1.spotlight",
          "title": "MAGNeT: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on MAGNeT (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "MAGNeT",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/mms-1b-all"
    ],
    "displayName": "MMS 1B All",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "MMS 1B All (facebook/mms-1b-all) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (48 layers, D=1280; 312,530 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_mms_1b_all_arch",
      "hidden": 1280,
      "layers": 48,
      "heads": 16,
      "intermediate": 5120,
      "vocab": 154
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "48 layers / 16 heads",
        "tooltip": "MMS 1B All (facebook/mms-1b-all) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (48 layers, D=1280; 312,530 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MMS 1B All Live Walkthrough",
          "narration": "Traces MMS 1B All across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (48 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_mms_1b_all_arch.spotlight",
          "title": "MMS 1B All: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on MMS 1B All (D=1280).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "MMS 1B All",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/mms-300m"
    ],
    "displayName": "mms-300m",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "mms-300m (facebook/mms-300m) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForPreTraining (24 layers, D=1024; 10,418 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_mms_300m_arch",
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
        "tooltip": "mms-300m (facebook/mms-300m) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForPreTraining (24 layers, D=1024; 10,418 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "mms-300m Live Walkthrough",
          "narration": "Traces mms-300m across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_mms_300m_arch.spotlight",
          "title": "mms-300m: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on mms-300m (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "mms-300m",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/mms-tts-eng"
    ],
    "displayName": "VITS",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "VITS (facebook/mms-tts-eng) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via VitsModel (6 layers, D=192; 55,074 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_mms_tts_eng_arch",
      "hidden": 192,
      "layers": 6,
      "heads": 2,
      "intermediate": 768,
      "vocab": 38
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 2 heads",
        "tooltip": "VITS (facebook/mms-tts-eng) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via VitsModel (6 layers, D=192; 55,074 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "VITS Live Walkthrough",
          "narration": "Traces VITS across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (6 layers, D=192)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_mms_tts_eng_arc.spotlight",
          "title": "VITS: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on VITS (D=192).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "VITS",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/mms-tts-hin"
    ],
    "displayName": "MMS TTS Hindi",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "MMS TTS Hindi (facebook/mms-tts-hin) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via VitsModel (6 layers, D=192; 10,623 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_mms_tts_hin_arch",
      "hidden": 192,
      "layers": 6,
      "heads": 2,
      "intermediate": 768,
      "vocab": 72
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 2 heads",
        "tooltip": "MMS TTS Hindi (facebook/mms-tts-hin) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via VitsModel (6 layers, D=192; 10,623 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MMS TTS Hindi Live Walkthrough",
          "narration": "Traces MMS TTS Hindi across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (6 layers, D=192)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_mms_tts_hin_arc.spotlight",
          "title": "MMS TTS Hindi: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on MMS TTS Hindi (D=192).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "MMS TTS Hindi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/musicgen-large"
    ],
    "displayName": "MusicGen Large",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "MusicGen Large (facebook/musicgen-large) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via MusicgenForConditionalGeneration (12 layers, D=128; 3,086 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_musicgen_large_arch",
      "hidden": 128,
      "layers": 12,
      "heads": 12,
      "vocab": 32128,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "MusicGen Large (facebook/musicgen-large) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via MusicgenForConditionalGeneration (12 layers, D=128; 3,086 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MusicGen Large Live Walkthrough",
          "narration": "Traces MusicGen Large across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (12 layers, D=128)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_musicgen_large_.spotlight",
          "title": "MusicGen Large: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on MusicGen Large (D=128).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "MusicGen Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/musicgen-medium"
    ],
    "displayName": "MusicGen Medium",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "MusicGen Medium (facebook/musicgen-medium) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via MusicgenForConditionalGeneration (12 layers, D=128; 2,022,078 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebook_musicgen_medium_arch",
      "hidden": 128,
      "layers": 12,
      "heads": 12,
      "vocab": 32128,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "MusicGen Medium (facebook/musicgen-medium) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via MusicgenForConditionalGeneration (12 layers, D=128; 2,022,078 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MusicGen Medium Live Walkthrough",
          "narration": "Traces MusicGen Medium across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (12 layers, D=128)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_musicgen_medium.spotlight",
          "title": "MusicGen Medium: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on MusicGen Medium (D=128).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "MusicGen Medium",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/musicgen-melody"
    ],
    "displayName": "MusicGen Melody",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "MusicGen Melody (facebook/musicgen-melody) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via MusicgenMelodyForConditionalGeneration (12 layers, D=128; 6,879 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_musicgen_melody_arch",
      "hidden": 128,
      "layers": 12,
      "heads": 12,
      "vocab": 32128,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "MusicGen Melody (facebook/musicgen-melody) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via MusicgenMelodyForConditionalGeneration (12 layers, D=128; 6,879 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MusicGen Melody Live Walkthrough",
          "narration": "Traces MusicGen Melody across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (12 layers, D=128)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_musicgen_melody.spotlight",
          "title": "MusicGen Melody: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on MusicGen Melody (D=128).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "MusicGen Melody",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/musicgen-small"
    ],
    "displayName": "MusicGen Small",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "MusicGen Small (facebook/musicgen-small) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via MusicgenForConditionalGeneration (12 layers, D=128; 109,593 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_musicgen_small_arch",
      "hidden": 128,
      "layers": 12,
      "heads": 12,
      "vocab": 32128,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "MusicGen Small (facebook/musicgen-small) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via MusicgenForConditionalGeneration (12 layers, D=128; 109,593 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MusicGen Small Live Walkthrough",
          "narration": "Traces MusicGen Small across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (12 layers, D=128)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_musicgen_small_.spotlight",
          "title": "MusicGen Small: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on MusicGen Small (D=128).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "MusicGen Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/wav2vec2-base-960h"
    ],
    "displayName": "wav2vec 2.0 Base",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "wav2vec 2.0 Base (facebook/wav2vec2-base-960h) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (12 layers, D=768; 1,333,834 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebook_wav2vec2_base_960h_arch",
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
        "tooltip": "wav2vec 2.0 Base (facebook/wav2vec2-base-960h) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (12 layers, D=768; 1,333,834 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "wav2vec 2.0 Base Live Walkthrough",
          "narration": "Traces wav2vec 2.0 Base across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_wav2vec2_base_9.spotlight",
          "title": "wav2vec 2.0 Base: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on wav2vec 2.0 Base (D=768).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "wav2vec 2.0 Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/wav2vec2-large-960h-lv60-self"
    ],
    "displayName": "wav2vec2-large-960h-lv60-self",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "wav2vec2-large-960h-lv60-self (facebook/wav2vec2-large-960h-lv60-self) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (24 layers, D=1024; 435,727 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_wav2vec2_large_960h_lv60_self_arch",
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
        "tooltip": "wav2vec2-large-960h-lv60-self (facebook/wav2vec2-large-960h-lv60-self) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (24 layers, D=1024; 435,727 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "wav2vec2-large-960h-lv60-self Live Walkthrough",
          "narration": "Traces wav2vec2-large-960h-lv60-self across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_wav2vec2_large_.spotlight",
          "title": "wav2vec2-large-960h-lv60-self: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on wav2vec2-large-960h-lv60-self (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "wav2vec2-large-960h-lv60",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/wav2vec2-large-960h"
    ],
    "displayName": "wav2vec 2.0 Large 960h",
    "extendsSubFamily": "audio.waveform_ssl_encoder",
    "curatedSummary": "wav2vec 2.0 Large 960h (facebook/wav2vec2-large-960h) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (24 layers, D=1024; 64,034 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_wav2vec2_large_960h_arch",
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
        "tooltip": "wav2vec 2.0 Large 960h (facebook/wav2vec2-large-960h) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (24 layers, D=1024; 64,034 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "wav2vec 2.0 Large 960h Live Walkthrough",
          "narration": "Traces wav2vec 2.0 Large 960h across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_wav2vec2_large_.spotlight",
          "title": "wav2vec 2.0 Large 960h: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
          "narration": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on wav2vec 2.0 Large 960h (D=1024).",
          "insightCallout": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT).",
          "contrastTag": "wav2vec 2.0 Large 960h",
          "importance": 3
        }
      }
    ]
  }
])
