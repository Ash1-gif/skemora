import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/canary-1b-v2",
  "archKey": "nvidia_canary_1b_v2_arch",
  "family": "audio",
  "subfamilyId": "audio.fastconformer_aed",
  "priority": "P2",
  "displayName": "Nvidia Canary 1B v2 / Nemotron ASR",
  "paperOrFamily": "nvidia - FastConformer Attention Encoder-Decoder (Canary)",
  "summary": "Nvidia Canary 1B v2 / Nemotron ASR (nvidia/canary-1b-v2) implements FastConformer Attention Encoder-Decoder (Canary) via CanaryForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 242,933 HF downloads).",
  "mechanisms": [
    "CanaryForConditionalGeneration backbone (canary)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: FastConformer Attention Encoder-Decoder (Canary)"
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
        "detail": "CanaryForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "FastConformer Attention",
        "detail": "CanaryForConditionalGeneration"
      }
    ],
    "stageOverrides": {
      "ca_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "FastConformer Bidirectional Encoder Stack (Canary)",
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
      },
      "ca_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Multitask Cross-Attention Transformer Decoder (ASR / AST)",
            "sublabel": "[B, L_txt, D]",
            "kind": "cross_attn",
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
    "focusLabel": "Nvidia Canary 1B v2 / Nemotron ASR Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "ca_sub",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "ca_enc",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "ca_dec",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "ca_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Nvidia Canary 1B v2 / Nemotron ASR Live Walkthrough",
    "focusSummary": "Traces Nvidia Canary 1B v2 / Nemotron ASR across FastConformer Attention Encoder-Decoder (Canary) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ca_sub": {
        "headline": "Nvidia Canary 1B v2 / Nemotron ASR: 8x Depthwise FastConformer Subsampling + Task/Lang Prompts",
        "summary": "Compresses 10ms Mel frames 8x into compact acoustic vectors while preserving phoneme boundaries. Configured on Nvidia Canary 1B v2 / Nemotron ASR (multi-stage latent tensor pipeline).",
        "formula": "H_0 = DwConv2d_8x(LogMel) + RelPos",
        "intuition": "Transforms activations along 8X SUBSAMPLE inside FastConformer Attention Encoder-Decoder (Canary)."
      },
      "ca_enc": {
        "headline": "Nvidia Canary 1B v2 / Nemotron ASR: FastConformer Bidirectional Encoder Stack (Canary)",
        "summary": "Runs Macaron attention + depthwise conv Conformer blocks over the compressed audio sequence. Configured on Nvidia Canary 1B v2 / Nemotron ASR (multi-stage latent tensor pipeline).",
        "formula": "Z_enc = FastConformer_L(H_0)",
        "intuition": "Transforms activations along FASTCONFORMER inside FastConformer Attention Encoder-Decoder (Canary)."
      },
      "ca_dec": {
        "headline": "Nvidia Canary 1B v2 / Nemotron ASR: Multitask Cross-Attention Transformer Decoder (ASR / AST)",
        "summary": "Conditions autoregressive generation on explicit control tokens (<en>, <transcribe>/<translate>, <pnc>) while cross-attending Z_enc. Configured on Nvidia Canary 1B v2 / Nemotron ASR (multi-stage latent tensor pipeline).",
        "formula": "H_dec = CrossAttn(CausalAttn([<src>, <task>, <tgt>, Y]), Z_enc)",
        "intuition": "Transforms activations along TASK XATTN DEC inside FastConformer Attention Encoder-Decoder (Canary)."
      },
      "ca_head": {
        "headline": "Nvidia Canary 1B v2 / Nemotron ASR: Multi-Language SentencePiece Transcript & Translation Head",
        "summary": "Outputs punctuated ASR transcripts or translated text across supported European/global languages. Configured on Nvidia Canary 1B v2 / Nemotron ASR (multi-stage latent tensor pipeline).",
        "formula": "logits = Linear(H_dec)",
        "intuition": "Transforms activations along AED VOCAB HEAD inside FastConformer Attention Encoder-Decoder (Canary)."
      }
    }
  }
})
