import type { EncoderHeadType } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface IoDetectedSpec {
  vocabSize: number | null
  hiddenSize: number
  positional: 'rope' | 'learned' | 'alibi' | 'relative_bias' | 'nope'
  tiedEmbeddings: boolean
  finalLogitSoftcapping: number | null
  encoderHeadType: EncoderHeadType
  numLabels: number | null
  isEncoder: boolean
}

export function detectIo(ctx: BlockDetectContext): IoDetectedSpec | null {
  const { spec, role } = ctx
  if (spec.modality === 'vision') return null
  return {
    vocabSize: spec.vocab_size ?? null,
    hiddenSize: spec.hidden_size,
    positional: spec.positional,
    tiedEmbeddings: Boolean(spec.tied_embeddings),
    finalLogitSoftcapping: spec.final_logit_softcapping ?? null,
    encoderHeadType: spec.encoder_head_type ?? 'pooler',
    numLabels: spec.num_labels ?? null,
    isEncoder: spec.modality === 'encoder_only' || role === 'encoder',
  }
}
