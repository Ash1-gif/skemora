import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { clearApiCache } from '../../shared/api/api'
import {
  SOLVER_REGISTRY,
  compileModelScene,
  createEvidenceFromFixtures,
  getLayoutSolver,
  listArchetypeEngines,
  measureBlockWithPorts,
  preloadAllShowcases,
  preloadAllSubfamilies,
  preloadAtlasBuilder,
  solveDiagramLayout,
  type SolverId,
} from '../index'
import type { WorkspaceState } from '../../engine/semantic/types'

const DEFAULT_STATE = (preset: 1 | 2 | 3 = 2): WorkspaceState => ({
  preset,
  expandedIds: new Set(),
  collapsedIds: new Set(),
  selectedLayer: 0,
  selectedVisionLayer: 0,
  activeStage: 'all',
  selectedNodeId: null,
  focusedNodeId: null,
})

describe('Step 1: Modular 2D Layout Solvers & Typed Port Contract', () => {
  beforeAll(async () => {
    await preloadAtlasBuilder()
    await preloadAllSubfamilies()
    await preloadAllShowcases()
  })

  beforeEach(() => {
    clearApiCache()
  })

  it('wires all 10 Level-1 Archetypes to the 5 registered LayoutSolvers with 100% registry coverage', () => {
    const archetypes = listArchetypeEngines()
    expect(archetypes.length).toBeGreaterThanOrEqual(10)

    const usedSolvers = new Set<SolverId>()
    for (const arch of archetypes) {
      expect(SOLVER_REGISTRY[arch.solverId], `Unknown solverId on ${arch.id}`).toBeDefined()
      expect(getLayoutSolver(arch.solverId).id).toBe(arch.solverId)
      usedSolvers.add(arch.solverId)
    }

    expect(Array.from(usedSolvers).sort()).toEqual([
      'cycle',
      'dual_column',
      'hourglass',
      'multi_branch',
      'spine',
    ])
  })

  it('enforces pure solver import boundaries and zero unsafe any casts', () => {
    const rawSolvers = import.meta.glob('../solvers/*.ts', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    const entries = Object.entries(rawSolvers)
    expect(entries.length).toBeGreaterThanOrEqual(8)

    for (const [filePath, raw] of entries) {
      const content = typeof raw === 'string' ? raw : ''
      expect(content.length, `${filePath} should load raw source`).toBeGreaterThan(0)
      const importLines = content
        .split('\n')
        .filter(line => /^\s*(import|export)\b/.test(line))
        .join('\n')
      expect(importLines, `${filePath} must not import React`).not.toMatch(/['"]react(['"/])?/)
      expect(importLines, `${filePath} must not import Three.js`).not.toMatch(/['"]three(['"/])?/)
      expect(importLines, `${filePath} must not import visualization/`).not.toMatch(/visualization\//)
      expect(importLines, `${filePath} must not import api.ts`).not.toMatch(/shared\/api\/api/)
      expect(content, `${filePath} must not contain 'as any'`).not.toMatch(/\bas\s+any\b/)
      expect(content, `${filePath} must not contain ': any'`).not.toMatch(/:\s*any\b/)
    }
  })

  it('computes canonical named ports on MeasuredBlock', () => {
    const block = measureBlockWithPorts(
      {
        id: 'attn',
        kind: 'attention',
        label: 'Grouped-Query Attention',
        is_expandable: true,
        default_detail_level: 1,
      },
      470,
      300,
      310,
      96,
      true
    )

    expect(block.node.leftX).toBe(315)
    expect(block.node.rightX).toBe(625)
    expect(block.ports.in).toEqual({ name: 'in', side: 'bottom', x: 470, y: 396 })
    expect(block.ports.out).toEqual({ name: 'out', side: 'top', x: 470, y: 300 })
    expect(block.ports.left).toEqual({ name: 'left', side: 'left', x: 315, y: 348 })
    expect(block.ports.right).toEqual({ name: 'right', side: 'right', x: 625, y: 348 })
    expect(block.ports.cond.side).toBe('left')
    expect(block.ports.residual_out.side).toBe('right')
  })

  it('solves Spine layout (Decoder LLM + 4-mode SVG export + Focus Mode)', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 's1',
      'model.norm.weight': 's1',
    }
    for (let i = 0; i < 4; i++) {
      wm[`model.layers.${i}.self_attn.q_proj.weight`] = 's1'
      wm[`model.layers.${i}.self_attn.k_proj.weight`] = 's1'
      wm[`model.layers.${i}.self_attn.v_proj.weight`] = 's1'
      wm[`model.layers.${i}.self_attn.o_proj.weight`] = 's1'
      wm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1'
      wm[`model.layers.${i}.mlp.up_proj.weight`] = 's1'
      wm[`model.layers.${i}.mlp.down_proj.weight`] = 's1'
    }
    const ev = createEvidenceFromFixtures({
      repoId: 'Qwen/Qwen2.5-1.5B-Instruct',
      rawConfig: {
        model_type: 'qwen2',
        architectures: ['Qwen2ForCausalLM'],
        hidden_size: 1536,
        num_hidden_layers: 28,
        num_attention_heads: 12,
        num_key_value_heads: 2,
        intermediate_size: 8960,
        vocab_size: 151936,
        max_position_embeddings: 32768,
        tie_word_embeddings: true,
      },
      weightMap: wm,
    })

    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('decoder_llm')

    const layout2 = scene.computeLayout(DEFAULT_STATE(2))
    expect(layout2.width).toBeGreaterThanOrEqual(1100)
    expect(layout2.magnifiedInsets?.length).toBe(2)
    expect(layout2.residualRails.length).toBeGreaterThanOrEqual(2)
    expect(layout2.repeatedBlockContainer?.numLayers).toBe(28)

    const focusLayout = scene.computeLayout({
      ...DEFAULT_STATE(2),
      focusedNodeId: 'layer_0_attention',
    })
    expect(focusLayout.rootNodes).toHaveLength(1)
    expect(focusLayout.internalEdges?.length).toBeGreaterThan(0)

    const exported = scene.exportAll4Modes()
    expect(exported.preset1.svg).toContain('<svg')
    expect(exported.preset2.svg).toContain('<svg')
    expect(exported.preset3.svg).toContain('<svg')
    expect(exported.workspace.layout.rootNodes.length).toBeGreaterThan(0)
  })

  it('solves Cycle layout with BlockScheduleIR periodic cycle metadata intact', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 's1',
      'model.norm.weight': 's1',
      'lm_head.weight': 's1',
    }
    for (let i = 0; i < 8; i++) {
      if ((i + 1) % 4 === 0) {
        wm[`model.layers.${i}.self_attn.q_proj.weight`] = 's1'
        wm[`model.layers.${i}.self_attn.k_proj.weight`] = 's1'
        wm[`model.layers.${i}.self_attn.v_proj.weight`] = 's1'
        wm[`model.layers.${i}.self_attn.o_proj.weight`] = 's1'
      } else {
        wm[`model.layers.${i}.linear_attn.in_proj_qkvz.weight`] = 's1'
        wm[`model.layers.${i}.linear_attn.out_proj.weight`] = 's1'
        wm[`model.layers.${i}.linear_attn.A_log`] = 's1'
      }
      wm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1'
      wm[`model.layers.${i}.mlp.down_proj.weight`] = 's1'
    }

    const ev = createEvidenceFromFixtures({
      repoId: 'Qwen/Qwen3-Next-80B-A3B-Instruct',
      rawConfig: {
        model_type: 'qwen3_next',
        architectures: ['Qwen3NextForCausalLM'],
        hidden_size: 2048,
        num_hidden_layers: 8,
        num_attention_heads: 16,
        num_key_value_heads: 2,
        vocab_size: 151936,
      },
      weightMap: wm,
    })

    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('hybrid_ssm')
    expect(ev.schedule.pattern).toBe('periodic_cycle')
    expect(ev.schedule.cyclePeriod).toBe(4)

    const layout = scene.computeLayout(DEFAULT_STATE(2))
    expect(layout.repeatedBlockContainer?.label).toContain('4-layer cycle')
    expect(layout.residualRails.length).toBeGreaterThanOrEqual(2)
  })

  it('solves Dual-Column layout for VLM and Encoder-Decoder without flattening columns', () => {
    const vlmWm: Record<string, string> = {
      'visual.patch_embed.proj.weight': 's1',
      'visual.merger.mlp.0.weight': 's1',
      'visual.blocks.0.attn.qkv.weight': 's1',
      'visual.blocks.0.mlp.gate_proj.weight': 's1',
      'model.embed_tokens.weight': 's1',
      'model.layers.0.self_attn.q_proj.weight': 's1',
      'model.layers.0.mlp.gate_proj.weight': 's1',
      'lm_head.weight': 's1',
    }
    const vlmEv = createEvidenceFromFixtures({
      repoId: 'Qwen/Qwen2.5-VL-7B-Instruct',
      rawConfig: {
        model_type: 'qwen2_5_vl',
        architectures: ['Qwen2_5_VLForConditionalGeneration'],
        hidden_size: 3584,
        num_hidden_layers: 28,
        num_attention_heads: 28,
        num_key_value_heads: 4,
        intermediate_size: 18944,
        vocab_size: 152064,
        vision_config: {
          model_type: 'qwen2_5_vl',
          hidden_size: 1280,
          intermediate_size: 3420,
          depth: 32,
          num_heads: 16,
          patch_size: 14,
          spatial_merge_size: 2,
        },
      },
      weightMap: vlmWm,
    })
    const vlmScene = compileModelScene(vlmEv)
    expect(vlmScene.detection.archetypeId).toBe('vlm_dual_tower')
    const vlmLayout = vlmScene.computeLayout(DEFAULT_STATE(2))
    expect(vlmLayout.visionOuterContainer).toBeDefined()
    expect(vlmLayout.outerContainer).toBeDefined()
    expect(vlmLayout.spineEdges?.some(e => (e.label || '').includes('Visual'))).toBe(true)

    const t5Ev = createEvidenceFromFixtures({
      repoId: 'google/flan-t5-base',
      rawConfig: {
        model_type: 't5',
        architectures: ['T5ForConditionalGeneration'],
        is_encoder_decoder: true,
        d_model: 768,
        d_ff: 2048,
        num_layers: 12,
        num_heads: 12,
        vocab_size: 32128,
      },
      weightMap: {
        'shared.weight': 'model.safetensors',
        'encoder.block.0.layer.0.SelfAttention.q.weight': 'model.safetensors',
        'decoder.block.0.layer.0.SelfAttention.q.weight': 'model.safetensors',
        'decoder.block.0.layer.1.EncDecAttention.q.weight': 'model.safetensors',
      },
    })
    const t5Scene = compileModelScene(t5Ev)
    expect(t5Scene.detection.archetypeId).toBe('encoder_decoder')
    const t5Layout = t5Scene.computeLayout(DEFAULT_STATE(2))
    expect(t5Layout.encoderOuterContainer).toBeDefined()
    expect(t5Layout.outerContainer).toBeDefined()
    expect(t5Layout.spineEdges?.some(e => e.style === 'dashed')).toBe(true)
  })

  it('solves Multi-Branch layout for DiT diffusion (multi-column stages, insets, Focus Mode)', () => {
    const ev = createEvidenceFromFixtures({
      repoId: 'black-forest-labs/FLUX.1-dev',
      rawConfig: null,
      modelIndex: {
        _class_name: 'FluxPipeline',
        transformer: ['diffusers', 'FluxTransformer2DModel'],
        vae: ['diffusers', 'AutoencoderKL'],
        text_encoder: ['transformers', 'CLIPTextModel'],
      },
      subConfigs: {
        transformer: {
          _class_name: 'FluxTransformer2DModel',
          num_layers: 19,
          num_single_layers: 38,
          num_attention_heads: 24,
          attention_head_dim: 128,
        },
        vae: {
          _class_name: 'AutoencoderKL',
          block_out_channels: [128, 256, 512, 512],
          latent_channels: 16,
        },
      },
      safeTensorsSource: 'multi_component_index',
      weightMap: {
        'transformer.transformer_blocks.0.attn.to_q.weight': 'transformer/s1',
        'vae.decoder.conv_in.weight': 'vae/s1',
        'text_encoder.text_model.encoder.layers.0.self_attn.q_proj.weight': 'text_encoder/s1',
      },
    })

    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('diffusion_dit')

    const layout = scene.computeLayout(DEFAULT_STATE(2))
    expect(layout.rootNodes.length).toBeGreaterThanOrEqual(4)
    expect(layout.magnifiedInsets?.length).toBeGreaterThanOrEqual(1)
    expect(layout.externalIO).toBeDefined()

    const focusTargetId = layout.rootNodes[0]?.id
    expect(focusTargetId).toBeTruthy()
    const focusLayout = scene.computeLayout({
      ...DEFAULT_STATE(2),
      focusedNodeId: focusTargetId!,
    })
    expect(focusLayout.rootNodes).toHaveLength(1)
  })

  it('solves Hourglass layout with explicit U-Net skip rails between encoder and decoder stages', () => {
    const ev = createEvidenceFromFixtures({
      repoId: 'stabilityai/stable-diffusion-xl-base-1.0',
      rawConfig: null,
      modelIndex: {
        _class_name: 'StableDiffusionXLPipeline',
        unet: ['diffusers', 'UNet2DConditionModel'],
        vae: ['diffusers', 'AutoencoderKL'],
        text_encoder: ['transformers', 'CLIPTextModel'],
      },
      subConfigs: {
        unet: {
          _class_name: 'UNet2DConditionModel',
          in_channels: 4,
          out_channels: 4,
          block_out_channels: [320, 640, 1280],
          layers_per_block: 2,
          cross_attention_dim: 2048,
        },
        vae: {
          _class_name: 'AutoencoderKL',
          block_out_channels: [128, 256, 512, 512],
          latent_channels: 4,
        },
      },
      safeTensorsSource: 'multi_component_index',
      weightMap: {
        'unet.down_blocks.0.attentions.0.transformer_blocks.0.attn1.to_q.weight': 'unet/s1',
        'unet.mid_block.attentions.0.transformer_blocks.0.attn1.to_q.weight': 'unet/s1',
        'unet.up_blocks.0.attentions.0.transformer_blocks.0.attn1.to_q.weight': 'unet/s1',
        'vae.decoder.conv_out.weight': 'vae/s1',
      },
    })

    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('diffusion_unet')

    const layout = scene.computeLayout(DEFAULT_STATE(2))
    expect(layout.skipRails && layout.skipRails.length).toBeGreaterThanOrEqual(1)
    expect(layout.outerContainer).toBeDefined()
    expect(layout.rootNodes.length).toBeGreaterThanOrEqual(4)

    // Verify auto-dispatch wrapper matches archetype solver output
    const tree = scene.buildSemanticTreeForLayer(0, 0)
    const viaDispatcher = solveDiagramLayout({
      root: tree,
      spec: scene.archSpec,
      state: DEFAULT_STATE(2),
      schedule: scene.evidence.schedule,
      archetypeId: scene.detection.archetypeId,
    })
    expect(viaDispatcher.rootNodes.length).toBe(layout.rootNodes.length)
    expect(viaDispatcher.skipRails?.length).toBe(layout.skipRails?.length)
  })
})
