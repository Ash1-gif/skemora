import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['2Noise/ChatTTS'],
  displayName: 'ChatTTS',
  extendsSubFamily: 'audio.flow_diffusion_tts',
  releaseYear: 2024,
  curatedSummary:
    'Conversational speech synthesis pairing a 4-codebook Discrete VAE (dvae) + autoregressive acoustic LLM with a Vocos harmonic/iSTFT decoder and explicit prosody control tokens (laugh, pause, speaker vector).',
  verifiedSpecs: {
    priority: 'P1',
    vq_codebooks: 4,
    vocoder: 'Vocos ConvNeXt + iSTFT',
  },
  graphPatches: [
    {
      op: 'annotateNode',
      targetNodeId: 'backbone',
      badge: 'AR Acoustic + 4-CB DVAE + Vocos',
      tooltip:
        'Generates discrete 4-codebook speech tokens conditioned on text + speaker prompt embeddings, decoded via Vocos ConvNeXt into waveform phase/magnitude.',
    },
  ],
  explanationPatches: [
    {
      op: 'replaceBeat',
      beatId: 'macro.intro',
      patch: {
        title: 'ChatTTS: Conversational AR Acoustic Model + Vocos Synthesis',
        narration:
          'ChatTTS predicts multi-codebook acoustic discrete units conditioned on phoneme/prosody tokens ([laugh], [uv_break]) before reconstructing waveform frames via dvae and Vocos.',
        contrastTag: '4-Codebook Acoustic AR',
      },
    },
    {
      op: 'injectBeatBefore',
      anchorBeatId: 'macro.output',
      beat: {
        id: 'chattts.prosody_conditioning',
        title: 'Speaker Vector & Fine-Grained Prosody Conditioning',
        preset: 2,
        focusNodeIds: ['backbone'],
        formulaLatex: 'z_vq[0..3] = GPT(TextTokens + [SpkEmb, ProsodyTags])',
        narration:
          'Special non-verbal control tags align directly in the AR prompt stream so timing, laughter, and speaker timbre steer the 4-layer dvae codebook predictions cleanly.',
        contrastTag: 'Speaker + Prosody Tags',
        importance: 3,
      },
    },
  ],
})
