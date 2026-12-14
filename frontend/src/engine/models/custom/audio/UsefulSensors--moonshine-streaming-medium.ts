import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "UsefulSensors/moonshine-streaming-medium",
  "archKey": "usefulsensors_moonshine_streaming_medium_arch",
  "family": "audio",
  "subfamilyId": "audio.conformer_transducer",
  "priority": "P3",
  "displayName": "Moonshine v2 Streaming",
  "paperOrFamily": "UsefulSensors - FastConformer / Conformer ASR (CTC / RNN-T / TDT)",
  "summary": "Moonshine v2 Streaming (UsefulSensors/moonshine-streaming-medium) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (14 layers, D=640; 36,941 HF downloads).",
  "mechanisms": [
    "FastConformer / Conformer ASR backbone (moonshine_streaming)",
    "14 layers with D=640, 10 heads",
    "Subfamily family grammar: FastConformer / Conformer ASR (CTC / RNN-T / TDT)"
  ],
  "defaultDims": {
    "hidden": 640,
    "layers": 14,
    "heads": 10,
    "kvHeads": 10,
    "intermediate": 2560,
    "vocab": 32768,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "14 layers / 10 heads (10 KV)",
        "detail": "D=640 - FastConformer / Conformer ASR"
      }
    ],
    "stageOverrides": {
      "conf_blk": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Macaron Half-FFN + Relative Self-Attention Backbone",
            "sublabel": "D=640",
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
    "focusLabel": "Moonshine v2 Streaming Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "conf_sub",
        "archetype": "mel_conformer",
        "headCount": 10
      },
      {
        "stageId": "conf_conv",
        "archetype": "vision_vit",
        "headCount": 10
      },
      {
        "stageId": "conf_blk",
        "archetype": "transformer_gqa",
        "headCount": 10
      },
      {
        "stageId": "conf_joint",
        "archetype": "vision_vit",
        "headCount": 10
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Moonshine v2 Streaming Live Walkthrough",
    "focusSummary": "Traces Moonshine v2 Streaming across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (14 layers, D=640).",
    "stageNarrations": {
      "conf_sub": {
        "headline": "Moonshine v2 Streaming: 8x Depthwise Strided Conv2d Acoustic Subsampling",
        "summary": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on Moonshine v2 Streaming (D=640).",
        "formula": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
        "intuition": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_conv": {
        "headline": "Moonshine v2 Streaming: Macaron Conformer Depthwise Convolution & Local Mixing Module",
        "summary": "Applies local translation-invariant depthwise separable 1D convolutions (kernel 9 or 31) with GLU gating inside every Macaron block. Configured on Moonshine v2 Streaming (D=640).",
        "formula": "H_c = PointwiseConv -> GLU -> DepthwiseConv(k=9/31) -> Swish -> PWConv",
        "intuition": "Transforms activations along CONFORMER CONV inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_blk": {
        "headline": "Moonshine v2 Streaming: Macaron Half-FFN + Relative Self-Attention Backbone",
        "summary": "Sandwiches relative-position Multi-Head Self-Attention and ConvModule between twin half-step FFN layers. Configured on Moonshine v2 Streaming (D=640).",
        "formula": "y = x + 0.5*FFN1 -> MHSA_RelPos -> ConvMod -> 0.5*FFN2 -> LN",
        "intuition": "Transforms activations along CONFORMER MHSA inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_joint": {
        "headline": "Moonshine v2 Streaming: CTC / RNN-T / Token-and-Duration Transducer (TDT) Joint Head",
        "summary": "Fuses encoder acoustic frames with label prediction network to emit tokens plus optional TDT multi-frame duration skips. Configured on Moonshine v2 Streaming (D=640).",
        "formula": "J = ReLU(EncProj(h_t) + PredNet(y_{<u})) -> TokenLogits + DurLogits",
        "intuition": "Transforms activations along RNN-T / TDT HEAD inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      }
    }
  }
})
