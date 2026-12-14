/**
 * Layer 0 Audio & Biosignal Atomic Traits (`src/traits/audio_signal.ts`):
 * mel_spectrogram, conformer_block, audio_rvq_codec, wav2vec_cnn, biosignal_temporal_conv.
 */
import type { AtomicTrait } from '../core/ir'
import { makeDomainTrait } from './domainHelpers'

export const AUDIO_SIGNAL_TRAITS: AtomicTrait[] = [
  makeDomainTrait({
    id: 'mel_spectrogram',
    category: 'audio_signal',
    displayName: 'Log-Mel / Conv1D Spectral Stem',
    role: 'embedding',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:conv1|mel_filters|stft|spectrogram|subsampling\\.conv).*weight'],
      optionalPatterns: ['(?:conv2).*weight'],
    },
    formulaLatex: 'M_{b,t} = \\log(\\text{Mel}(|\\text{STFT}(x)|^2) + \\epsilon),\\; h = \\text{Conv1D}(M)',
    stageKind: 'audio_mel',
    preset2ChildLabel: 'Time-Frequency Conv1D Downsampling Stem',
    preset3OpLabel: '2x-4x Temporal Stride Compression + GELU',
    contrastTag: 'Time-Freq Envelope',
    defaultBadge: 'Mel + Conv1D Stem',
    tensorInLabel: s => (s.channelsIn ? `[B, ${s.channelsIn}, T_frames]` : '[B, 80..128 Mels, T]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, T/2, ${s.channelsOut}]` : '[B, T\', D]'),
    buildNarration: s =>
      `Projects ${s.channelsIn ?? 80}-bin spectral frames (${s.primaryShapeText}, ${s.kernelShape ?? 'k=3'}) into D=${s.channelsOut ?? 'D'} latent acoustic embeddings while striding frame rate down for downstream blocks.`,
    buildInsightCallout: () =>
      'Strided Conv1D downsampling cuts sequence length 2x–4x before self-attention runs, slashing O(T^2) acoustic memory.',
  }),
  makeDomainTrait({
    id: 'conformer_block',
    category: 'audio_signal',
    displayName: 'Macaron Conformer (MHSA + Depthwise Conv)',
    role: 'attention',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:conv_module|depthwise_conv|pointwise_conv1|ff_macaron).*weight'],
      optionalPatterns: ['(?:self_attn|feed_forward).*weight'],
    },
    formulaLatex: 'h = x + \\tfrac{1}{2}\\text{FFN}_1 + \\text{MHSA} + \\text{DepthConv} + \\tfrac{1}{2}\\text{FFN}_2',
    stageKind: 'conformer',
    preset2ChildLabel: 'Half-Step FFN + Multi-Head Attn + Gated Depthwise Conv',
    preset3OpLabel: 'GLU Pointwise Gate + Swish Depthwise Kernel',
    contrastTag: 'Global + Local Speech',
    defaultBadge: 'Conformer',
    tensorInLabel: s => (s.channelsIn ? `[B, T, ${s.channelsIn}]` : '[B, T, D]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, T, ${s.channelsOut}]` : '[B, T, D]'),
    buildNarration: s =>
      `Sandwiches Multi-Head Self-Attention and a local depthwise convolution (${s.primaryShapeText}, ${s.tensorCount} SafeTensors) between two Macaron half-step FFNs to capture both phoneme boundaries and full-utterance context.`,
    buildInsightCallout: () =>
      'Pairs global attention with local depthwise convolutions—consistently beating pure Transformers on ASR word error rate.',
  }),
  makeDomainTrait({
    id: 'audio_rvq_codec',
    category: 'audio_signal',
    displayName: 'Residual Vector Quantizer (RVQ / FSQ) Codec',
    role: 'router',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:quantizer|codebook|rvq|vq\\.layers).*weight'],
      optionalPatterns: ['(?:in_proj|out_proj|embed_sum).*'],
    },
    formulaLatex: '\\hat{z} = \\sum_{q=1}^{Q} e_{q, \\arg\\min_k \\| r_q - e_{q,k} \\|_2},\\; r_{q+1} = r_q - e_{q, k^*}',
    stageKind: 'rvq_codec',
    preset2ChildLabel: 'Hierarchical Residual Codebook Quantization',
    preset3OpLabel: 'Sequential Residual Error Subtraction (Coarse -> Fine)',
    contrastTag: 'Discrete Neural Audio',
    defaultBadge: 'RVQ Codec',
    tensorInLabel: s => (s.channelsIn ? `[B, T_lat, ${s.channelsIn}]` : '[B, T_lat, D]'),
    tensorOutLabel: s => (s.codebookCount ? `[B, ${s.codebookCount} codebooks, T_lat]` : '[B, Q_books, T_lat]'),
    buildNarration: s =>
      `Quantizes continuous acoustic frames across ${s.codebookCount ?? 'Q'} residual codebooks (${s.primaryShapeText}, ${s.tensorCount} codec tensors) from coarse prosody/semantic identity down to fine waveform detail.`,
    buildInsightCallout: s =>
      `${s.codebookCount ?? 'Multi'}-stage RVQ lets language models predict discrete speech tokens like text at low bitrates (1.5–6 kbps).`,
  }),
  makeDomainTrait({
    id: 'wav2vec_cnn',
    category: 'audio_signal',
    displayName: 'Raw-Waveform Multi-Layer Conv1D Feature Extractor',
    role: 'embedding',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:feature_extractor\\.conv_layers|wav2vec2\\.feature_extractor).*weight'],
      optionalPatterns: ['(?:feature_projection).*weight'],
    },
    formulaLatex: 'z_t = \\text{CNN}_{1D}(\\text{waveform}[0..T_{samples}]),\\; \\text{stride}_{total} = 320',
    stageKind: 'waveform_cnn',
    preset2ChildLabel: '7-Stage Strided 1D Temporal Conv Pyramid (16 kHz -> 50 Hz)',
    preset3OpLabel: 'GroupNorm / LayerNorm Waveform Normalization',
    contrastTag: 'Zero Handcrafted FFT',
    defaultBadge: 'Waveform CNN',
    tensorInLabel: () => '[B, 1, T_samples]',
    tensorOutLabel: s => (s.channelsOut ? `[B, T_50Hz, ${s.channelsOut}]` : '[B, T_50Hz, 512]'),
    buildNarration: s =>
      `Consumes raw 16 kHz PCM samples directly through strided 1D convolutional stages (${s.primaryShapeText}, ${s.tensorCount} SafeTensors) without fixed STFT windows, emitting ~50 Hz acoustic latent frames.`,
    buildInsightCallout: () =>
      'Learns phase-aware sub-millisecond acoustic filters end-to-end instead of discarding phase in fixed Mel spectrograms.',
  }),
  makeDomainTrait({
    id: 'biosignal_temporal_conv',
    category: 'audio_signal',
    displayName: 'Multi-Channel Biosignal (EEG/ECG/EMG) Temporal Conv',
    role: 'mixer',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:spatial_filter|temporal_conv|channel_mixer|eeg_encoder).*weight'],
      optionalPatterns: ['(?:electrode_embed).*weight'],
    },
    formulaLatex: 'H = \\text{DepthConv}_{spatial}(\\text{BandConv}_{1D}(X_{electrodes, t}))',
    stageKind: 'biosignal',
    preset2ChildLabel: 'Spatial Electrode Mixing + Temporal Bandpass Conv',
    preset3OpLabel: 'Cross-Lead Montage Normalization',
    contrastTag: 'Multi-Lead Physiological',
    defaultBadge: 'Biosignal Conv',
    tensorInLabel: s => (s.channelsIn ? `[B, ${s.channelsIn}_leads, T]` : '[B, C_leads, T]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, T_win, ${s.channelsOut}]` : '[B, T_win, D]'),
    buildNarration: s =>
      `Extracts frequency-band waveforms and spatial scalp/limb electrode couplings (${s.primaryShapeText}, ${s.tensorCount} SafeTensors) invariant to small channel timing offsets.`,
    buildInsightCallout: () =>
      'Explicitly separates cross-electrode spatial projection from temporal oscillation filtering (alpha/beta/QRS bands).',
  }),
]
