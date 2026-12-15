import { defineArchitecture } from './define'

/**
 * Reference <50-line declarative architecture proving multi-mechanism composition
 * (Hybrid DeltaNet + MoE + N-Gram Memory + MTP Head side branches) with zero layout/3D edits.
 */
export const QWEN4_HYBRID_MTP_ARCH = defineArchitecture({
  id: 'qwen4-deltanet-moe-mtp',
  displayName: 'Qwen4 Hybrid DeltaNet + MoE + N-Gram Memory + MTP',
  familyId: 'text',
  solverId: 'cycle',
  match: {
    modelTypes: ['qwen4_next', 'qwen4_moe_mtp'],
    requiredTensors: ['ngram_memory|engram|mtp'],
  },
  stem: 'block.io',
  backbone: {
    blocks: ['block.norm', 'block.ssm', 'block.attention', 'block.moe'],
    cyclePattern: 'periodic',
  },
  head: ['block.norm', 'block.io'],
  branches: [
    {
      id: 'ngram_memory',
      attachTo: 'stem',
      placement: 'side_branch',
      blockId: 'block.io',
      label: 'N-Gram Memory Table',
      badge: 'N-GRAM',
      sublabel: 'O(1) hashed multi-gram lookup fused with token embeddings',
      narration: 'Retrieves static multi-token n-gram memory vectors in parallel with attention.',
    },
    {
      id: 'mtp_head',
      attachTo: 'head',
      placement: 'side_branch',
      blockId: 'block.io',
      label: 'MTP Lookahead Head',
      badge: 'MTP',
      sublabel: 'Speculates t+2 token from final hidden state',
      narration: 'Multi-Token Prediction predicts future token t+2 for speculative decoding.',
    },
  ],
  storyOverrides: {
    highlightBlockIds: ['block.ssm', 'block.moe', 'ngram_memory', 'mtp_head'],
  },
})
