import type { BlockPlugin } from '../types'
import { detectAudio, type AudioDetectedSpec } from './detect'
import { buildAudio2D } from './build2d'
import { AUDIO_BLUEPRINTS, narrateAudioStage } from './choreography'

export {
  detectAudio,
  inferAudioComponentKind,
  type AudioBlueprintKind,
  type AudioDetectedSpec,
} from './detect'
export { buildAudio2D } from './build2d'
export { AUDIO_BLUEPRINTS, narrateAudioStage } from './choreography'

export const audioBlock: BlockPlugin<AudioDetectedSpec> = {
  id: 'block.audio',
  role: 'audio',
  displayName: 'Audio Acoustic Front-End, RVQ Codebook & Vocoder',
  ports: {
    in: ['waveform_or_mel_spectrogram'],
    out: ['rvq_tokens_or_audio_waveform'],
  },
  noveltyScore: 2,
  motionPrimitives: ['patchify', 'route_topk'],
  detect: detectAudio,
  build2D: buildAudio2D,
  narrateStage: narrateAudioStage,
  composableBlueprints: AUDIO_BLUEPRINTS,
}
