import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "kyutai/mimi",
  "archKey": "kyutai_mimi_arch",
  "family": "audio",
  "subfamilyId": "audio.neural_codec_rvq_fsq",
  "priority": "P2",
  "displayName": "Mimi Audio Codec",
  "paperOrFamily": "kyutai - Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)",
  "summary": "Mimi Audio Codec (kyutai/mimi) implements Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) via MimiModel (8 layers, D=512; 245,393 HF downloads).",
  "mechanisms": [
    "MimiModel backbone (mimi)",
    "8 layers with D=512, 8 heads",
    "Subfamily family grammar: Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 8,
    "heads": 8,
    "kvHeads": 8,
    "intermediate": 2048,
    "contextLength": 8000
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,000 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "8 layers / 8 heads (8 KV)",
        "detail": "D=512 - MimiModel"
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
            "sublabel": "D=512",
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
    "focusLabel": "Mimi Audio Codec Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "cod_enc",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "cod_trans",
        "archetype": "transformer_gqa",
        "headCount": 8
      },
      {
        "stageId": "cod_quant",
        "archetype": "rvq_codec",
        "headCount": 8
      },
      {
        "stageId": "cod_dec",
        "archetype": "flow_tts",
        "headCount": 8
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Mimi Audio Codec Live Walkthrough",
    "focusSummary": "Traces Mimi Audio Codec across Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec) (8 layers, D=512).",
    "stageNarrations": {
      "cod_enc": {
        "headline": "Mimi Audio Codec: Streaming Causal SEANet Conv1d + Snake/ELU Downsampler",
        "summary": "Compresses 24kHz mono/stereo waveforms ~320x-1920x via nested dilated residual units and strided Conv1d bottlenecks. Configured on Mimi Audio Codec (D=512).",
        "formula": "z = CausalSEANet_Enc(waveform_24kHz) [stride 2x4x5x6x8]",
        "intuition": "Transforms activations along SEANET ENCODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_trans": {
        "headline": "Mimi Audio Codec: Optional Semantic Transformer Bottleneck (Mimi Split-RVQ)",
        "summary": "Contextualizes encoder frames with causal attention so Level-1 tokens capture linguistic meaning before quantization. Configured on Mimi Audio Codec (D=512).",
        "formula": "z_tr = CausalTransformer(z)",
        "intuition": "Transforms activations along LATENT TR inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_quant": {
        "headline": "Mimi Audio Codec: Multi-Book RVQ / Split-RVQ / FSQ Vector Quantizer",
        "summary": "Discretizes continuous latents into stacked parallel integer streams (e.g. 8-32 codebooks at 12.5-75Hz) or scalar FSQ bins. Configured on Mimi Audio Codec (D=512).",
        "formula": "z_q = SemVQ(z_tr)_1 + sum_{q=2..Q} AcousticRVQ(r_{q-1})_q",
        "intuition": "Transforms activations along RVQ / FSQ inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      },
      "cod_dec": {
        "headline": "Mimi Audio Codec: Mirrored SEANet ConvTranspose1d / Vocos Waveform Decoder",
        "summary": "Reconstructs crisp continuous audio waveforms from summed quantized embeddings using upsampling ConvTranspose1d blocks. Configured on Mimi Audio Codec (D=512).",
        "formula": "wav_hat = SEANet_Dec(z_q)",
        "intuition": "Transforms activations along WAVE DECODER inside Neural Audio Codec (Mimi / EnCodec / DAC / LiquidCodec)."
      }
    }
  }
})
