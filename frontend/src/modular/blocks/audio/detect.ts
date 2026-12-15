import type { ConcreteTopologyNode, DomainFamilyId } from '../../../engine/domains/types'
import type { BlockDetectContext } from '../types'

export type AudioBlueprintKind = 'audio_frontend' | 'rvq_codebook' | 'vocoder_synth'

export interface AudioDetectedSpec {
  hiddenSize: number
  hasFrontend: boolean
  hasRvq: boolean
  hasVocoder: boolean
}

export function inferAudioComponentKind(
  node: Pick<ConcreteTopologyNode, 'id' | 'label' | 'badge' | 'summary' | 'componentKind' | 'opKind'>,
  domainFamily?: DomainFamilyId,
  subfamilyId = '',
): AudioBlueprintKind | null {
  if (
    node.componentKind === 'audio_frontend' ||
    node.componentKind === 'rvq_codebook' ||
    node.componentKind === 'vocoder_synth'
  ) {
    return node.componentKind
  }
  const text = `${node.id} ${node.label} ${node.badge} ${node.summary} ${subfamilyId}`.toLowerCase()
  if (/rvq|codebook|quantiz|vector quant|fsq/.test(text)) return 'rvq_codebook'
  if (/vocoder|hifigan|bigvgan|vocos|istft|waveform synth/.test(text)) return 'vocoder_synth'
  if (
    domainFamily === 'audio' &&
    (node.opKind === 'io' || node.opKind === 'embed' || /mel|stft|spectrogram|waveform|conformer/.test(text))
  ) {
    return 'audio_frontend'
  }
  return null
}

export function detectAudio(ctx: BlockDetectContext): AudioDetectedSpec | null {
  const { spec } = ctx
  const ir = spec.subfamilyGraph
  const family = ir?.domainFamily ?? spec.domainClassification?.domainFamily
  const sfId = ir?.subfamilyId ?? ''
  let hasFrontend = false
  let hasRvq = false
  let hasVocoder = false
  for (const node of ir?.nodes ?? []) {
    const k = inferAudioComponentKind(node, family, sfId)
    if (k === 'audio_frontend') hasFrontend = true
    if (k === 'rvq_codebook') hasRvq = true
    if (k === 'vocoder_synth') hasVocoder = true
  }
  if (family !== 'audio' && !hasFrontend && !hasRvq && !hasVocoder) {
    return null
  }
  return {
    hiddenSize: spec.hidden_size || 768,
    hasFrontend: hasFrontend || family === 'audio',
    hasRvq,
    hasVocoder,
  }
}
