import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "MIT/ast-finetuned-audioset-10-10-0.4593",
  "archKey": "mit_ast_finetuned_audioset_10_10_0_4593_arch",
  "family": "audio",
  "subfamilyId": "audio.mel_patch_encoder",
  "priority": "P1",
  "displayName": "Audio Spectrogram Transformer (AST)",
  "paperOrFamily": "MIT - Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT)",
  "summary": "Audio Spectrogram Transformer (AST) (MIT/ast-finetuned-audioset-10-10-0.4593) implements Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT) via ASTForAudioClassification (12 layers, D=768; 1,676,523 HF downloads).",
  "mechanisms": [
    "ASTForAudioClassification backbone (audio-spectrogram-transformer)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "ASTForAudioClassification"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - ASTForAudioClassification"
      }
    ],
    "stageOverrides": {
      "ast_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Bidirectional Audio Spectrogram ViT Encoder (AST / BEATs)",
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
    "focusLabel": "Audio Spectrogram Transformer (AST) Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "ast_patch",
        "archetype": "mel_conformer",
        "headCount": 12
      },
      {
        "stageId": "ast_enc",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "ast_quant",
        "archetype": "rvq_codec",
        "headCount": 12
      },
      {
        "stageId": "ast_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Audio Spectrogram Transformer (AST) Live Walkthrough",
    "focusSummary": "Traces Audio Spectrogram Transformer (AST) across Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT) (12 layers, D=768).",
    "stageNarrations": {
      "ast_patch": {
        "headline": "Audio Spectrogram Transformer (AST): 2D Time-Frequency 16x16 Spectrogram Patch Tokenizer",
        "summary": "Treats the 128-bin Mel spectrogram as a 2D time-frequency image and slices overlapping/non-overlapping 16x16 patches. Configured on Audio Spectrogram Transformer (AST) (D=768).",
        "formula": "Z_0 = [CLS; Distill] + PatchConv2d(LogMel_128xT) + Pos2D",
        "intuition": "Transforms activations along SPEC PATCHES inside Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT)."
      },
      "ast_enc": {
        "headline": "Audio Spectrogram Transformer (AST): Bidirectional Audio Spectrogram ViT Encoder (AST / BEATs)",
        "summary": "Attends globally across all time windows and frequency bands simultaneously to correlate harmonic overtones and temporal rhythms. Configured on Audio Spectrogram Transformer (AST) (D=768).",
        "formula": "H = ViT_L(Z_0)",
        "intuition": "Transforms activations along SPEC VIT STACK inside Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT)."
      },
      "ast_quant": {
        "headline": "Audio Spectrogram Transformer (AST): Discrete Acoustic Tokenizer Supervision (BEATs Iteratives)",
        "summary": "Self-supervised acoustic tokenizers cluster patch representations into discrete semantic sound classes during pretraining. Configured on Audio Spectrogram Transformer (AST) (D=768).",
        "formula": "target_id = AcousticTokenizer(Patch)",
        "intuition": "Transforms activations along BEATs CODEBOOK inside Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT)."
      },
      "ast_head": {
        "headline": "Audio Spectrogram Transformer (AST): Multi-Label AudioSet Event Classification / Embedding Head",
        "summary": "Predicts multi-label acoustic events (speech, music, siren, dog) or L2 embeddings for retrieval. Configured on Audio Spectrogram Transformer (AST) (D=768).",
        "formula": "p_events = Sigmoid(MLP(LayerNorm(H[0])))",
        "intuition": "Transforms activations along EVENT / CLAP HEAD inside Spectrogram 2D Patch Encoder (AST / BEATs / HTSAT)."
      }
    }
  }
})
