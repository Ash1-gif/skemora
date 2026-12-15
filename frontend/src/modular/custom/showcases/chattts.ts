import type { CustomShowcaseRecord } from '../types'

const CHATTTS_SHOWCASE: CustomShowcaseRecord = {
  id: 'chattts',
  repoIds: ['2Noise/ChatTTS'],
  mode: 'bespoke',
  family: 'audio',
  subfamilyId: 'audio.flow_diffusion_tts',
  archetypeId: 'audio_cascade',
  displayName: 'ChatTTS (20-Layer Acoustic AR + 4-Level DVAE + Vocos)',
  paperOrFamily: '2Noise ChatTTS Dialogue TTS',
  architectureSummary:
    'Dialogue-tuned conversational TTS combining a 20-layer Llama-style prosodic/acoustic token transformer with speaker-conditioned Discrete VAE (DVAE) VQ latents and a high-rate Vocos iSTFT neural vocoder.',
  distinctiveMechanisms: [
    'Explicit prosody control tokens ([laugh], [uv_break], [lbreak]) modeled inside 20-layer acoustic AR trunk',
    '4-codebook Discrete VAE (DVAE) compresses 24 kHz mel/audio frames cleanly for autoregressive generation',
    'Vocos ConvNeXt backbone + iSTFT head synthesizes 24 kHz waveform without transposed-conv checkerboard artifacts',
  ],
  accentColor: '#db2777',
  liveExplanationFocus:
    'Maps conversational text & laugh/pause tokens through the 20-layer prosodic AR trunk, 4-level DVAE codebook decoding, and Vocos iSTFT synthesis.',
}

export default CHATTTS_SHOWCASE
