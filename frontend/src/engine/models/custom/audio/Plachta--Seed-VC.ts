import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Plachta/Seed-VC",
  "archKey": "plachta_seed_vc_arch",
  "family": "audio",
  "subfamilyId": "audio.voice_conversion",
  "priority": "P5",
  "displayName": "Seed-VC",
  "paperOrFamily": "Plachta - Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS)",
  "summary": "Seed-VC (Plachta/Seed-VC) implements Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS) via Disentangled Content + Timbre (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Disentangled Content + Timbre backbone (voice_conversion)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Disentangled Content + Timbre"
      }
    ],
    "rightCallouts": [
      {
        "title": "Disentangled Content +",
        "detail": "Disentangled Content + Timbre"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Seed-VC Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "vc_cont",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "vc_timb",
        "archetype": "vision_vit"
      },
      {
        "stageId": "vc_flow",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "vc_syn",
        "archetype": "flow_tts"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Seed-VC Live Walkthrough",
    "focusSummary": "Traces Seed-VC across Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "vc_cont": {
        "headline": "Seed-VC: Speaker-Agnostic Linguistic Content + Normalized F0 Pitch Encoder",
        "summary": "Strips away source speaker identity using bottleneck HuBERT/Whisper features while keeping linguistic words and expressive F0 contour. Configured on Seed-VC (multi-stage latent tensor pipeline).",
        "formula": "C_ling, F0 = HuBERT_Soft(src_wav), NormF0(pitch_src)",
        "intuition": "Transforms activations along CONTENT + F0 inside Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS)."
      },
      "vc_timb": {
        "headline": "Seed-VC: Target Speaker Timbre Conditioning Vector (ECAPA / CAM++)",
        "summary": "Extracts a compact vocal tract timbre embedding from a short clip of the target voice without leaking target words. Configured on Seed-VC (multi-stage latent tensor pipeline).",
        "formula": "s_tgt = L2Norm(SpeakerEncoder(ref_audio))",
        "intuition": "Transforms activations along TARGET TIMBRE inside Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS)."
      },
      "vc_flow": {
        "headline": "Seed-VC: Conditional Flow / Normalizing Flow Acoustic Alignment (CFM / VITS)",
        "summary": "Synthesizes converted acoustic representations combining source timing/words with target speaker timbre via normalizing flows or CFM DiT. Configured on Seed-VC (multi-stage latent tensor pipeline).",
        "formula": "Z_conv = FlowCondition(C_ling, F0, s_tgt)",
        "intuition": "Transforms activations along ACOUSTIC FLOW inside Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS)."
      },
      "vc_syn": {
        "headline": "Seed-VC: F0-Conditioned NSF-HiFiGAN Waveform Resynthesis",
        "summary": "Renders pitch-accurate harmonic excitations with neural source-filter HiFi-GAN blocks in the target voice. Configured on Seed-VC (multi-stage latent tensor pipeline).",
        "formula": "wav_out = NSF_HiFiGAN(Z_conv, F0_shifted)",
        "intuition": "Transforms activations along NSF-HIFIGAN inside Disentangled Content + Timbre Zero-Shot Voice Conversion (RVC / Seed-VC / So-VITS)."
      }
    }
  }
})
