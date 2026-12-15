/**
 * Composable Domain Sub-Step Expander (`src/modular/primitives/composableExpander.ts`).
 *
 * Replaces monolithic `engine/domains/componentLibrary.ts` by assembling the clean modular
 * blueprint slices (`generative`, `audio`, `specialized`, `composableShared`) without changing
 * any expanded `flow_${node.id}` or `flow_${node.id}__${step.id}` Atlas binding IDs.
 */
import type { ArchSpec } from '../../engine/spec'
import type { ComponentKind, ConcreteTopologyNode, StepVisualKind, SubfamilyEngineIR } from '../../engine/domains/types'
import type { FlowAnimationKind } from '../../engine/semantic/flowSimulation'
import type { ExpandedSubStepSpec, SubStepBlueprint } from './blueprintTypes'
import { COMPOSABLE_SHARED_BLUEPRINTS } from './composableShared'
import {
  collectBlockComposableBlueprints,
  inferAudioComponentKind,
  inferDitComponentKind,
  inferSpecializedComponentKind,
  inferUnetComponentKind,
  inferVaeComponentKind,
} from '../blocks'

export type { ExpandedSubStepSpec }

const COMPONENT_BLUEPRINTS: Record<ComponentKind, SubStepBlueprint[]> = {
  ...COMPOSABLE_SHARED_BLUEPRINTS,
  ...(collectBlockComposableBlueprints() as Omit<
    Record<ComponentKind, SubStepBlueprint[]>,
    keyof typeof COMPOSABLE_SHARED_BLUEPRINTS
  >),
}

export function inferComponentKind(node: ConcreteTopologyNode, ir: SubfamilyEngineIR): ComponentKind {
  if (node.componentKind) return node.componentKind
  const vaeKind = inferVaeComponentKind(node, ir.subfamilyId)
  if (vaeKind) return vaeKind
  const ditKind = inferDitComponentKind(node, ir.subfamilyId)
  if (ditKind) return ditKind
  const unetKind = inferUnetComponentKind(node, ir.subfamilyId)
  if (unetKind) return unetKind
  const audioKind = inferAudioComponentKind(node, ir.domainFamily, ir.subfamilyId)
  if (audioKind) return audioKind
  const specializedKind = inferSpecializedComponentKind(node, ir.domainFamily, ir.subfamilyId)
  if (specializedKind) return specializedKind

  const text = `${node.id} ${node.label} ${node.badge} ${node.summary} ${ir.subfamilyId}`.toLowerCase()

  if (/clip|text_enc|prompt_enc|t5_enc|cond_enc/.test(text) && node.opKind !== 'cross_attention') {
    return 'clip_text_encoder'
  }
  if (node.opKind === 'moe' || /mixture of experts|\bmoe\b|router|sparse expert/.test(text)) return 'moe_router'
  if (node.opKind === 'cross_attention' || /cross-attn|cross_attn|cross attention/.test(text)) return 'cross_attention'
  if (node.opKind === 'ssm' || /mamba|ssm|state space|hyena|s4|s5|retnet/.test(text)) return 'ssm_scan'
  if (/deltanet|xlstm|rwkv|linear.*attn|gla|gated linear/.test(text)) return 'linear_rnn'
  if (node.opKind === 'attention') return 'attention_block'
  if (node.opKind === 'rnn') return 'linear_rnn'
  if (node.opKind === 'head' || node.opKind === 'pool' || node.opKind === 'renderer') return 'task_head'
  if (node.opKind === 'embed' || node.opKind === 'io') return 'token_embed'
  return 'attention_block'
}

