import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/mms-300m",
  "archKey": "facebook_mms_300m_arch",
  "family": "audio",
  "subfamilyId": "audio.waveform_ssl_encoder",
  "priority": "P4",
  "displayName": "mms-300m",
  "paperOrFamily": "facebook - Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)",
  "summary": "mms-300m (facebook/mms-300m) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForPreTraining (24 layers, D=1024; 10,418 HF downloads).",
  "mechanisms": [
    "Wav2Vec2ForPreTraining backbone (wav2vec2)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 32
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Wav2Vec2ForPreTraining"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - Wav2Vec2ForPreTraining"
      }
    ],
    "stageOverrides": {
      "w2v_tr": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Bidirectional Gated Relative-Pos SSL Transformer (WavLM / HuBERT)",
            "sublabel": "D=1024",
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
    "focusLabel": "mms-300m Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "w2v_fe",
        "archetype": "mel_conformer",
        "headCount": 16
      },
      {
        "stageId": "w2v_tr",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "w2v_quant",
        "archetype": "rvq_codec",
        "headCount": 16
      },
      {
        "stageId": "w2v_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "mms-300m Live Walkthrough",
    "focusSummary": "Traces mms-300m across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024).",
    "stageNarrations": {
      "w2v_fe": {
        "headline": "mms-300m: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
        "summary": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on mms-300m (D=1024).",
        "formula": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
        "intuition": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_tr": {
        "headline": "mms-300m: Bidirectional Gated Relative-Pos SSL Transformer (WavLM / HuBERT)",
        "summary": "Contextualizes masked and unmasked acoustic frames across full utterances using bidirectional self-attention + relative bias. Configured on mms-300m (D=1024).",
        "formula": "C = BidirectionalRelPosTransformer_L(Proj(Z_fe))",
        "intuition": "Transforms activations along SSL TRANSFORMER inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_quant": {
        "headline": "mms-300m: Product / Gumbel Latent Contrastive Quantization View (SSL)",
        "summary": "Quantizes local acoustic frames into discrete phonetic targets for masked contrastive (Wav2Vec2) or discrete unit prediction (HuBERT). Configured on mms-300m (D=1024).",
        "formula": "q = GumbelQuantize(Z_fe) or KMeansUnit(C)",
        "intuition": "Transforms activations along SSL CODEBOOKS inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_head": {
        "headline": "mms-300m: CTC Phoneme/Character Head or Frozen Feature Readout",
        "summary": "Classifies framewise characters/phonemes via CTC blank-collapse decoding or exports contextual speech representations. Configured on mms-300m (D=1024).",
        "formula": "logits = Linear(C) -> CTC_Collapse(logits)",
        "intuition": "Transforms activations along CTC / UNIT HEAD inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      }
    }
  }
})
