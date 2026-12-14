import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "CohereLabs/cohere-transcribe-2.0-nano",
  "archKey": "coherelabs_cohere_transcribe_2_0_nano_arch",
  "family": "audio",
  "subfamilyId": "audio.conformer_transducer",
  "priority": "P3",
  "displayName": "Cohere Transcribe 2.0 Nano",
  "paperOrFamily": "CohereLabs - FastConformer / Conformer ASR (CTC / RNN-T / TDT)",
  "summary": "Cohere Transcribe 2.0 Nano (CohereLabs/cohere-transcribe-2.0-nano) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via CohereAsrV2ForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 20,163 HF downloads).",
  "mechanisms": [
    "CohereAsrV2ForConditionalGeneration backbone (cohere_asr_v2)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: FastConformer / Conformer ASR (CTC / RNN-T / TDT)"
  ],
  "defaultDims": {
    "vocab": 16384
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "CohereAsrV2ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "FastConformer / Conformer",
        "detail": "CohereAsrV2ForConditionalGener"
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
            "sublabel": "[B, T/8, D]",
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
    "focusLabel": "Cohere Transcribe 2.0 Nano Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "conf_sub",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "conf_conv",
        "archetype": "vision_vit"
      },
      {
        "stageId": "conf_blk",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "conf_joint",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Cohere Transcribe 2.0 Nano Live Walkthrough",
    "focusSummary": "Traces Cohere Transcribe 2.0 Nano across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "conf_sub": {
        "headline": "Cohere Transcribe 2.0 Nano: 8x Depthwise Strided Conv2d Acoustic Subsampling",
        "summary": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on Cohere Transcribe 2.0 Nano (multi-stage latent tensor pipeline).",
        "formula": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
        "intuition": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_conv": {
        "headline": "Cohere Transcribe 2.0 Nano: Macaron Conformer Depthwise Convolution & Local Mixing Module",
        "summary": "Applies local translation-invariant depthwise separable 1D convolutions (kernel 9 or 31) with GLU gating inside every Macaron block. Configured on Cohere Transcribe 2.0 Nano (multi-stage latent tensor pipeline).",
        "formula": "H_c = PointwiseConv -> GLU -> DepthwiseConv(k=9/31) -> Swish -> PWConv",
        "intuition": "Transforms activations along CONFORMER CONV inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_blk": {
        "headline": "Cohere Transcribe 2.0 Nano: Macaron Half-FFN + Relative Self-Attention Backbone",
        "summary": "Sandwiches relative-position Multi-Head Self-Attention and ConvModule between twin half-step FFN layers. Configured on Cohere Transcribe 2.0 Nano (multi-stage latent tensor pipeline).",
        "formula": "y = x + 0.5*FFN1 -> MHSA_RelPos -> ConvMod -> 0.5*FFN2 -> LN",
        "intuition": "Transforms activations along CONFORMER MHSA inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_joint": {
        "headline": "Cohere Transcribe 2.0 Nano: CTC / RNN-T / Token-and-Duration Transducer (TDT) Joint Head",
        "summary": "Fuses encoder acoustic frames with label prediction network to emit tokens plus optional TDT multi-frame duration skips. Configured on Cohere Transcribe 2.0 Nano (multi-stage latent tensor pipeline).",
        "formula": "J = ReLU(EncProj(h_t) + PredNet(y_{<u})) -> TokenLogits + DurLogits",
        "intuition": "Transforms activations along RNN-T / TDT HEAD inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      }
    }
  }
})
