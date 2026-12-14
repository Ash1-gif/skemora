import { describe, expect, it } from 'vitest'
import {
  DEFAULT_FLOW_PROMPT,
  buildVisionPatches,
  findFlowStageIndexForNode,
  resolveEffectivePrompt,
  tokenizeEffectivePrompt,
  tokenizePrompt,
  type FlowStage,
} from './flowTypes'

describe('core/explainer flowTypes pure utilities', () => {
  it('tokenizes text deterministically respecting vocab size and fallback prompt', () => {
    expect(resolveEffectivePrompt('   ')).toBe(DEFAULT_FLOW_PROMPT)
    const toks = tokenizeEffectivePrompt('', { vocab_size: 151936 })
    expect(toks.map(t => t.text)).toEqual(['The', 'capital', 'of', 'France', 'is'])
    expect(toks.every(t => t.tokenId > 0 && t.tokenId < 151936)).toBe(true)

    const empty = tokenizePrompt('   ', { vocab_size: 32000 })
    expect(empty).toEqual([])
  })

  it('computes spatial VisionPatchGrid dimensions with CLS, registers, and merge ratio', () => {
    const grid = buildVisionPatches({
      vision: { patch_size: 14, image_size: 448, has_cls_token: true, num_register_tokens: 4, num_channels: 3 },
      projector: { spatial_merge_size: 2 },
    })
    expect(grid.rows).toBe(32)
    expect(grid.cols).toBe(32)
    expect(grid.numPatches).toBe(1024)
    expect(grid.totalVisionTokens).toBe(1029)
    expect(grid.mergedTokens).toBe(256)
  })

  it('matches FlowStage indices both directly and from __mod_ sub-node IDs', () => {
    const stages = [
      { id: 'embed', targetNodeIds: ['embed_tokens'] },
      { id: 'attn', targetNodeIds: ['l0_attn'] },
    ] as FlowStage[]
    expect(findFlowStageIndexForNode(stages, 'l0_attn')).toBe(1)
    expect(findFlowStageIndexForNode(stages, 'l0_attn__mod_0')).toBe(1)
    expect(findFlowStageIndexForNode(stages, 'missing')).toBe(-1)
  })
})
