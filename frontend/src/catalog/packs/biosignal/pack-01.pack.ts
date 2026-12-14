import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "wanglab/ecg-fm"
    ],
    "displayName": "ECG-FM",
    "extendsSubFamily": "biosignal.ecg_encoder",
    "curatedSummary": "ECG-FM (wanglab/ecg-fm) implements 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM) via 12-Lead Cardiac ECG (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "wanglab_ecg_fm_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12-Lead Cardiac ECG",
        "tooltip": "ECG-FM (wanglab/ecg-fm) implements 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM) via 12-Lead Cardiac ECG (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ECG-FM Live Walkthrough",
          "narration": "Traces ECG-FM across 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wanglab_ecg_fm_arch.spotlight",
          "title": "ECG-FM: 12-Lead Cardiac Filterbank & Morphological Conv1d Tokenizer (P-QRS-T)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = MultiScaleConv1d(Lead_12_ECG_500Hz) + LeadPosEmb(I..V6)",
          "narration": "Separates synchronized 12-lead cardiac millivolt traces into multi-scale kernels tuned to sharp QRS spikes and broader P/T wave repolarization. Configured on ECG-FM (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along 12-LEAD ECG STEM inside 12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM).",
          "contrastTag": "ECG-FM",
          "importance": 3
        }
      }
    ]
  }
])
