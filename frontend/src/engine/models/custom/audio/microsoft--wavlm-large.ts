import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/wavlm-large",
  "archKey": "microsoft_wavlm_large_arch",
  "family": "audio",
  "subfamilyId": "audio.waveform_ssl_encoder",
  "priority": "P1",
  "displayName": "Wav2Vec2 / HuBERT / WavLM (Audio SSL)",
  "paperOrFamily": "microsoft - Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)",
  "summary": "Wav2Vec2 / HuBERT / WavLM (Audio SSL) (microsoft/wavlm-large) implements Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) via WavLMModel (24 layers, D=1024; 3,880,197 HF downloads).",
  "mechanisms": [
    "WavLMModel backbone (wavlm)",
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
        "detail": "WavLMModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - WavLMModel"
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
    "focusLabel": "Wav2Vec2 / HuBERT / WavLM (Audio SSL) Tensor Flow",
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
    "tourTitle": "Wav2Vec2 / HuBERT / WavLM (Audio SSL) Live Walkthrough",
    "focusSummary": "Traces Wav2Vec2 / HuBERT / WavLM (Audio SSL) across Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT) (24 layers, D=1024).",
    "stageNarrations": {
      "w2v_fe": {
        "headline": "Wav2Vec2 / HuBERT / WavLM (Audio SSL): 7-Stage Raw 16kHz Waveform 1D CNN Feature Extractor",
        "summary": "Compresses 16kHz raw pressure waves 320x down to 50Hz latent frames (20ms stride) with relative grouped conv position embeddings. Configured on Wav2Vec2 / HuBERT / WavLM (Audio SSL) (D=1024).",
        "formula": "Z_fe = Conv1d_7Stage(waveform_16kHz); MaskSpan(Z_fe)",
        "intuition": "Transforms activations along WAVEFORM CNN inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_tr": {
        "headline": "Wav2Vec2 / HuBERT / WavLM (Audio SSL): Bidirectional Gated Relative-Pos SSL Transformer (WavLM / HuBERT)",
        "summary": "Contextualizes masked and unmasked acoustic frames across full utterances using bidirectional self-attention + relative bias. Configured on Wav2Vec2 / HuBERT / WavLM (Audio SSL) (D=1024).",
        "formula": "C = BidirectionalRelPosTransformer_L(Proj(Z_fe))",
        "intuition": "Transforms activations along SSL TRANSFORMER inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_quant": {
        "headline": "Wav2Vec2 / HuBERT / WavLM (Audio SSL): Product / Gumbel Latent Contrastive Quantization View (SSL)",
        "summary": "Quantizes local acoustic frames into discrete phonetic targets for masked contrastive (Wav2Vec2) or discrete unit prediction (HuBERT). Configured on Wav2Vec2 / HuBERT / WavLM (Audio SSL) (D=1024).",
        "formula": "q = GumbelQuantize(Z_fe) or KMeansUnit(C)",
        "intuition": "Transforms activations along SSL CODEBOOKS inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      },
      "w2v_head": {
        "headline": "Wav2Vec2 / HuBERT / WavLM (Audio SSL): CTC Phoneme/Character Head or Frozen Feature Readout",
        "summary": "Classifies framewise characters/phonemes via CTC blank-collapse decoding or exports contextual speech representations. Configured on Wav2Vec2 / HuBERT / WavLM (Audio SSL) (D=1024).",
        "formula": "logits = Linear(C) -> CTC_Collapse(logits)",
        "intuition": "Transforms activations along CTC / UNIT HEAD inside Waveform SSL Acoustic Encoder (Wav2Vec2 / WavLM / HuBERT)."
      }
    }
  }
})
