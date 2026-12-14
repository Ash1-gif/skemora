import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/mms-1b-all",
  "archKey": "facebook_mms_1b_all_arch",
  "family": "audio",
  "subfamilyId": "audio.waveform_ssl_encoder",
  "priority": "P2",
  "displayName": "MMS 1B All",
  "paperOrFamily": "facebook - Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)",
  "summary": "MMS 1B All (facebook/mms-1b-all) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via Wav2Vec2ForCTC (48 layers, D=1280; 312,530 HF downloads).",
  "mechanisms": [
    "Wav2Vec2ForCTC backbone (wav2vec2)",
    "48 layers with D=1280, 16 heads",
    "Subfamily family grammar: Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 48,
    "heads": 16,
    "intermediate": 5120,
    "vocab": 154
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Wav2Vec2ForCTC"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 16 heads",
        "detail": "D=1280 - Wav2Vec2ForCTC"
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
            "sublabel": "D=1280",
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
    "focusLabel": "MMS 1B All Tensor Flow",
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
    "tourTitle": "MMS 1B All Live Walkthrough",
    "focusSummary": "Traces MMS 1B All across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (48 layers, D=1280).",
    "stageNarrations": {
      "w2v_fe": {
        "headline": "MMS 1B All: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
        "summary": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on MMS 1B All (D=1280).",
        "formula": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
        "intuition": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_tr": {
        "headline": "MMS 1B All: Bidirectional Gated Relative-Pos SSL Transformer (WavLM / HuBERT)",
        "summary": "Contextualizes masked and unmasked acoustic frames across full utterances using bidirectional self-attention + relative bias. Configured on MMS 1B All (D=1280).",
        "formula": "C = BidirectionalRelPosTransformer_L(Proj(Z_fe))",
        "intuition": "Transforms activations along SSL TRANSFORMER inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_quant": {
        "headline": "MMS 1B All: Product / Gumbel Latent Contrastive Quantization View (SSL)",
        "summary": "Quantizes local acoustic frames into discrete phonetic targets for masked contrastive (Wav2Vec2) or discrete unit prediction (HuBERT). Configured on MMS 1B All (D=1280).",
        "formula": "q = GumbelQuantize(Z_fe) or KMeansUnit(C)",
        "intuition": "Transforms activations along SSL CODEBOOKS inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_head": {
        "headline": "MMS 1B All: CTC Phoneme/Character Head or Frozen Feature Readout",
        "summary": "Classifies framewise characters/phonemes via CTC blank-collapse decoding or exports contextual speech representations. Configured on MMS 1B All (D=1280).",
        "formula": "logits = Linear(C) -> CTC_Collapse(logits)",
        "intuition": "Transforms activations along CTC / UNIT HEAD inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      }
    }
  }
})
