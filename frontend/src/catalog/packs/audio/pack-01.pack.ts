import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "2Noise/ChatTTS"
    ],
    "displayName": "ChatTTS",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "ChatTTS (2Noise/ChatTTS) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 6,469 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "2noise_chattts_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "ChatTTS (2Noise/ChatTTS) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 6,469 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ChatTTS Live Walkthrough",
          "narration": "Traces ChatTTS across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "2noise_chattts_arch.spotlight",
          "title": "ChatTTS: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on ChatTTS (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "ChatTTS",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ACE-Music/ACE-Music-V1-Flash"
    ],
    "displayName": "ACE-Music V1 Flash",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "ACE-Music V1 Flash (ACE-Music/ACE-Music-V1-Flash) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 3,428 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ace_music_ace_music_v1_flash_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "ACE-Music V1 Flash (ACE-Music/ACE-Music-V1-Flash) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (5 architectural stages, multi-stage latent tensor pipeline; 3,428 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ACE-Music V1 Flash Live Walkthrough",
          "narration": "Traces ACE-Music V1 Flash across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ace_music_ace_music_v1_f.spotlight",
          "title": "ACE-Music V1 Flash: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on ACE-Music V1 Flash (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "ACE-Music V1 Flash",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ACE-Music/Ace-Step1.5"
    ],
    "displayName": "ACE-Step 1.5",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "ACE-Step 1.5 (ACE-Music/Ace-Step1.5) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AceStepConditionGenerationModel (24 layers, D=2048; 122,042 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ace_music_ace_step1_5_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 6144,
      "vocab": 64003,
      "contextLength": 32768
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads (8 KV)",
        "tooltip": "ACE-Step 1.5 (ACE-Music/Ace-Step1.5) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AceStepConditionGenerationModel (24 layers, D=2048; 122,042 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ACE-Step 1.5 Live Walkthrough",
          "narration": "Traces ACE-Step 1.5 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (24 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ace_music_ace_step1_5_ar.spotlight",
          "title": "ACE-Step 1.5: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on ACE-Step 1.5 (D=2048).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "ACE-Step 1.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ACE-Step/ACE-Step-v1-3.5B"
    ],
    "displayName": "ACE-Step v1 3.5B",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "ACE-Step v1 3.5B (ACE-Step/ACE-Step-v1-3.5B) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via ACEStepTransformer2DModel (24 layers, D=2560; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ace_step_ace_step_v1_3_5b_arch",
      "hidden": 2560,
      "layers": 24,
      "heads": 20
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 20 heads",
        "tooltip": "ACE-Step v1 3.5B (ACE-Step/ACE-Step-v1-3.5B) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via ACEStepTransformer2DModel (24 layers, D=2560; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ACE-Step v1 3.5B Live Walkthrough",
          "narration": "Traces ACE-Step v1 3.5B across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (24 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ace_step_ace_step_v1_3_5.spotlight",
          "title": "ACE-Step v1 3.5B: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on ACE-Step v1 3.5B (D=2560).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "ACE-Step v1 3.5B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ASLP-lab/DiffRhythm-base"
    ],
    "displayName": "DiffRhythm-base",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "DiffRhythm-base (ASLP-lab/DiffRhythm-base) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (16 layers, D=2048; 178 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "aslp_lab_diffrhythm_base_arch",
      "hidden": 2048,
      "layers": 16
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers",
        "tooltip": "DiffRhythm-base (ASLP-lab/DiffRhythm-base) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (16 layers, D=2048; 178 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DiffRhythm-base Live Walkthrough",
          "narration": "Traces DiffRhythm-base across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (16 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "aslp_lab_diffrhythm_base.spotlight",
          "title": "DiffRhythm-base: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on DiffRhythm-base (D=2048).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "DiffRhythm-base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ASLP-lab/DiffRhythm-full"
    ],
    "displayName": "DiffRhythm",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "DiffRhythm (ASLP-lab/DiffRhythm-full) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (16 layers, D=2048; 161 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "aslp_lab_diffrhythm_full_arch",
      "hidden": 2048,
      "layers": 16
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers",
        "tooltip": "DiffRhythm (ASLP-lab/DiffRhythm-full) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via Latent Audio & Music Diffusion (16 layers, D=2048; 161 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DiffRhythm Live Walkthrough",
          "narration": "Traces DiffRhythm across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (16 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "aslp_lab_diffrhythm_full.spotlight",
          "title": "DiffRhythm: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on DiffRhythm (D=2048).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "DiffRhythm",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "CohereLabs/cohere-transcribe-2.0-nano"
    ],
    "displayName": "Cohere Transcribe 2.0 Nano",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "Cohere Transcribe 2.0 Nano (CohereLabs/cohere-transcribe-2.0-nano) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via CohereAsrV2ForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 20,163 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "coherelabs_cohere_transcribe_2_0_nano_arch",
      "vocab": 16384
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "Cohere Transcribe 2.0 Nano (CohereLabs/cohere-transcribe-2.0-nano) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via CohereAsrV2ForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 20,163 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Cohere Transcribe 2.0 Nano Live Walkthrough",
          "narration": "Traces Cohere Transcribe 2.0 Nano across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "coherelabs_cohere_transc.spotlight",
          "title": "Cohere Transcribe 2.0 Nano: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on Cohere Transcribe 2.0 Nano (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "Cohere Transcribe 2.0 Na",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "CohereLabs/cohere-transcribe-2.0"
    ],
    "displayName": "Cohere Transcribe 2.0",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "Cohere Transcribe 2.0 (CohereLabs/cohere-transcribe-2.0) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via CohereAsrV2ForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 26,424 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "coherelabs_cohere_transcribe_2_0_arch",
      "vocab": 16384
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "FastConformer / Conformer",
        "tooltip": "Cohere Transcribe 2.0 (CohereLabs/cohere-transcribe-2.0) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via CohereAsrV2ForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 26,424 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Cohere Transcribe 2.0 Live Walkthrough",
          "narration": "Traces Cohere Transcribe 2.0 across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "coherelabs_cohere_transc.spotlight",
          "title": "Cohere Transcribe 2.0: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on Cohere Transcribe 2.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "Cohere Transcribe 2.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "FunAudioLLM/CosyVoice2-0.5B"
    ],
    "displayName": "CosyVoice 2 0.5B",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "CosyVoice 2 0.5B (FunAudioLLM/CosyVoice2-0.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 14,151 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "funaudiollm_cosyvoice2_0_5b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "CosyVoice 2 0.5B (FunAudioLLM/CosyVoice2-0.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 14,151 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CosyVoice 2 0.5B Live Walkthrough",
          "narration": "Traces CosyVoice 2 0.5B across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "funaudiollm_cosyvoice2_0.spotlight",
          "title": "CosyVoice 2 0.5B: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on CosyVoice 2 0.5B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "CosyVoice 2 0.5B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "FunAudioLLM/Fun-CosyVoice3-0.5B"
    ],
    "displayName": "Fun-CosyVoice 3.0",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "Fun-CosyVoice 3.0 (FunAudioLLM/Fun-CosyVoice3-0.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 129,814 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "funaudiollm_fun_cosyvoice3_0_5b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "Fun-CosyVoice 3.0 (FunAudioLLM/Fun-CosyVoice3-0.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 129,814 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Fun-CosyVoice 3.0 Live Walkthrough",
          "narration": "Traces Fun-CosyVoice 3.0 across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "funaudiollm_fun_cosyvoic.spotlight",
          "title": "Fun-CosyVoice 3.0: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on Fun-CosyVoice 3.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "Fun-CosyVoice 3.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "FunAudioLLM/SenseVoiceSmall"
    ],
    "displayName": "SenseVoice Small",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "SenseVoice Small (FunAudioLLM/SenseVoiceSmall) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 25,799 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "funaudiollm_sensevoicesmall_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio Encoder-Decoder ASR",
        "tooltip": "SenseVoice Small (FunAudioLLM/SenseVoiceSmall) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 25,799 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SenseVoice Small Live Walkthrough",
          "narration": "Traces SenseVoice Small across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "funaudiollm_sensevoicesm.spotlight",
          "title": "SenseVoice Small: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on SenseVoice Small (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "SenseVoice Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "IndexTeam/IndexTTS-2"
    ],
    "displayName": "IndexTTS-2",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "IndexTTS-2 (IndexTeam/IndexTTS-2) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 23,279 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "indexteam_indextts_2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "IndexTTS-2 (IndexTeam/IndexTTS-2) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 23,279 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "IndexTTS-2 Live Walkthrough",
          "narration": "Traces IndexTTS-2 across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "indexteam_indextts_2_arc.spotlight",
          "title": "IndexTTS-2: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on IndexTTS-2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "IndexTTS-2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MIT/ast-finetuned-audioset-10-10-0.4593"
    ],
    "displayName": "Audio Spectrogram Transformer (AST)",
    "extendsSubFamily": "audio.mel_patch_encoder",
    "curatedSummary": "Audio Spectrogram Transformer (AST) (MIT/ast-finetuned-audioset-10-10-0.4593) implements Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT) via ASTForAudioClassification (12 layers, D=768; 1,676,523 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "mit_ast_finetuned_audioset_10_10_0_4593_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Audio Spectrogram Transformer (AST) (MIT/ast-finetuned-audioset-10-10-0.4593) implements Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT) via ASTForAudioClassification (12 layers, D=768; 1,676,523 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Audio Spectrogram Transformer (AST) Live Walkthrough",
          "narration": "Traces Audio Spectrogram Transformer (AST) across Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "mit_ast_finetuned_audios.spotlight",
          "title": "Audio Spectrogram Transformer (AST): 2D Time-Frequency 16x16 Spectrogram Patch Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = [CLS; Distill] + PatchConv2d(LogMel_128xT) + Pos2D",
          "narration": "Treats the 128-bin Mel spectrogram as a 2D time-frequency image and slices overlapping/non-overlapping 16x16 patches. Configured on Audio Spectrogram Transformer (AST) (D=768).",
          "insightCallout": "Transforms activations along SPEC PATCHES inside Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT).",
          "contrastTag": "Audio Spectrogram Transf",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-Music3"
    ],
    "displayName": "MiniMax Music 3",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "MiniMax Music 3 (MiniMaxAI/MiniMax-Music3) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via MiniMaxMusic3ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 5,853 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "minimaxai_minimax_music3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent Audio & Music",
        "tooltip": "MiniMax Music 3 (MiniMaxAI/MiniMax-Music3) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via MiniMaxMusic3ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 5,853 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MiniMax Music 3 Live Walkthrough",
          "narration": "Traces MiniMax Music 3 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "minimaxai_minimax_music3.spotlight",
          "title": "MiniMax Music 3: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on MiniMax Music 3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "MiniMax Music 3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "OpenMOSS-Team/MOSS-SoundEffect-v2.0"
    ],
    "displayName": "MOSS SoundEffect v2",
    "extendsSubFamily": "audio.diffusion_latent_and_dit",
    "curatedSummary": "MOSS SoundEffect v2 (OpenMOSS-Team/MOSS-SoundEffect-v2.0) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via MossSoundEffectPipeline (28 layers, D=2048; 11,252 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "openmoss_team_moss_soundeffect_v2_0_arch",
      "hidden": 2048,
      "layers": 28,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 6144,
      "vocab": 151936,
      "contextLength": 40960
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 16 heads (8 KV)",
        "tooltip": "MOSS SoundEffect v2 (OpenMOSS-Team/MOSS-SoundEffect-v2.0) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via MossSoundEffectPipeline (28 layers, D=2048; 11,252 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MOSS SoundEffect v2 Live Walkthrough",
          "narration": "Traces MOSS SoundEffect v2 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (28 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openmoss_team_moss_sound.spotlight",
          "title": "MOSS SoundEffect v2: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
          "narration": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on MOSS SoundEffect v2 (D=2048).",
          "insightCallout": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM).",
          "contrastTag": "MOSS SoundEffect v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Plachta/Seed-VC"
    ],
    "displayName": "Seed-VC",
    "extendsSubFamily": "audio.voice_conversion",
    "curatedSummary": "Seed-VC (Plachta/Seed-VC) implements Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS) via Disentangled Content + Timbre (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "plachta_seed_vc_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Disentangled Content +",
        "tooltip": "Seed-VC (Plachta/Seed-VC) implements Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS) via Disentangled Content + Timbre (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Seed-VC Live Walkthrough",
          "narration": "Traces Seed-VC across Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "plachta_seed_vc_arch.spotlight",
          "title": "Seed-VC: Speaker-Agnostic Linguistic Content + Normalized F0 Pitch Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C_ling, F0 = HuBERT_Soft(src_wav), NormF0(pitch_src)",
          "narration": "Strips away source speaker identity using bottleneck HuBERT/Whisper features while keeping linguistic words and expressive F0 contour. Configured on Seed-VC (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CONTENT + F0 inside Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS).",
          "contrastTag": "Seed-VC",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-TTS-12Hz-0.6B-Base"
    ],
    "displayName": "Qwen3-TTS 0.6B Base",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Qwen3-TTS 0.6B Base (Qwen/Qwen3-TTS-12Hz-0.6B-Base) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Qwen3TTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 1,032,093 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_tts_12hz_0_6b_base_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "Qwen3-TTS 0.6B Base (Qwen/Qwen3-TTS-12Hz-0.6B-Base) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Qwen3TTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 1,032,093 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen3-TTS 0.6B Base Live Walkthrough",
          "narration": "Traces Qwen3-TTS 0.6B Base across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen3_tts_12hz_0_6b.spotlight",
          "title": "Qwen3-TTS 0.6B Base: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Qwen3-TTS 0.6B Base (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Qwen3-TTS 0.6B Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-TTS-12Hz-1.7B-Base"
    ],
    "displayName": "Qwen3-TTS 1.7B Base",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Qwen3-TTS 1.7B Base (Qwen/Qwen3-TTS-12Hz-1.7B-Base) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Qwen3TTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 4,384,094 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_tts_12hz_1_7b_base_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "Qwen3-TTS 1.7B Base (Qwen/Qwen3-TTS-12Hz-1.7B-Base) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Qwen3TTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 4,384,094 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen3-TTS 1.7B Base Live Walkthrough",
          "narration": "Traces Qwen3-TTS 1.7B Base across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen3_tts_12hz_1_7b.spotlight",
          "title": "Qwen3-TTS 1.7B Base: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Qwen3-TTS 1.7B Base (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Qwen3-TTS 1.7B Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice"
    ],
    "displayName": "Qwen3-TTS 1.7B CustomVoice",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Qwen3-TTS 1.7B CustomVoice (Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Qwen3TTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 1,281,109 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_tts_12hz_1_7b_customvoice_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "Qwen3-TTS 1.7B CustomVoice (Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Qwen3TTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 1,281,109 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen3-TTS 1.7B CustomVoice Live Walkthrough",
          "narration": "Traces Qwen3-TTS 1.7B CustomVoice across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen3_tts_12hz_1_7b.spotlight",
          "title": "Qwen3-TTS 1.7B CustomVoice: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Qwen3-TTS 1.7B CustomVoice (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Qwen3-TTS 1.7B CustomVoi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ResembleAI/chatterbox"
    ],
    "displayName": "Resemble Chatterbox",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Resemble Chatterbox (ResembleAI/chatterbox) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 4,110,994 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "resembleai_chatterbox_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "Resemble Chatterbox (ResembleAI/chatterbox) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 4,110,994 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Resemble Chatterbox Live Walkthrough",
          "narration": "Traces Resemble Chatterbox across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "resembleai_chatterbox_ar.spotlight",
          "title": "Resemble Chatterbox: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Resemble Chatterbox (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Resemble Chatterbox",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "SWivid/F5-TTS"
    ],
    "displayName": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS)",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) (SWivid/F5-TTS) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 1,057,977 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "swivid_f5_tts_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) (SWivid/F5-TTS) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 1,057,977 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) Live Walkthrough",
          "narration": "Traces F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "swivid_f5_tts_arch.spotlight",
          "title": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS): Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "F5-TTS / E2-TTS (Flow-Ma",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "SparkAudio/Spark-TTS-0.5B"
    ],
    "displayName": "Spark-TTS 0.5B",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "Spark-TTS 0.5B (SparkAudio/Spark-TTS-0.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 2,967 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "sparkaudio_spark_tts_0_5b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "Spark-TTS 0.5B (SparkAudio/Spark-TTS-0.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 2,967 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Spark-TTS 0.5B Live Walkthrough",
          "narration": "Traces Spark-TTS 0.5B across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "sparkaudio_spark_tts_0_5.spotlight",
          "title": "Spark-TTS 0.5B: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on Spark-TTS 0.5B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "Spark-TTS 0.5B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Systran/faster-whisper-large-v3"
    ],
    "displayName": "Faster-Whisper Large v3",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Faster-Whisper Large v3 (Systran/faster-whisper-large-v3) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 1,842,166 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "systran_faster_whisper_large_v3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio Encoder-Decoder ASR",
        "tooltip": "Faster-Whisper Large v3 (Systran/faster-whisper-large-v3) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 1,842,166 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Faster-Whisper Large v3 Live Walkthrough",
          "narration": "Traces Faster-Whisper Large v3 across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "systran_faster_whisper_l.spotlight",
          "title": "Faster-Whisper Large v3: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Faster-Whisper Large v3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Faster-Whisper Large v3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Systran/faster-whisper-small"
    ],
    "displayName": "faster-whisper-small",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "faster-whisper-small (Systran/faster-whisper-small) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 9,439,516 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "systran_faster_whisper_small_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio Encoder-Decoder ASR",
        "tooltip": "faster-whisper-small (Systran/faster-whisper-small) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 9,439,516 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "faster-whisper-small Live Walkthrough",
          "narration": "Traces faster-whisper-small across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "systran_faster_whisper_s.spotlight",
          "title": "faster-whisper-small: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on faster-whisper-small (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "faster-whisper-small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "UsefulSensors/moonshine-base"
    ],
    "displayName": "Moonshine Base",
    "extendsSubFamily": "audio.asr_seq2seq",
    "curatedSummary": "Moonshine Base (UsefulSensors/moonshine-base) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via MoonshineForConditionalGeneration (4 architectural stages, D=416; 7,482 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "usefulsensors_moonshine_base_arch",
      "hidden": 416,
      "intermediate": 1664,
      "vocab": 32768,
      "contextLength": 194
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio",
        "tooltip": "Moonshine Base (UsefulSensors/moonshine-base) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via MoonshineForConditionalGeneration (4 architectural stages, D=416; 7,482 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Moonshine Base Live Walkthrough",
          "narration": "Traces Moonshine Base across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (4 architectural stages, D=416)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "usefulsensors_moonshine_.spotlight",
          "title": "Moonshine Base: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
          "narration": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Moonshine Base (D=416).",
          "insightCallout": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless).",
          "contrastTag": "Moonshine Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "UsefulSensors/moonshine-streaming-medium"
    ],
    "displayName": "Moonshine v2 Streaming",
    "extendsSubFamily": "audio.conformer_transducer",
    "curatedSummary": "Moonshine v2 Streaming (UsefulSensors/moonshine-streaming-medium) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (14 layers, D=640; 36,941 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "usefulsensors_moonshine_streaming_medium_arch",
      "hidden": 640,
      "layers": 14,
      "heads": 10,
      "kvHeads": 10,
      "intermediate": 2560,
      "vocab": 32768,
      "contextLength": 4096
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "14 layers / 10 heads (10 KV)",
        "tooltip": "Moonshine v2 Streaming (UsefulSensors/moonshine-streaming-medium) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (14 layers, D=640; 36,941 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Moonshine v2 Streaming Live Walkthrough",
          "narration": "Traces Moonshine v2 Streaming across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (14 layers, D=640)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "usefulsensors_moonshine_.spotlight",
          "title": "Moonshine v2 Streaming: 8x Depthwise Strided Conv2d Acoustic Subsampling",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
          "narration": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on Moonshine v2 Streaming (D=640).",
          "insightCallout": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT).",
          "contrastTag": "Moonshine v2 Streaming",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Zyphra/Zonos-v0.1-transformer"
    ],
    "displayName": "Zonos v0.1",
    "extendsSubFamily": "audio.ar_codec_tts_music",
    "curatedSummary": "Zonos v0.1 (Zyphra/Zonos-v0.1-transformer) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 49,578 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "zyphra_zonos_v0_1_transformer_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Autoregressive Codec TTS &",
        "tooltip": "Zonos v0.1 (Zyphra/Zonos-v0.1-transformer) implements Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) via Autoregressive Codec TTS & Music (4 architectural stages, multi-stage latent tensor pipeline; 49,578 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Zonos v0.1 Live Walkthrough",
          "narration": "Traces Zonos v0.1 across Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "zyphra_zonos_v0_1_transf.spotlight",
          "title": "Zonos v0.1: Text Prompt & Reference Speaker Embedding + Delay Codecs",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = TextEmb(prompt) + Sum_q Embed_q(DelayPattern(c_{t-q}))",
          "narration": "Encodes text script, style/emotion prompt, and diagonally shifted codec token history across Q codebooks. Configured on Zonos v0.1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + SPEAKER inside Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice).",
          "contrastTag": "Zonos v0.1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "amphion/MaskGCT"
    ],
    "displayName": "MaskGCT",
    "extendsSubFamily": "audio.flow_diffusion_tts",
    "curatedSummary": "MaskGCT (amphion/MaskGCT) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 494 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "amphion_maskgct_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Flow-Matching / Diffusion",
        "tooltip": "MaskGCT (amphion/MaskGCT) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 494 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MaskGCT Live Walkthrough",
          "narration": "Traces MaskGCT across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "amphion_maskgct_arch.spotlight",
          "title": "MaskGCT: Text / Phoneme Aligner & Reference Voice Conditioning",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
          "narration": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on MaskGCT (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice).",
          "contrastTag": "MaskGCT",
          "importance": 3
        }
      }
    ]
  }
])
