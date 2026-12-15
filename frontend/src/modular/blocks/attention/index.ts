import type { BlockPlugin } from '../types'
import { detectAttention, type AttentionDetectedSpec } from './detect'
import { buildAttention2D } from './build2d'
import {
  buildAttentionFlowStages,
  buildAttentionWalkthroughSteps,
  narrateAttentionStage,
} from './choreography'

export { detectAttention, type AttentionDetectedSpec } from './detect'
export { buildAttention2D } from './build2d'
export {
  buildAttentionFlowStages,
  buildAttentionMatrix,
  buildAttentionWalkthroughSteps,
  narrateAttentionStage,
} from './choreography'

export const attentionBlock: BlockPlugin<AttentionDetectedSpec> = {
  id: 'block.attention',
  role: 'attention',
  displayName: 'Softmax Attention (MHA / GQA / MQA / Sliding / Cross)',
  ports: {
    in: ['normed_hidden_states'],
    out: ['attn_output'],
  },
  noveltyScore: 2,
  motionPrimitives: ['split_heads', 'softmax_select'],
  detect: detectAttention,
  build2D: buildAttention2D,
  buildFlowStages: buildAttentionFlowStages,
  buildWalkthroughSteps: buildAttentionWalkthroughSteps,
  narrateStage: narrateAttentionStage,
}
