import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "wanglab/ecg-fm",
  "archKey": "wanglab_ecg_fm_arch",
  "family": "biosignal",
  "subfamilyId": "biosignal.ecg_encoder",
  "priority": "P5",
  "displayName": "ECG-FM",
  "paperOrFamily": "wanglab - 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM)",
  "summary": "ECG-FM (wanglab/ecg-fm) implements 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM) via 12-Lead Cardiac ECG (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "12-Lead Cardiac ECG backbone (ecg_encoder)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM)"
  ],
  "diagram2d": {
    "inputLabel": "Multi-lead / electrode waveforms [B, C_leads, T]",
    "outputLabel": "Clinical event logits, sleep stages, or neural features",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "12-Lead Cardiac ECG"
      }
    ],
    "rightCallouts": [
      {
        "title": "12-Lead Cardiac ECG",
        "detail": "12-Lead Cardiac ECG"
      }
    ],
    "stageOverrides": {
      "ecg_tr": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Rhythm & Beat-Interval Cardiac Transformer Encoder",
            "sublabel": "[B, T_beat, D]",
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
    "focusLabel": "ECG-FM Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "ecg_in",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "ecg_res",
        "archetype": "vision_vit"
      },
      {
        "stageId": "ecg_tr",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "ecg_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ECG-FM Live Walkthrough",
    "focusSummary": "Traces ECG-FM across 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ecg_in": {
        "headline": "ECG-FM: 12-Lead Cardiac Filterbank & Morphological Conv1d Tokenizer (P-QRS-T)",
        "summary": "Separates synchronized 12-lead cardiac millivolt traces into multi-scale kernels tuned to sharp QRS spikes and broader P/T wave repolarization. Configured on ECG-FM (multi-stage latent tensor pipeline).",
        "formula": "Z_0 = MultiScaleConv1d(Lead_12_ECG_500Hz) + LeadPosEmb(I..V6)",
        "intuition": "Transforms activations along 12-LEAD ECG STEM inside 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM)."
      },
      "ecg_res": {
        "headline": "ECG-FM: 1D Residual Dilated Beat-Morphology Feature Pyramid",
        "summary": "Extracts beat-to-beat cardiac waveform shapes and Squeeze-Excite channel balances across limb and precordial leads. Configured on ECG-FM (multi-stage latent tensor pipeline).",
        "formula": "F_beat = ResNet1D_SE(Z_0) [Captures ST elevation, QTc, bundle blocks]",
        "intuition": "Transforms activations along BEAT MORPHOLOGY CNN inside 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM)."
      },
      "ecg_tr": {
        "headline": "ECG-FM: Rhythm & Beat-Interval Cardiac Transformer Encoder",
        "summary": "Detects irregular R-R interval rhythms, paroxysmal atrial fibrillation, and premature ventricular complexes across full strips. Configured on ECG-FM (multi-stage latent tensor pipeline).",
        "formula": "H_ecg = Transformer_L(F_beat) [Models arrhythmias over 10s+ strips]",
        "intuition": "Transforms activations along RHYTHM TRANSFORMER inside 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM)."
      },
      "ecg_head": {
        "headline": "ECG-FM: Multi-Label Arrhythmia, STEMI & Ejection-Fraction Clinical Head",
        "summary": "Classifies life-threatening arrhythmias, ST-elevation myocardial infarction, and silent structural heart biomarkers. Configured on ECG-FM (multi-stage latent tensor pipeline).",
        "formula": "p_diag = Sigmoid(AttentionPool(H_ecg))",
        "intuition": "Transforms activations along CARDIAC DIAG HEAD inside 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM)."
      }
    }
  }
})
