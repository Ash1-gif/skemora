import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "hexgrad/Kokoro-82M",
  "archKey": "hexgrad_kokoro_82m_arch",
  "family": "audio",
  "subfamilyId": "audio.neural_vocoder",
  "priority": "P0",
  "displayName": "Kokoro 82M",
  "paperOrFamily": "hexgrad - Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)",
  "summary": "Kokoro 82M (hexgrad/Kokoro-82M) implements Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) via Neural Vocoder & (3 layers, D=512; 14,090,918 HF downloads).",
  "mechanisms": [
    "Neural Vocoder & backbone (neural_vocoder)",
    "3 layers with D=512",
    "Subfamily family grammar: Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 3
  },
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
        "title": "3 layers",
        "detail": "D=512 - Neural Vocoder &"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Kokoro 82M Tensor Flow",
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
    "tourTitle": "Kokoro 82M Live Walkthrough",
    "focusSummary": "Traces Kokoro 82M across Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN) (3 layers, D=512).",
    "stageNarrations": {
      "voc_plbert": {
        "headline": "Kokoro 82M: Acoustic / Style / PLBERT Duration Conditioning Pre-Net",
        "summary": "Prepares aligned Mel frames or StyleTTS/Kokoro linguistic-prosodic features modulated by speaker style vectors. Configured on Kokoro 82M (D=512).",
        "formula": "H_0 = StyleAdaIN(DurationAlignedPhonemes_or_Mel, s_style)",
        "intuition": "Transforms activations along STYLE + MEL COND inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)."
      },
      "voc_conv": {
        "headline": "Kokoro 82M: BiGRU / ConvNeXt Prosody & Pre-Vocoder Feature Refiner",
        "summary": "Shapes micro-prosodic timing, vibrato pitch harmonics, and channel expansion prior to time-domain upsampling. Configured on Kokoro 82M (D=512).",
        "formula": "H_1 = SnakeConvRes(BiLSTM_or_ConvNeXt(H_0))",
        "intuition": "Transforms activations along PROSODY STEM inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)."
      },
      "voc_up": {
        "headline": "Kokoro 82M: Multi-Period & Multi-Scale Residual Generator (HiFi-GAN / BigVGAN)",
        "summary": "Expands 80Hz acoustic frames by 256x-300x using Multi-Receptive Field residual blocks and periodic Snake activations. Configured on Kokoro 82M (D=512).",
        "formula": "H_wave, Spec_mag_phase = MRF_Snake(ConvTranspose1d(H_1))",
        "intuition": "Transforms activations along MRF UPSAMPLER inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)."
      },
      "voc_out": {
        "headline": "Kokoro 82M: Final Phase Reconstruction / iSTFT / Wave Limiter Head",
        "summary": "Combines predicted Fourier magnitude & phase (or direct Conv1d output) into distortion-free speech waveform. Configured on Kokoro 82M (D=512).",
        "formula": "wav = Tanh_or_iSTFT(Spec_mag * exp(i * Spec_phase))",
        "intuition": "Transforms activations along AUDIO OUT inside Neural Vocoder & Harmonic-Plus-iSTFT Synthesis (Kokoro / HiFi-GAN / BigVGAN)."
      }
    }
  }
})