export function expandComposableNodeSteps(
  node: ConcreteTopologyNode,
  ir: SubfamilyEngineIR,
  spec: ArchSpec,
  _edgeCtx: { prevIds: string[]; nextIds: string[] },
  stageIdx: number,
  totalStages: number
): ExpandedSubStepSpec[] {
  const H = spec.hidden_size || 768
  const L = spec.num_layers || 12
  const kind = inferComponentKind(node, ir)
  const chapter = `${ir.domainLabel} · ${node.label}`

  if (node.subSteps && node.subSteps.length > 0) {
    return node.subSteps.map((st, sIdx) => {
      const layerRange: [number, number] | undefined = st.layerRange
        ? st.layerRange
        : sIdx === node.subSteps!.length - 1 && node.repeatCount > 1
          ? [0, node.repeatCount - 1]
          : undefined
      const vKind: StepVisualKind = st.visualKind ?? node.visualKind ?? (layerRange ? 'layer_stack' : 'norm')
      const aKind: FlowAnimationKind =
        vKind === 'tokens'
          ? 'tokens'
          : vKind === 'embed'
            ? 'embed'
            : vKind === 'softmax'
              ? 'softmax'
              : vKind === 'moe'
                ? 'moe'
                : vKind === 'qkv'
                  ? 'qkv'
                  : vKind === 'swiglu'
                    ? 'swiglu'
                    : vKind === 'logits'
                      ? 'logits'
                      : vKind === 'patchify' || vKind === 'conv_scan' || vKind === 'vae_spatial'
                        ? 'patchify'
                        : vKind === 'merger' || vKind === 'unet_skip'
                          ? 'merger'
                          : vKind === 'residual' || vKind === 'denoising_loop'
                            ? 'residual'
                            : 'norm'

      return {
        id: `flow_${node.id}__${st.id}`,
        title: st.label,
        subtitle: `${st.badge} · ${st.summary}`,
        formula: st.formula,
        tensorShape: st.shapeExpr || node.shapeStr,
        role: sIdx === 0 && stageIdx === 0 ? 'input' : sIdx === node.subSteps!.length - 1 && stageIdx === totalStages - 1 ? 'output' : 'activation',
        animationKind: aKind,
        previewKind: st.previewKind ?? node.previewKind,
        layerRange,
        dwell: layerRange ? Math.min(4, 1.1 + (layerRange[1] - layerRange[0] + 1) * 0.14) : 1.3,
        richMeta: {
          chapter,
          headline: st.label,
          body: st.body?.length ? st.body : [st.summary, `Active stage ${stageIdx + 1}/${totalStages} in ${ir.subfamilyTitle}.`],
          legend: [
            { role: 'weight', text: `Blue weights / operators inside ${node.label}.` },
            { role: 'act', text: `Green tensor activations (${st.shapeExpr || node.shapeStr}).` },
          ],
          analogy: st.analogy,
          visualKind: vKind,
          componentKind: kind,
          layerWords: st.layerWords,
          repeatCount: node.repeatCount,
          tensorPatterns: st.tensorPatterns?.length ? st.tensorPatterns : node.tensorPatterns,
          flopsEstimate: Math.round(H * H * 4),
        },
      }
    })
  }

  const blueprints = COMPONENT_BLUEPRINTS[kind] ?? COMPONENT_BLUEPRINTS.attention_block
  const vaeFactor =
    spec.vae_downsample_factor && spec.vae_downsample_factor > 0 ? spec.vae_downsample_factor : 8
  return blueprints.map((bp, bIdx) => {
    const isRepeat = Boolean(bp.isCascade && node.repeatCount > 1)
    const layerRange: [number, number] | undefined = isRepeat ? [0, node.repeatCount - 1] : undefined
    const vKind: StepVisualKind = bIdx === 0 && node.visualKind ? node.visualKind : bp.visualKind
    const shapeStr = bp.shape(node, H, vaeFactor)
    const patterns = Array.from(new Set([...(bp.tensorPatterns ?? []), ...node.tensorPatterns]))

    return {
      id: `flow_${node.id}_${bp.suffix}`,
      title: bp.title(node, H, L, vaeFactor),
      subtitle: `${node.badge} · ${node.summary}`,
      formula: bp.formula(node, vaeFactor),
      tensorShape: shapeStr,
      role: bp.role,
      animationKind: bp.animKind,
      previewKind: bp.previewKind ?? node.previewKind,
      layerRange,
      dwell: isRepeat ? Math.min(4, 1.1 + node.repeatCount * 0.14) : 1.3,
      richMeta: {
        chapter,
        headline: bp.headline(node, H, L, vaeFactor),
        body: bp.body(node, ir, H, L, vaeFactor),
        legend: bp.legend,
        analogy: bp.analogy,
        visualKind: vKind,
        componentKind: kind,
        layerWords: bp.layerWords,
        repeatCount: node.repeatCount,
        tensorPatterns: patterns,
        flopsEstimate: Math.round(H * H * 4),
      },
    }
  })
}
