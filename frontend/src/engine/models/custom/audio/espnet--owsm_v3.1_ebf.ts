import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "espnet/owsm_v3.1_ebf",
  "archKey": "espnet_owsm_v3_1_ebf_arch",
  "family": "audio",
  "subfamilyId": "audio.conformer_transducer",
  "priority": "P5",
  "displayName": "owsm_v3.1_ebf",
  "paperOrFamily": "espnet - FastConformer / Conformer ASR (CTC / RNN-T / TDT)",
  "summary": "owsm_v3.1_ebf (espnet/owsm_v3.1_ebf) implements FastConformer / Conformer ASR (CTC / RNN-T / TDT) via FastConformer / Conformer ASR (4 architectural stages, multi-stage latent tensor pipeline; 87 HF downloads).",
  "mechanisms": [
    "FastConformer / Conformer ASR backbone (conformer_transducer)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: FastConformer / Conformer ASR (CTC / RNN-T / TDT)"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "FastConformer / Conformer ASR"
      }
    ],
    "rightCallouts": [
      {
        "title": "FastConformer / Conformer",
        "detail": "FastConformer / Conformer ASR"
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
    "focusLabel": "owsm_v3.1_ebf Tensor Flow",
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
    "tourTitle": "owsm_v3.1_ebf Live Walkthrough",
    "focusSummary": "Traces owsm_v3.1_ebf across FastConformer / Conformer ASR (CTC / RNN-T / TDT) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "conf_sub": {
        "headline": "owsm_v3.1_ebf: 8x Depthwise Strided Conv2d Acoustic Subsampling",
        "summary": "Reduces 10ms spectrogram frames by 8x (to 80ms acoustic tokens) with causal/chunked depthwise separable convolutions. Configured on owsm_v3.1_ebf (multi-stage latent tensor pipeline).",
        "formula": "H_0 = DwStridedConv2d_8x(LogMel) + ShawRelPos",
        "intuition": "Transforms activations along 8X SUBSAMPLE inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_conv": {
        "headline": "owsm_v3.1_ebf: Macaron Conformer Depthwise Convolution & Local Mixing Module",
        "summary": "Applies local translation-invariant depthwise separable 1D convolutions (kernel 9 or 31) with GLU gating inside every Macaron block. Configured on owsm_v3.1_ebf (multi-stage latent tensor pipeline).",
        "formula": "H_c = PointwiseConv -> GLU -> DepthwiseConv(k=9/31) -> Swish -> PWConv",
        "intuition": "Transforms activations along CONFORMER CONV inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_blk": {
        "headline": "owsm_v3.1_ebf: Macaron Half-FFN + Relative Self-Attention Backbone",
        "summary": "Sandwiches relative-position Multi-Head Self-Attention and ConvModule between twin half-step FFN layers. Configured on owsm_v3.1_ebf (multi-stage latent tensor pipeline).",
        "formula": "y = x + 0.5*FFN1 -> MHSA_RelPos -> ConvMod -> 0.5*FFN2 -> LN",
        "intuition": "Transforms activations along CONFORMER MHSA inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      },
      "conf_joint": {
        "headline": "owsm_v3.1_ebf: CTC / RNN-T / Token-and-Duration Transducer (TDT) Joint Head",
        "summary": "Fuses encoder acoustic frames with label prediction network to emit tokens plus optional TDT multi-frame duration skips. Configured on owsm_v3.1_ebf (multi-stage latent tensor pipeline).",
        "formula": "J = ReLU(EncProj(h_t) + PredNet(y_{<u})) -> TokenLogits + DurLogits",
        "intuition": "Transforms activations along RNN-T / TDT HEAD inside FastConformer / Conformer ASR (CTC / RNN-T / TDT)."
      }
    }
  }
})
