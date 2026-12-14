import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "inworld/voice-isolator",
  "archKey": "inworld_voice_isolator_arch",
  "family": "audio",
  "subfamilyId": "audio.enhancement_separation",
  "priority": "P3",
  "displayName": "Inworld Voice Isolator",
  "paperOrFamily": "inworld - Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer)",
  "summary": "Inworld Voice Isolator (inworld/voice-isolator) implements Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer) via Hybrid Time-Freq Audio Source (4 architectural stages, multi-stage latent tensor pipeline; 78,857 HF downloads).",
  "mechanisms": [
    "Hybrid Time-Freq Audio Source backbone (enhancement_separation)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer)"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Hybrid Time-Freq Audio Source"
      }
    ],
    "rightCallouts": [
      {
        "title": "Hybrid Time-Freq Audio",
        "detail": "Hybrid Time-Freq Audio Source"
      }
    ],
    "stageOverrides": {
      "sep_xtr": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Dual-Path Time <-> Frequency Cross-Transformer & RoPE Stack",
            "sublabel": "[B, C, T_f, D]",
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
    "focusLabel": "Inworld Voice Isolator Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "sep_t",
        "archetype": "vision_vit"
      },
      {
        "stageId": "sep_f",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "sep_xtr",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "sep_mask",
        "archetype": "flow_tts"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Inworld Voice Isolator Live Walkthrough",
    "focusSummary": "Traces Inworld Voice Isolator across Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "sep_t": {
        "headline": "Inworld Voice Isolator: Time-Domain Waveform U-Net Conv Branch (Phase Preserved)",
        "summary": "Encodes raw time-domain pressure samples directly without discarding fine phase transients. Configured on Inworld Voice Isolator (multi-stage latent tensor pipeline).",
        "formula": "H_t = TimeEncoder_UNet(raw_mix)",
        "intuition": "Transforms activations along WAVEFORM U-NET inside Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer)."
      },
      "sep_f": {
        "headline": "Inworld Voice Isolator: Complex STFT Band-Split / Spectrogram U-Net Branch",
        "summary": "Decomposes audio across sub-band frequency bins (e.g., bass, vocals, cymbals) to isolate overlapping harmonic spectra. Configured on Inworld Voice Isolator (multi-stage latent tensor pipeline).",
        "formula": "H_f = SpecEncoder(ComplexSTFT(raw_mix))",
        "intuition": "Transforms activations along COMPLEX STFT U-NET inside Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer)."
      },
      "sep_xtr": {
        "headline": "Inworld Voice Isolator: Dual-Path Time <-> Frequency Cross-Transformer & RoPE Stack",
        "summary": "Alternates time-domain self-attention, frequency-band attention, and cross-domain coupling (HTDemucs / BS-RoFormer). Configured on Inworld Voice Isolator (multi-stage latent tensor pipeline).",
        "formula": "H_tf = CrossDomainRoPE_L(TimeBranch=H_t, FreqBranch=H_f)",
        "intuition": "Transforms activations along CROSS-DOMAIN TR inside Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer)."
      },
      "sep_mask": {
        "headline": "Inworld Voice Isolator: K-Stem Complex Wiener Mask + Dual Decoder Reconstruction",
        "summary": "Splits K isolated stems (drums, bass, vocals, other - or clean speech vs noise) cleanly into phase-coherent waveforms. Configured on Inworld Voice Isolator (multi-stage latent tensor pipeline).",
        "formula": "stem_k = iSTFT(Mask_k * Mix_STFT) + TimeDec_k(H_tf)",
        "intuition": "Transforms activations along K-STEM DECODER inside Hybrid Time-Freq Audio Source Separation & Denoising (HTDemucs / BS-RoFormer)."
      }
    }
  }
})
