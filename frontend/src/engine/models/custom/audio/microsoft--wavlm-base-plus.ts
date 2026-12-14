import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/wavlm-base-plus",
  "archKey": "microsoft_wavlm_base_plus_arch",
  "family": "audio",
  "subfamilyId": "audio.waveform_ssl_encoder",
  "priority": "P2",
  "displayName": "WavLM Base+",
  "paperOrFamily": "microsoft - Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)",
  "summary": "WavLM Base+ (microsoft/wavlm-base-plus) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via WavLMModel (12 layers, D=768; 583,201 HF downloads).",
  "mechanisms": [
    "WavLMModel backbone (wavlm)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 32
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "WavLMModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - WavLMModel"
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
            "sublabel": "D=768",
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
    "focusLabel": "WavLM Base+ Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "w2v_fe",
        "archetype": "mel_conformer",
        "headCount": 12
      },
      {
        "stageId": "w2v_tr",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "w2v_quant",
        "archetype": "rvq_codec",
        "headCount": 12
      },
      {
        "stageId": "w2v_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "WavLM Base+ Live Walkthrough",
    "focusSummary": "Traces WavLM Base+ across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (12 layers, D=768).",
    "stageNarrations": {
      "w2v_fe": {
        "headline": "WavLM Base+: 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
        "summary": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on WavLM Base+ (D=768).",
        "formula": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
        "intuition": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_tr": {
        "headline": "WavLM Base+: Bidirectional Gated Relative-Pos SSL Transformer (WavLM / HuBERT)",
        "summary": "Contextualizes masked and unmasked acoustic frames across full utterances using bidirectional self-attention + relative bias. Configured on WavLM Base+ (D=768).",
        "formula": "C = BidirectionalRelPosTransformer_L(Proj(Z_fe))",
        "intuition": "Transforms activations along SSL TRANSFORMER inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_quant": {
        "headline": "WavLM Base+: Product / Gumbel Latent Contrastive Quantization View (SSL)",
        "summary": "Quantizes local acoustic frames into discrete phonetic targets for masked contrastive (Wav2Vec2) or discrete unit prediction (HuBERT). Configured on WavLM Base+ (D=768).",
        "formula": "q = GumbelQuantize(Z_fe) or KMeansUnit(C)",
        "intuition": "Transforms activations along SSL CODEBOOKS inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_head": {
        "headline": "WavLM Base+: CTC Phoneme/Character Head or Frozen Feature Readout",
        "summary": "Classifies framewise characters/phonemes via CTC blank-collapse decoding or exports contextual speech representations. Configured on WavLM Base+ (D=768).",
        "formula": "logits = Linear(C) -> CTC_Collapse(logits)",
        "intuition": "Transforms activations along CTC / UNIT HEAD inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      }
    }
  }
})
