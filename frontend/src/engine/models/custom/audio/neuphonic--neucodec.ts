import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "neuphonic/neucodec",
  "archKey": "neuphonic_neucodec_arch",
  "family": "audio",
  "subfamilyId": "audio.neural_codec_rvq_fsq",
  "priority": "P3",
  "displayName": "NeuCodec",
  "paperOrFamily": "neuphonic - Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)",
  "summary": "NeuCodec (neuphonic/neucodec) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via NeuCodecModel (4 architectural stages, multi-stage latent tensor pipeline; 59,097 HF downloads).",
  "mechanisms": [
    "NeuCodecModel backbone (neucodec)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "NeuCodecModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "Neural Audio Codec",
        "detail": "NeuCodecModel"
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
            "sublabel": "[B, D_z, T_frame]",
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
    "focusLabel": "NeuCodec Tensor Flow",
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
    "tourTitle": "NeuCodec Live Walkthrough",
    "focusSummary": "Traces NeuCodec across Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "cod_enc": {
        "headline": "NeuCodec: Streaming Causal SEANet Conv1d + Snake/ELU Downsampler",
        "summary": "Compresses 24kHz mono/stereo waveforms ~320x-1920x via nested dilated residual units and strided Conv1d bottlenecks. Configured on NeuCodec (multi-stage latent tensor pipeline).",
        "formula": "z = CausalSEANet_Enc(waveform_24kHz) [stride 2x4x5x6x8]",
        "intuition": "Transforms activations along SEANET ENCODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_trans": {
        "headline": "NeuCodec: Optional Semantic Transformer Bottleneck (Mimi Split-RVQ)",
        "summary": "Contextualizes encoder frames with causal attention so Level-1 tokens capture linguistic meaning before quantization. Configured on NeuCodec (multi-stage latent tensor pipeline).",
        "formula": "z_tr = CausalTransformer(z)",
        "intuition": "Transforms activations along LATENT TR inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_quant": {
        "headline": "NeuCodec: Multi-Book RVQ / Split-RVQ / FSQ Vector Quantizer",
        "summary": "Discretizes continuous latents into stacked parallel integer streams (e.g. 8-32 codebooks at 12.5-75Hz) or scalar FSQ bins. Configured on NeuCodec (multi-stage latent tensor pipeline).",
        "formula": "z_q = SemVQ(z_tr)_1 + sum_{q=2..Q} AcousticRVQ(r_{q-1})_q",
        "intuition": "Transforms activations along RVQ / FSQ inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_dec": {
        "headline": "NeuCodec: Mirrored SEANet ConvTranspose1d / Vocos Waveform Decoder",
        "summary": "Reconstructs crisp continuous audio waveforms from summed quantized embeddings using upsampling ConvTranspose1d blocks. Configured on NeuCodec (multi-stage latent tensor pipeline).",
        "formula": "wav_hat = SEANet_Dec(z_q)",
        "intuition": "Transforms activations along WAVE DECODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      }
    }
  }
})
