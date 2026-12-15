import { deltaSteps } from '../../../engine/semantic/delta'
import type { SemanticNode } from '../../../engine/semantic/types'
import { deltaParams } from '../../../engine/spec'
import type { Block2DContext } from '../types'
import type { SsmDetectedSpec } from './detect'

/**
 * Builds 2D SemanticNode subtrees for Gated DeltaNet / SSM / Linear Recurrence layers.
 */
export function buildSsm2D(detected: SsmDetectedSpec, ctx: Block2DContext): SemanticNode {
  const { layerIdx: L, component: comp, idPrefix, hiddenSize: h, helpers } = ctx
  const { tref, findAny, resolveParamInfo } = helpers

  if (detected.delta) {
    const d = detected.delta
    const ts = findAny('linear_attn', 'text')
    const children = deltaSteps(d, h).map((step): SemanticNode => {
      const weights = ts.filter(t => step.weights.test(t.name))
      return {
        id: `${idPrefix}_${step.id}`,
        kind: 'attention_internals',
        label: step.title,
        sublabel: step.subtitle,
        description: step.formula,
        layerIndex: L,
        component: 'text',
        is_expandable: false,
        default_detail_level: 2,
        tensors: weights.map(tref),
        ...resolveParamInfo(weights, null),
      }
    })
    return {
      id: `${idPrefix}_attention`,
      kind: 'attention',
      label: 'Gated DeltaNet',
      sublabel: `${d.keyHeads} key heads · ${d.valueHeads} value heads`,
      component: 'text',
      layerIndex: L,
      is_causal: true,
      is_expandable: true,
      default_detail_level: 1,
      children,
      tensors: ts.map(tref),
      ...resolveParamInfo(ts, deltaParams(d, h)),
      description: 'Updates a recurrent state for each value head using a causal convolution and learned gates.',
      evidence: ts[0]?.name ?? `layer_types[${L}] = linear_attention`,
    }
  }

  const mixerTs = findAny('mamba', comp)
  return {
    id: `${idPrefix}_attention`,
    kind: 'attention',
    label: detected.kind === 'rwkv' ? 'RWKV WKV Recurrence' : 'Mamba Selective SSM',
    sublabel: detected.kind === 'rwkv' ? 'Time-Mix linear recurrence' : 'Input-selective state-space scan',
    badge: 'SSM',
    component: comp,
    layerIndex: L,
    is_causal: true,
    tensors: mixerTs.map(tref),
    ...resolveParamInfo(mixerTs, h * h * 4),
    is_expandable: true,
    default_detail_level: 1,
    description: 'Linear-time sequence mixer maintaining a compact recurrent state across tokens without quadratic KV growth.',
    evidence: mixerTs[0]?.name ?? `${detected.kind}_layer_${L}`,
  }
}
