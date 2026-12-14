import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/bigvgan_v2_24khz_100band_256x",
  "archKey": "nvidia_bigvgan_v2_24khz_100band_256x_arch",
  "family": "audio",
  "subfamilyId": "audio.neural_vocoder",
  "priority": "P3",
  "displayName": "BigVGAN v2",
  "paperOrFamily": "nvidia - Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)",
  "summary": "BigVGAN v2 (nvidia/bigvgan_v2_24khz_100band_256x) implements Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) via Neural Vocoder & (4 architectural stages, multi-stage latent tensor pipeline; 31,312 HF downloads).",
  "mechanisms": [
    "Neural Vocoder & backbone (neural_vocoder)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)"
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
        "detail": "Neural Vocoder &"
      }
    ],
    "rightCallouts": [
      {
        "title": "Neural Vocoder &",
        "detail": "Neural Vocoder &"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BigVGAN v2 Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "voc_plbert",
        "archetype": "vision_vit"
      },
      {
        "stageId": "voc_conv",
        "archetype": "vision_vit"
      },
      {
        "stageId": "voc_up",
        "archetype": "flow_tts"
      },
      {
        "stageId": "voc_out",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "BigVGAN v2 Live Walkthrough",
    "focusSummary": "Traces BigVGAN v2 across Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "voc_plbert": {
        "headline": "BigVGAN v2: Acoustic / Style / PLBERT Duration Conditioning Pre-Net",
        "summary": "Prepares aligned Mel frames or StyleTTS/Kokoro linguistic-prosodic features modulated by speaker style vectors. Configured on BigVGAN v2 (multi-stage latent tensor pipeline).",
        "formula": "H_0 = StyleAdaIN(DurationAlignedPhonemes_or_Mel, s_style)",
        "intuition": "Transforms activations along STYLE + MEL COND inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)."
      },
      "voc_conv": {
        "headline": "BigVGAN v2: BiGRU / ConvNeXt Prosody & Pre-Vocoder Feature Refiner",
        "summary": "Shapes micro-prosodic timing, vibrato pitch harmonics, and channel expansion prior to time-domain upsampling. Configured on BigVGAN v2 (multi-stage latent tensor pipeline).",
        "formula": "H_1 = SnakeConvRes(BiLSTM_or_ConvNeXt(H_0))",
        "intuition": "Transforms activations along PROSODY STEM inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)."
      },
      "voc_up": {
        "headline": "BigVGAN v2: Multi-Period & Multi-Scale Residual Generator (HiFi-GAN / BigVGAN)",
        "summary": "Expands 80Hz acoustic frames by 256x-300x using Multi-Receptive Field residual blocks and periodic Snake activations. Configured on BigVGAN v2 (multi-stage latent tensor pipeline).",
        "formula": "H_wave, Spec_mag_phase = MRF_Snake(ConvTranspose1d(H_1))",
        "intuition": "Transforms activations along MRF UPSAMPLER inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)."
      },
      "voc_out": {
        "headline": "BigVGAN v2: Final Phase Reconstruction / iSTFT / Wave Limiter Head",
        "summary": "Combines predicted Fourier magnitude & phase (or direct Conv1d output) into distortion-free speech waveform. Configured on BigVGAN v2 (multi-stage latent tensor pipeline).",
        "formula": "wav = Tanh_or_iSTFT(Spec_mag * exp(i * Spec_phase))",
        "intuition": "Transforms activations along AUDIO OUT inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)."
      }
    }
  }
})
