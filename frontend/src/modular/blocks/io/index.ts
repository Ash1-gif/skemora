import type { BlockPlugin } from '../types'
import { detectIo, type IoDetectedSpec } from './detect'
import { buildIoHead2D } from './build2d'
import { buildIoOutputHeadStages, narrateIoStage } from './choreography'

export { detectIo, type IoDetectedSpec } from './detect'
export { buildEmbeddings2D, buildIoHead2D } from './build2d'
export { buildIoOutputHeadStages, buildTextPredictions, narrateIoStage } from './choreography'

export const ioBlock: BlockPlugin<IoDetectedSpec> = {
  id: 'block.io',
  role: 'io',
  displayName: 'Tokenizer, Token/Position Embeddings & Output LM/Classifier Head',
  ports: {
    in: ['raw_tokens'],
    out: ['hidden_states', 'logits'],
  },
  noveltyScore: 1,
  motionPrimitives: ['stream', 'softmax_select'],
  detect: detectIo,
  build2D: buildIoHead2D,
  buildFlowStages: buildIoOutputHeadStages,
  narrateStage: narrateIoStage,
}
