import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "nvidia/Nemotron-4-340B-Instruct"
    ],
    "displayName": "Nemotron-4 340B",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "Nemotron-4 340B (nvidia/Nemotron-4-340B-Instruct) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 526 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_nemotron_4_340b_instruct_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "Nemotron-4 340B (nvidia/Nemotron-4-340B-Instruct) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 526 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nemotron-4 340B Live Walkthrough",
          "narration": "Traces Nemotron-4 340B across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nemotron_4_340b_i.spotlight",
          "title": "Nemotron-4 340B: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on Nemotron-4 340B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "Nemotron-4 340B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/bigvgan_v2_24khz_100band_256x"
    ],
    "displayName": "BigVGAN v2",
    "extendsSubFamily": "audio.neural_vocoder",
    "curatedSummary": "BigVGAN v2 (nvidia/bigvgan_v2_24khz_100band_256x) implements Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) via Neural Vocoder & (4 architectural stages, multi-stage latent tensor pipeline; 31,312 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_bigvgan_v2_24khz_100band_256x_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Neural Vocoder &",
        "tooltip": "BigVGAN v2 (nvidia/bigvgan_v2_24khz_100band_256x) implements Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) via Neural Vocoder & (4 architectural stages, multi-stage latent tensor pipeline; 31,312 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BigVGAN v2 Live Walkthrough",
          "narration": "Traces BigVGAN v2 across Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_bigvgan_v2_24khz_.spotlight",
          "title": "BigVGAN v2: Acoustic / Style / PLBERT Duration Conditioning Pre-Net",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = StyleAdaIN(DurationAlignedPhonemes_or_Mel, s_style)",
          "narration": "Prepares aligned Mel frames or StyleTTS/Kokoro linguistic-prosodic features modulated by speaker style vectors. Configured on BigVGAN v2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along STYLE + MEL COND inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN).",
          "contrastTag": "BigVGAN v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/canary-1b-v2"
    ],
    "displayName": "Nvidia Canary 1B v2 / Nemotron ASR",
    "extendsSubFamily": "audio.fastconformer_aed",
    "curatedSummary": "Nvidia Canary 1B v2 / Nemotron ASR (nvidia/canary-1b-v2) implements FastConformer Attention Encoder-Decoder (Canary) via CanaryForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 242,933 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_canary_1b_v2_arch",
      "vocab": 16384
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer Attention",
        "tooltip": "Nvidia Canary 1B v2 / Nemotron ASR (nvidia/canary-1b-v2) implements FastConformer Attention Encoder-Decoder (Canary) via CanaryForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 242,933 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nvidia Canary 1B v2 / Nemotron ASR Live Walkthrough",
          "narration": "Traces Nvidia Canary 1B v2 / Nemotron ASR across FastConformer Attention Encoder-Decoder (Canary) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_canary_1b_v2_arch.spotlight",
          "title": "Nvidia Canary 1B v2 / Nemotron ASR: 8x Depthwise FastConformer Subsampling + Task/Lang Prompts",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwConv2d_8x(LogMel) + RelPos",
          "narration": "Compresses 10ms Mel frames 8x into compact acoustic vectors while preserving phoneme boundaries. Configured on Nvidia Canary 1B v2 / Nemotron ASR (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer Attention Encoder-Decoder (Canary).",
          "contrastTag": "Nvidia Canary 1B v2 / Ne",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/canary-1b"
    ],
    "displayName": "NVIDIA Canary 1B",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "NVIDIA Canary 1B (nvidia/canary-1b) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 1,586 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_canary_1b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "NVIDIA Canary 1B (nvidia/canary-1b) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 1,586 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA Canary 1B Live Walkthrough",
          "narration": "Traces NVIDIA Canary 1B across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_canary_1b_arch.spotlight",
          "title": "NVIDIA Canary 1B: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on NVIDIA Canary 1B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "NVIDIA Canary 1B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/canary-qwen-2.5b"
    ],
    "displayName": "canary-qwen-2.5b",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "canary-qwen-2.5b (nvidia/canary-qwen-2.5b) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 25,543 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_canary_qwen_2_5b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "canary-qwen-2.5b (nvidia/canary-qwen-2.5b) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 25,543 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "canary-qwen-2.5b Live Walkthrough",
          "narration": "Traces canary-qwen-2.5b across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_canary_qwen_2_5b_.spotlight",
          "title": "canary-qwen-2.5b: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on canary-qwen-2.5b (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "canary-qwen-2.5b",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/nemotron-speech-streaming-en-0.6b"
    ],
    "displayName": "NVIDIA Nemotron Speech Streaming 0.6B",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "NVIDIA Nemotron Speech Streaming 0.6B (nvidia/nemotron-speech-streaming-en-0.6b) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via NemotronAsrStreamingForRNNT (4 architectural stages, multi-stage latent tensor pipeline; 75,844 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_nemotron_speech_streaming_en_0_6b_arch",
      "vocab": 1025
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "NVIDIA Nemotron Speech Streaming 0.6B (nvidia/nemotron-speech-streaming-en-0.6b) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via NemotronAsrStreamingForRNNT (4 architectural stages, multi-stage latent tensor pipeline; 75,844 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA Nemotron Speech Streaming 0.6B Live Walkthrough",
          "narration": "Traces NVIDIA Nemotron Speech Streaming 0.6B across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nemotron_speech_s.spotlight",
          "title": "NVIDIA Nemotron Speech Streaming 0.6B: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on NVIDIA Nemotron Speech Streaming 0.6B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "NVIDIA Nemotron Speech S",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/parakeet-ctc-1.1b"
    ],
    "displayName": "parakeet-ctc-1.1b",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "parakeet-ctc-1.1b (nvidia/parakeet-ctc-1.1b) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via ParakeetForCTC (4 architectural stages, multi-stage latent tensor pipeline; 40,993 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_parakeet_ctc_1_1b_arch",
      "vocab": 1025
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "parakeet-ctc-1.1b (nvidia/parakeet-ctc-1.1b) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via ParakeetForCTC (4 architectural stages, multi-stage latent tensor pipeline; 40,993 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "parakeet-ctc-1.1b Live Walkthrough",
          "narration": "Traces parakeet-ctc-1.1b across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_parakeet_ctc_1_1b.spotlight",
          "title": "parakeet-ctc-1.1b: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on parakeet-ctc-1.1b (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "parakeet-ctc-1.1b",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/parakeet-tdt-0.6b-v2"
    ],
    "displayName": "NVIDIA Parakeet TDT 0.6B v2",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "NVIDIA Parakeet TDT 0.6B v2 (nvidia/parakeet-tdt-0.6b-v2) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 122,900 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_parakeet_tdt_0_6b_v2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "NVIDIA Parakeet TDT 0.6B v2 (nvidia/parakeet-tdt-0.6b-v2) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 122,900 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA Parakeet TDT 0.6B v2 Live Walkthrough",
          "narration": "Traces NVIDIA Parakeet TDT 0.6B v2 across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_parakeet_tdt_0_6b.spotlight",
          "title": "NVIDIA Parakeet TDT 0.6B v2: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on NVIDIA Parakeet TDT 0.6B v2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "NVIDIA Parakeet TDT 0.6B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/parakeet-tdt-0.6b-v3"
    ],
    "displayName": "NVIDIA Parakeet TDT 0.6B v3",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "NVIDIA Parakeet TDT 0.6B v3 (nvidia/parakeet-tdt-0.6b-v3) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via ParakeetForTDT (4 architectural stages, multi-stage latent tensor pipeline; 548,785 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_parakeet_tdt_0_6b_v3_arch",
      "vocab": 8193
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "NVIDIA Parakeet TDT 0.6B v3 (nvidia/parakeet-tdt-0.6b-v3) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via ParakeetForTDT (4 architectural stages, multi-stage latent tensor pipeline; 548,785 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA Parakeet TDT 0.6B v3 Live Walkthrough",
          "narration": "Traces NVIDIA Parakeet TDT 0.6B v3 across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_parakeet_tdt_0_6b.spotlight",
          "title": "NVIDIA Parakeet TDT 0.6B v3: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on NVIDIA Parakeet TDT 0.6B v3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "NVIDIA Parakeet TDT 0.6B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/whisper-base"
    ],
    "displayName": "Whisper Base",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Whisper Base (openai/whisper-base) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (6 layers, D=512; 4,976,781 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "openai_whisper_base_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 51865
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 8 heads",
        "tooltip": "Whisper Base (openai/whisper-base) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (6 layers, D=512; 4,976,781 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Whisper Base Live Walkthrough",
          "narration": "Traces Whisper Base across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (6 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_whisper_base_arch.spotlight",
          "title": "Whisper Base: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Whisper Base (D=512).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Whisper Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/whisper-large-v2"
    ],
    "displayName": "whisper-large-v2",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "whisper-large-v2 (openai/whisper-large-v2) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (32 layers, D=1280; 98,433 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "openai_whisper_large_v2_arch",
      "hidden": 1280,
      "layers": 32,
      "heads": 20,
      "intermediate": 5120,
      "vocab": 51865
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 20 heads",
        "tooltip": "whisper-large-v2 (openai/whisper-large-v2) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (32 layers, D=1280; 98,433 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "whisper-large-v2 Live Walkthrough",
          "narration": "Traces whisper-large-v2 across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (32 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_whisper_large_v2_.spotlight",
          "title": "whisper-large-v2: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on whisper-large-v2 (D=1280).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "whisper-large-v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/whisper-large-v3-turbo"
    ],
    "displayName": "Whisper Large v3 Turbo",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Whisper Large v3 Turbo (openai/whisper-large-v3-turbo) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (32 layers, D=1280; 4,435,386 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "openai_whisper_large_v3_turbo_arch",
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
        "tooltip": "Whisper Large v3 Turbo (openai/whisper-large-v3-turbo) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (32 layers, D=1280; 4,435,386 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Whisper Large v3 Turbo Live Walkthrough",
          "narration": "Traces Whisper Large v3 Turbo across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (32 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_whisper_large_v3_.spotlight",
          "title": "Whisper Large v3 Turbo: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Whisper Large v3 Turbo (D=1280).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Whisper Large v3 Turbo",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/whisper-large-v3"
    ],
    "displayName": "Whisper Large v3",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Whisper Large-v3 converts 128-bin log-Mel spectrograms through 2 strided Conv1d stems and 32 bidirectional encoder Transformer blocks (D=1280, 20 heads), then autoregressively decodes multilingual tokens + timestamps via cross-attention.",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "openai_whisper_large_v3_arch",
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
        "badge": "32 Enc + 32 Dec Layers",
        "tooltip": "Whisper Large-v3 converts 128-bin log-Mel spectrograms through 2 strided Conv1d stems and 32 bidirectional encoder Transformer blocks (D=1280, 20 heads), then autoregressively decodes multilingual tokens + timestamps via cross-attention."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Whisper Large v3 Live Walkthrough",
          "narration": "Traces Whisper Large v3 across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (32 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_whisper_large_v3_.spotlight",
          "title": "Whisper Large v3: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Whisper Large v3 (D=1280).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Whisper Large v3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/whisper-medium"
    ],
    "displayName": "Whisper Medium",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Whisper Medium (openai/whisper-medium) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (24 layers, D=1024; 220,470 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "openai_whisper_medium_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 51865
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Whisper Medium (openai/whisper-medium) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (24 layers, D=1024; 220,470 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Whisper Medium Live Walkthrough",
          "narration": "Traces Whisper Medium across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_whisper_medium_ar.spotlight",
          "title": "Whisper Medium: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Whisper Medium (D=1024).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Whisper Medium",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/whisper-small"
    ],
    "displayName": "Whisper Small",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Whisper Small (openai/whisper-small) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (12 layers, D=768; 5,459,060 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "openai_whisper_small_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 51865
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Whisper Small (openai/whisper-small) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (12 layers, D=768; 5,459,060 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Whisper Small Live Walkthrough",
          "narration": "Traces Whisper Small across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_whisper_small_arc.spotlight",
          "title": "Whisper Small: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Whisper Small (D=768).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Whisper Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/whisper-tiny"
    ],
    "displayName": "Whisper Tiny",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Whisper Tiny (openai/whisper-tiny) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (4 layers, D=384; 1,157,950 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "openai_whisper_tiny_arch",
      "hidden": 384,
      "layers": 4,
      "heads": 6,
      "intermediate": 1536,
      "vocab": 51865
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "4 layers / 6 heads",
        "tooltip": "Whisper Tiny (openai/whisper-tiny) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (4 layers, D=384; 1,157,950 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Whisper Tiny Live Walkthrough",
          "narration": "Traces Whisper Tiny across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (4 layers, D=384)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_whisper_tiny_arch.spotlight",
          "title": "Whisper Tiny: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Whisper Tiny (D=384).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Whisper Tiny",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openbmb/VoxCPM2"
    ],
    "displayName": "VoxCPM2 / Fish-Speech S2-Pro",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "VoxCPM2 / Fish-Speech S2-Pro (openbmb/VoxCPM2) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 1,251,429 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "openbmb_voxcpm2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "VoxCPM2 / Fish-Speech S2-Pro (openbmb/VoxCPM2) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 1,251,429 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "VoxCPM2 / Fish-Speech S2-Pro Live Walkthrough",
          "narration": "Traces VoxCPM2 / Fish-Speech S2-Pro across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openbmb_voxcpm2_arch.spotlight",
          "title": "VoxCPM2 / Fish-Speech S2-Pro: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on VoxCPM2 / Fish-Speech S2-Pro (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "VoxCPM2 / Fish-Speech S2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "parler-tts/parler-tts-large-v1"
    ],
    "displayName": "Parler-TTS",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Parler-TTS (parler-tts/parler-tts-large-v1) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via ParlerTTSForConditionalGeneration (24 layers, D=2048; 6,012 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "parler_tts_parler_tts_large_v1_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 32,
      "vocab": 32128,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 32 heads",
        "tooltip": "Parler-TTS (parler-tts/parler-tts-large-v1) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via ParlerTTSForConditionalGeneration (24 layers, D=2048; 6,012 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Parler-TTS Live Walkthrough",
          "narration": "Traces Parler-TTS across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (24 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "parler_tts_parler_tts_la.spotlight",
          "title": "Parler-TTS: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Parler-TTS (D=2048).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Parler-TTS",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "parler-tts/parler-tts-mini-v1"
    ],
    "displayName": "Parler TTS Mini v1",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Parler TTS Mini v1 (parler-tts/parler-tts-mini-v1) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via ParlerTTSForConditionalGeneration (24 layers, D=1024; 23,834 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "parler_tts_parler_tts_mini_v1_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "vocab": 32128,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Parler TTS Mini v1 (parler-tts/parler-tts-mini-v1) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via ParlerTTSForConditionalGeneration (24 layers, D=1024; 23,834 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Parler TTS Mini v1 Live Walkthrough",
          "narration": "Traces Parler TTS Mini v1 across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "parler_tts_parler_tts_mi.spotlight",
          "title": "Parler TTS Mini v1: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Parler TTS Mini v1 (D=1024).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Parler TTS Mini v1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "pyannote/segmentation-3.0"
    ],
    "displayName": "segmentation-3.0",
    "extendsSubFamily": "audio.speaker_diarization_vad",
    "curatedSummary": "segmentation-3.0 (pyannote/segmentation-3.0) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 3,984,253 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "pyannote_segmentation_3_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "SincNet / ECAPA-TDNN Speaker",
        "tooltip": "segmentation-3.0 (pyannote/segmentation-3.0) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 3,984,253 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "segmentation-3.0 Live Walkthrough",
          "narration": "Traces segmentation-3.0 across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "pyannote_segmentation_3_.spotlight",
          "title": "segmentation-3.0: Parametric SincNet Filterbank / FBank Waveform Front-End",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
          "narration": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on segmentation-3.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker).",
          "contrastTag": "segmentation-3.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "pyannote/speaker-diarization-3.1"
    ],
    "displayName": "pyannote Speaker Diarization 3.1",
    "extendsSubFamily": "audio.speaker_diarization_vad",
    "curatedSummary": "pyannote Speaker Diarization 3.1 (pyannote/speaker-diarization-3.1) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 5,636,009 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "pyannote_speaker_diarization_3_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "SincNet / ECAPA-TDNN Speaker",
        "tooltip": "pyannote Speaker Diarization 3.1 (pyannote/speaker-diarization-3.1) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 5,636,009 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "pyannote Speaker Diarization 3.1 Live Walkthrough",
          "narration": "Traces pyannote Speaker Diarization 3.1 across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "pyannote_speaker_diariza.spotlight",
          "title": "pyannote Speaker Diarization 3.1: Parametric SincNet Filterbank / FBank Waveform Front-End",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
          "narration": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on pyannote Speaker Diarization 3.1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker).",
          "contrastTag": "pyannote Speaker Diariza",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "pyannote/speaker-diarization-community-1"
    ],
    "displayName": "pyannote Speaker Diarization Community 1",
    "extendsSubFamily": "audio.speaker_diarization_vad",
    "curatedSummary": "pyannote Speaker Diarization Community 1 (pyannote/speaker-diarization-community-1) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 4,849,767 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "pyannote_speaker_diarization_community_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "SincNet / ECAPA-TDNN Speaker",
        "tooltip": "pyannote Speaker Diarization Community 1 (pyannote/speaker-diarization-community-1) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 4,849,767 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "pyannote Speaker Diarization Community 1 Live Walkthrough",
          "narration": "Traces pyannote Speaker Diarization Community 1 across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "pyannote_speaker_diariza.spotlight",
          "title": "pyannote Speaker Diarization Community 1: Parametric SincNet Filterbank / FBank Waveform Front-End",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
          "narration": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on pyannote Speaker Diarization Community 1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker).",
          "contrastTag": "pyannote Speaker Diariza",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "pyannote/wespeaker-voxceleb-resnet34-LM"
    ],
    "displayName": "wespeaker-voxceleb-resnet34-LM",
    "extendsSubFamily": "audio.speaker_diarization_vad",
    "curatedSummary": "wespeaker-voxceleb-resnet34-LM (pyannote/wespeaker-voxceleb-resnet34-LM) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 4,656,357 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "pyannote_wespeaker_voxceleb_resnet34_lm_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "SincNet / ECAPA-TDNN Speaker",
        "tooltip": "wespeaker-voxceleb-resnet34-LM (pyannote/wespeaker-voxceleb-resnet34-LM) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 4,656,357 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "wespeaker-voxceleb-resnet34-LM Live Walkthrough",
          "narration": "Traces wespeaker-voxceleb-resnet34-LM across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "pyannote_wespeaker_voxce.spotlight",
          "title": "wespeaker-voxceleb-resnet34-LM: Parametric SincNet Filterbank / FBank Waveform Front-End",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
          "narration": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on wespeaker-voxceleb-resnet34-LM (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker).",
          "contrastTag": "wespeaker-voxceleb-resne",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "rhasspy/piper-voices"
    ],
    "displayName": "Piper TTS",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Piper TTS (rhasspy/piper-voices) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "rhasspy_piper_voices_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "Piper TTS (rhasspy/piper-voices) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Piper TTS Live Walkthrough",
          "narration": "Traces Piper TTS across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "rhasspy_piper_voices_arc.spotlight",
          "title": "Piper TTS: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Piper TTS (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Piper TTS",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "sesame/csm-1b"
    ],
    "displayName": "Sesame CSM-1B",
    "extendsSubFamily": "audio.conversational_speech_ar",
    "curatedSummary": "Sesame CSM-1B (sesame/csm-1b) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via CsmForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 4,588 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "sesame_csm_1b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Backbone + Depth Dual-AR",
        "tooltip": "Sesame CSM-1B (sesame/csm-1b) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via CsmForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 4,588 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Sesame CSM-1B Live Walkthrough",
          "narration": "Traces Sesame CSM-1B across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "sesame_csm_1b_arch.spotlight",
          "title": "Sesame CSM-1B: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
          "narration": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on Sesame CSM-1B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi).",
          "contrastTag": "Sesame CSM-1B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "speechbrain/asr-crdnn-rnnlm-librispeech"
    ],
    "displayName": "SpeechBrain",
    "extendsSubFamily": "audio.speaker_diarization_vad",
    "curatedSummary": "SpeechBrain (speechbrain/asr-crdnn-rnnlm-librispeech) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 527 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "speechbrain_asr_crdnn_rnnlm_librispeech_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "SincNet / ECAPA-TDNN Speaker",
        "tooltip": "SpeechBrain (speechbrain/asr-crdnn-rnnlm-librispeech) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 527 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SpeechBrain Live Walkthrough",
          "narration": "Traces SpeechBrain across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "speechbrain_asr_crdnn_rn.spotlight",
          "title": "SpeechBrain: Parametric SincNet Filterbank / FBank Waveform Front-End",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
          "narration": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on SpeechBrain (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker).",
          "contrastTag": "SpeechBrain",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "speechbrain/spkrec-ecapa-voxceleb"
    ],
    "displayName": "spkrec-ecapa-voxceleb",
    "extendsSubFamily": "audio.speaker_diarization_vad",
    "curatedSummary": "spkrec-ecapa-voxceleb (speechbrain/spkrec-ecapa-voxceleb) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 3,250,211 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "speechbrain_spkrec_ecapa_voxceleb_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "SincNet / ECAPA-TDNN Speaker",
        "tooltip": "spkrec-ecapa-voxceleb (speechbrain/spkrec-ecapa-voxceleb) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 3,250,211 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "spkrec-ecapa-voxceleb Live Walkthrough",
          "narration": "Traces spkrec-ecapa-voxceleb across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "speechbrain_spkrec_ecapa.spotlight",
          "title": "spkrec-ecapa-voxceleb: Parametric SincNet Filterbank / FBank Waveform Front-End",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
          "narration": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on spkrec-ecapa-voxceleb (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker).",
          "contrastTag": "spkrec-ecapa-voxceleb",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "speechbrain/tts-tacotron2-ljspeech"
    ],
    "displayName": "tts-tacotron2-ljspeech",
    "extendsSubFamily": "audio.speaker_diarization_vad",
    "curatedSummary": "tts-tacotron2-ljspeech (speechbrain/tts-tacotron2-ljspeech) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 612 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "speechbrain_tts_tacotron2_ljspeech_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "SincNet / ECAPA-TDNN Speaker",
        "tooltip": "tts-tacotron2-ljspeech (speechbrain/tts-tacotron2-ljspeech) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 612 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "tts-tacotron2-ljspeech Live Walkthrough",
          "narration": "Traces tts-tacotron2-ljspeech across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "speechbrain_tts_tacotron.spotlight",
          "title": "tts-tacotron2-ljspeech: Parametric SincNet Filterbank / FBank Waveform Front-End",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
          "narration": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on tts-tacotron2-ljspeech (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker).",
          "contrastTag": "tts-tacotron2-ljspeech",
          "importance": 3
        }
      }
    ]
  }
])
