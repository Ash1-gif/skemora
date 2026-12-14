/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'audio' (25 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/audio.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const AUDIO_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "audio.asr_seq2seq",
    "familyId": "audio",
    "displayName": "Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)",
    "tensorMatch": {
      "requiredPatterns": [
        "encoder\\.conv1",
        "encoder\\.conv2"
      ],
      "optionalPatterns": [
        "embed_positions",
        "encoder\\.layers",
        "decoder\\.layers",
        "encoder_attn"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "whisper",
      "whisper-large-v3-turbo",
      "moonshine",
      "seamless_m4t",
      "WhisperForConditionalGeneration",
      "WhisperModel"
    ]
  },
  {
    "id": "audio.waveform_ssl_encoder",
    "familyId": "audio",
    "displayName": "Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)",
    "tensorMatch": {
      "requiredPatterns": [
        "feature_extractor",
        "feature_projection"
      ],
      "optionalPatterns": [
        "pos_conv_embed",
        "encoder\\.layers",
        "quantizer",
        "lm_head"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "wav2vec_cnn",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "wav2vec2",
      "wavlm",
      "hubert",
      "sew",
      "Wav2Vec2ForCTC",
      "Wav2Vec2Model"
    ]
  },
  {
    "id": "audio.conformer_transducer",
    "familyId": "audio",
    "displayName": "FastConformer / Conformer ASR (CTC / RNN-T / TDT)",
    "tensorMatch": {
      "requiredPatterns": [
        "pre_encode",
        "subsampling"
      ],
      "optionalPatterns": [
        "conv_module",
        "depthwise_conv",
        "self_attn",
        "feed_forward1"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "parakeet_ctc",
      "parakeet_rnnt",
      "parakeet_tdt",
      "lasr_ctc"
    ]
  },
  {
    "id": "audio.fastconformer_aed",
    "familyId": "audio",
    "displayName": "FastConformer Attention Encoder-Decoder (Canary)",
    "tensorMatch": {
      "requiredPatterns": [
        "encoder\\.pre_encode",
        "encoder\\.layers"
      ],
      "optionalPatterns": [
        "transf_decoder",
        "cross_attention",
        "log_softmax",
        "proj"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "canary",
      "CanaryForConditionalGeneration"
    ]
  },
  {
    "id": "audio.mel_patch_encoder",
    "familyId": "audio",
    "displayName": "Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT)",
    "tensorMatch": {
      "requiredPatterns": [
        "embeddings\\.patch_embeddings",
        "encoder\\.layer"
      ],
      "optionalPatterns": [
        "predictor",
        "quantizer",
        "classifier"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "audio-spectrogram-transformer",
      "ast",
      "beats",
      "htsat",
      "ASTForAudioClassification",
      "ASTModel"
    ]
  },
  {
    "id": "audio.neural_codec_rvq_fsq",
    "familyId": "audio",
    "displayName": "Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)",
    "tensorMatch": {
      "requiredPatterns": [
        "encoder\\.layers",
        "encoder_transformer"
      ],
      "optionalPatterns": [
        "quantizer\\.semantic_residual",
        "quantizer\\.acoustic_residual",
        "decoder\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "wav2vec_cnn",
        "norm": "norm.layernorm",
        "attention": "audio_rvq_codec",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "mimi",
      "encodec",
      "dac",
      "snac",
      "EncodecModel",
      "DacModel"
    ]
  },
  {
    "id": "audio.ar_codec_tts_music",
    "familyId": "audio",
    "displayName": "Autoregressive Codec TTS & Music LM (Qwen3-TTS / MusicGen / OmniVoice)",
    "tensorMatch": {
      "requiredPatterns": [
        "text_embedding",
        "embeddings"
      ],
      "optionalPatterns": [
        "conditioner",
        "cross_attn",
        "encoder_attn",
        "decoder\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "wav2vec_cnn",
        "norm": "norm.layernorm",
        "attention": "audio_rvq_codec",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "qwen3_tts",
      "omnivoice",
      "musicgen",
      "musicgen_melody",
      "MusicgenForConditionalGeneration",
      "OmniVoice"
    ]
  },
  {
    "id": "audio.conversational_speech_ar",
    "familyId": "audio",
    "displayName": "Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)",
    "tensorMatch": {
      "requiredPatterns": [
        "backbone\\.embed_tokens",
        "audio_embeddings"
      ],
      "optionalPatterns": [
        "backbone\\.layers",
        "codebook0_head",
        "decoder\\.layers",
        "audio_head"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "csm",
      "dia",
      "higgs_audio_v2",
      "moshi_depth",
      "CsmForConditionalGeneration"
    ]
  },
  {
    "id": "audio.flow_diffusion_tts",
    "familyId": "audio",
    "displayName": "Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)",
    "tensorMatch": {
      "requiredPatterns": [
        "text_embed",
        "input_embed"
      ],
      "optionalPatterns": [
        "time_embed",
        "transformer_blocks",
        "dit",
        "vocoder"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "f5_tts",
      "e2_tts",
      "matcha_tts",
      "cosyvoice"
    ]
  },
  {
    "id": "audio.neural_vocoder",
    "familyId": "audio",
    "displayName": "Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)",
    "tensorMatch": {
      "requiredPatterns": [
        "bert",
        "predictor"
      ],
      "optionalPatterns": [
        "conv_pre",
        "F0",
        "N",
        "decoder\\.encode"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P2",
      "hifigan",
      "bigvgan",
      "vocos",
      "istftnet"
    ]
  },
  {
    "id": "audio.diffusion_latent_and_dit",
    "familyId": "audio",
    "displayName": "Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)",
    "tensorMatch": {
      "requiredPatterns": [
        "transformer_blocks\\\\\\.",
        "oobleck"
      ],
      "optionalPatterns": [
        "preprocess_conv",
        "postprocess_conv",
        "conditioner",
        "text_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "stable_audio",
      "ace_step",
      "audioldm",
      "audioldm2",
      "StableAudioDiTModel",
      "StableAudio3DiT"
    ]
  },
  {
    "id": "audio.speech_unified_prepost",
    "familyId": "audio",
    "displayName": "Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5)",
    "tensorMatch": {
      "requiredPatterns": [
        "speech_encoder_prenet",
        "text_encoder_prenet"
      ],
      "optionalPatterns": [
        "speech_decoder_postnet",
        "encoder\\.wrapped_encoder\\.layers",
        "decoder\\.wrapped_decoder\\.layers",
        "text_decoder_postnet"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "speecht5",
      "SpeechT5ForTextToSpeech",
      "SpeechT5ForSpeechToText"
    ]
  },
  {
    "id": "audio.nonar_tts_duration",
    "familyId": "audio",
    "displayName": "Non-AR Duration-Adaptor FastSpeech Conformer TTS",
    "tensorMatch": {
      "requiredPatterns": [
        "duration_predictor",
        "pitch_predictor"
      ],
      "optionalPatterns": [
        "energy_predictor",
        "length_regulator",
        "encoder",
        "decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "fastspeech2_conformer",
      "fastspeech2_conformer_hifigan",
      "FastSpeech2ConformerModel",
      "FastSpeech2ConformerWithHifiGan"
    ]
  },
  {
    "id": "audio.audio_to_symbolic",
    "familyId": "audio",
    "displayName": "Audio-to-MIDI Piano Arrangement Transformer (Pop2Piano / MT3)",
    "tensorMatch": {
      "requiredPatterns": [
        "mel_conditioner",
        "composer_embed"
      ],
      "optionalPatterns": [
        "midi_head",
        "feature_extractor",
        "mel_proj",
        "encoder\\.block"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "pop2piano",
      "Pop2PianoForConditionalGeneration"
    ]
  },
  {
    "id": "audio.diarization_llm",
    "familyId": "audio",
    "displayName": "Speaker-Attributed Timestamp Diarization LLM (MOSS-Transcribe / Nemotron-Diarize)",
    "tensorMatch": {
      "requiredPatterns": [
        "audio_encoder",
        "diarize_proj"
      ],
      "optionalPatterns": [
        "speaker_tag_head",
        "audio_encoder\\.conv1",
        "audio_encoder\\.conv2",
        "audio_encoder\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "moss_transcribe_diarize",
      "nemotron3_diarization",
      "MossTranscribeDiarizeForConditionalGeneration",
      "NemotronDiarizationForCausalLM"
    ]
  },
  {
    "id": "audio.speaker_diarization_vad",
    "familyId": "audio",
    "displayName": "SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)",
    "tensorMatch": {
      "requiredPatterns": [
        "sincnet",
        "tdnn"
      ],
      "optionalPatterns": [
        "asp",
        "fc_emb",
        "conv1d",
        "blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "pyannote",
      "ecapa_tdnn",
      "wespeaker",
      "xvector",
      "PyAnnoteSegmentationModel",
      "ECAPATDNNModel"
    ]
  },
  {
    "id": "audio.audio_event_detection",
    "familyId": "audio",
    "displayName": "Pretrained Audio Neural Tagging & SED (PANNs / CNN14 / CED)",
    "tensorMatch": {
      "requiredPatterns": [
        "logmel_extractor",
        "conv_block"
      ],
      "optionalPatterns": [
        "framewise_output",
        "spectrogram_extractor",
        "conv_block1",
        "conv_block2"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "panns",
      "cnn14_audio",
      "ced_audio",
      "PANNsCnn14Model",
      "CEDForAudioClassification"
    ]
  },
  {
    "id": "audio.speech_to_speech",
    "familyId": "audio",
    "displayName": "Direct End-to-End Speech-to-Speech Translation (SeamlessExpressive / S2ST)",
    "tensorMatch": {
      "requiredPatterns": [
        "speech_encoder",
        "t2u_model"
      ],
      "optionalPatterns": [
        "vocoder",
        "prosody_encoder",
        "speech_encoder\\.feature_projection",
        "speech_encoder\\.encoder\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "seamlessexpressive",
      "speech_to_speech",
      "seamless_m4t_v2",
      "SeamlessM4Tv2ForSpeechToSpeech",
      "SpeechToSpeechModel"
    ]
  },
  {
    "id": "audio.full_duplex_speech",
    "familyId": "audio",
    "displayName": "Concurrent Full-Duplex Dialogue Stream (Moshi Dual-Stream)",
    "tensorMatch": {
      "requiredPatterns": [
        "temporal_transformer",
        "depformer"
      ],
      "optionalPatterns": [
        "inner_monologue",
        "transformer\\.embed",
        "transformer\\.layers",
        "depformer\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "moshi_duplex",
      "MoshiForConditionalGeneration"
    ]
  },
  {
    "id": "audio.voice_conversion",
    "familyId": "audio",
    "displayName": "Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS)",
    "tensorMatch": {
      "requiredPatterns": [
        "content_enc",
        "spk_emb"
      ],
      "optionalPatterns": [
        "f0_predictor",
        "flow_decoder",
        "content_encoder",
        "speaker_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "so_vits_svc",
      "rvc_vc",
      "seed_vc",
      "RVCModel",
      "SeedVCModel"
    ]
  },
  {
    "id": "audio.speech_emotion_prosody",
    "familyId": "audio",
    "displayName": "Speech Emotion & Global Style Token Prosody Encoder (SER / GST)",
    "tensorMatch": {
      "requiredPatterns": [
        "gst",
        "style_tokens"
      ],
      "optionalPatterns": [
        "emotion_head",
        "reference_encoder",
        "feature_extractor",
        "reference_encoder\\.convs"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "ser_wavlm",
      "gst_prosody",
      "SpeechEmotionClassifier",
      "GSTProsodyEncoder"
    ]
  },
  {
    "id": "audio.enhancement_separation",
    "familyId": "audio",
    "displayName": "Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer)",
    "tensorMatch": {
      "requiredPatterns": [
        "crosstransformer",
        "band_split"
      ],
      "optionalPatterns": [
        "tencoder",
        "mask_estimator",
        "encoder",
        "layers"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "demucs",
      "htdemucs",
      "bs_roformer",
      "quail_voice_focus",
      "HTDemucsModel",
      "BSRoformerSeparatorModel"
    ]
  },
  {
    "id": "audio.audio_captioning_encoder_decoder",
    "familyId": "audio",
    "displayName": "Acoustic-to-Text Automated Audio Captioner (EnCLAP / Pengi)",
    "tensorMatch": {
      "requiredPatterns": [
        "audio_encoder",
        "caption_decoder"
      ],
      "optionalPatterns": [
        "mapping_network",
        "audio_encoder\\.patch_embed",
        "audio_encoder\\.layers",
        "text_decoder\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "pengi",
      "audio_captioner",
      "PengiForConditionalGeneration",
      "AudioCaptionerModel"
    ]
  },
  {
    "id": "audio.symbolic_music_transformer",
    "familyId": "audio",
    "displayName": "Relative-Pitch MIDI Symbolic Music Transformer (Music Transformer / MuseNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "rel_pos_skew",
        "midi_emb"
      ],
      "optionalPatterns": [
        "bar_pos",
        "embedding",
        "tok_emb",
        "layers"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "music_transformer",
      "musenet",
      "MusicTransformerLM"
    ]
  },
  {
    "id": "audio.audio_editing_inpainting",
    "familyId": "audio",
    "displayName": "Span-Masked Non-AR Speech Editing & Infilling (Voicebox / Audiobox)",
    "tensorMatch": {
      "requiredPatterns": [
        "inpaint_mask",
        "phoneme_emb"
      ],
      "optionalPatterns": [
        "flow_unet",
        "input_proj",
        "time_embed",
        "transformer\\.blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:encoder\\.layers|decoder\\.layers|layers|blocks)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "mel_spectrogram",
        "norm": "norm.layernorm",
        "attention": "conformer_block",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "audio_inpainting",
      "voicebox_inpaint",
      "VoiceboxInpaintModel",
      "AudioEditingFlowModel"
    ]
  }
]
