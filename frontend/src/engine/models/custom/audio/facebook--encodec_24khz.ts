import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/encodec_24khz",
  "archKey": "facebook_encodec_24khz_arch",
  "family": "audio",
  "subfamilyId": "audio.neural_codec_rvq_fsq",
  "priority": "P3",
  "displayName": "EnCodec 24kHz",
  "paperOrFamily": "facebook - Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)",
  "summary": "EnCodec 24kHz (facebook/encodec_24khz) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via EncodecModel (4 architectural stages, D=128; 40,860 HF downloads).",
  "mechanisms": [
    "EncodecModel backbone (encodec)",
    "4 architectural stages with D=128",
    "Subfamily family grammar: Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)"
  ],
  "defaultDims": {
    "hidden": 128
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "EncodecModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "Neural Audio Codec",
        "detail": "D=128 - EncodecModel"
      }
    ],
    "stageOverrides": {
      "cod_trans": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Optional Semantic Transformer Bottleneck (Mimi Split-RVQ)",
            "sublabel": "D=128",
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
    "focusLabel": "EnCodec 24kHz Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "cod_enc",
        "archetype": "vision_vit"
      },
      {
        "stageId": "cod_trans",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "cod_quant",
        "archetype": "rvq_codec"
      },
      {
        "stageId": "cod_dec",
        "archetype": "flow_tts"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "EnCodec 24kHz Live Walkthrough",
    "focusSummary": "Traces EnCodec 24kHz across Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) (4 architectural stages, D=128).",
    "stageNarrations": {
      "cod_enc": {
        "headline": "EnCodec 24kHz: Streaming Causal SEANet Conv1d + Snake/ELU Downsampler",
        "summary": "Compresses 24kHz mono/stereo waveforms ~320x-1920x via nested dilated residual units and strided Conv1d bottlenecks. Configured on EnCodec 24kHz (D=128).",
        "formula": "z = CausalSEANet_Enc(waveform_24kHz) [stride 2x4x5x6x8]",
        "intuition": "Transforms activations along SEANET ENCODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_trans": {
        "headline": "EnCodec 24kHz: Optional Semantic Transformer Bottleneck (Mimi Split-RVQ)",
        "summary": "Contextualizes encoder frames with causal attention so Level-1 tokens capture linguistic meaning before quantization. Configured on EnCodec 24kHz (D=128).",
        "formula": "z_tr = CausalTransformer(z)",
        "intuition": "Transforms activations along LATENT TR inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_quant": {
        "headline": "EnCodec 24kHz: Multi-Book RVQ / Split-RVQ / FSQ Vector Quantizer",
        "summary": "Discretizes continuous latents into stacked parallel integer streams (e.g. 8-32 codebooks at 12.5-75Hz) or scalar FSQ bins. Configured on EnCodec 24kHz (D=128).",
        "formula": "z_q = SemVQ(z_tr)_1 + sum_{q=2..Q} AcousticRVQ(r_{q-1})_q",
        "intuition": "Transforms activations along RVQ / FSQ inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_dec": {
        "headline": "EnCodec 24kHz: Mirrored SEANet ConvTranspose1d / Vocos Waveform Decoder",
        "summary": "Reconstructs crisp continuous audio waveforms from summed quantized embeddings using upsampling ConvTranspose1d blocks. Configured on EnCodec 24kHz (D=128).",
        "formula": "wav_hat = SEANet_Dec(z_q)",
        "intuition": "Transforms activations along WAVE DECODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      }
    }
  }
})
