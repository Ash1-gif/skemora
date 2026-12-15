/**
 * Level-1 Archetype: Audio / Speech Cascade (`audio_cascade`).
 * Handles Whisper, Wav2Vec2, EnCodec/Mimi, Bark, ChatTTS, Parler-TTS, SeamlessM4T.
 */
import type { ArchetypeEngine } from '../types'
import {
  buildNativeAtlas,
  buildPrimitiveEnrichedSteps,
  buildPrimitiveEnrichedTimeline,
  buildPrimitiveEnrichedTree,
  computeNativeLayout,
  narratePrimitiveEnrichedStage,
} from '../llm/shared'

export const AUDIO_CASCADE_ARCHETYPE: ArchetypeEngine = {
  id: 'audio_cascade',
  displayName: 'Audio & Speech Cascade (Spectrogram / Conformer / RVQ Codec / Vocoder)',
  matches(detection) {
    return detection.archetypeId === 'audio_cascade'
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: computeNativeLayout,
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
