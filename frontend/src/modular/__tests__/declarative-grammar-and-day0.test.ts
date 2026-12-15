import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { clearApiCache } from '../../shared/api/api'
import {
  collectDeclarativeBranches,
  compileModelScene,
  computeShapeAlgebra,
  createEvidenceFromFixtures,
  defineArchitecture,
  listDeclarativeArchitectures,
  matchDeclarativeArchitecture,
  parseBlockSchedule,
  preloadAllShowcases,
  preloadAllSubfamilies,
  preloadAtlasBuilder,
} from '../index'
import type { DiagramLayout, WorkspaceState } from '../../engine/semantic/types'

function rectsOverlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
): boolean {
  return !(
    a.x + a.width <= b.x + 1 ||
    b.x + b.width <= a.x + 1 ||
    a.y + a.height <= b.y + 1 ||
    b.y + b.height <= a.y + 1
  )
}

function assertNoBranchOverlap(layout: DiagramLayout, branchNodeId: string): void {
  const branchNode = layout.allNodes.get(branchNodeId)
  expect(branchNode, `expected node ${branchNodeId} in layout`).toBeDefined()
  for (const n of layout.rootNodes) {
    if (n.id === branchNodeId) continue
    expect(
      rectsOverlap(branchNode!, n),
      `branch node ${branchNodeId} overlapped ${n.id}`,
    ).toBe(false)
  }
  for (const ins of layout.magnifiedInsets ?? []) {
    expect(
      rectsOverlap(branchNode!, ins),
      `branch node ${branchNodeId} overlapped inset ${ins.id}`,
    ).toBe(false)
  }
}

describe('Step 5: Name-Agnostic Day-0 Shape Algebra, Declarative Grammar & DataProbe Director', () => {
  beforeAll(async () => {
    await preloadAtlasBuilder()
    await preloadAllSubfamilies()
    await preloadAllShowcases()
  })

  beforeEach(() => {
    clearApiCache()
  })

  it('infers GQA + SwiGLU dimensions for unseen Day-0 fused checkpoint without custom showcase or config.json', () => {
    const tensorMeta = {
      'blocks.0.attn.wqkv': { shape: [6144, 4096], dtype: 'BF16' },
      'blocks.0.attn.o_proj': { shape: [4096, 4096], dtype: 'BF16' },
      'blocks.0.ffn.w13': { shape: [22528, 4096], dtype: 'BF16' },
      'blocks.0.ffn.w2': { shape: [4096, 11264], dtype: 'BF16' },
    }
    const weightMap = Object.fromEntries(Object.keys(tensorMeta).map(k => [k, 'model-00001.safetensors']))
    const ev = createEvidenceFromFixtures({
      repoId: 'newlab/FusedOmega-12B',
      rawConfig: null,
      weightMap,
      tensorMeta,
    })

    expect(ev.algebra.hiddenSize).toBe(4096)
    expect(ev.algebra.hiddenProvenance).toBe('verified_safetensors')
    expect(ev.algebra.intermediateSize).toBe(11264)
    expect(ev.algebra.qkvFused).toBe(true)
    expect(ev.algebra.gateUpFused).toBe(true)
    expect(ev.algebra.mlpGated).toBe(true)
    expect(ev.algebra.mlpExpansionRatio).toBe(2.75)
    expect(ev.algebra.inferredAttentionKind).toBe('GQA')
    expect(ev.algebra.numAttentionHeads).toBe(32)
    expect(ev.algebra.numKvHeads).toBe(8)
    expect(ev.algebra.headDim).toBe(128)
    expect(ev.algebra.kvCacheSavingsPct).toBe(75)

    const scene = compileModelScene(ev)
    expect(scene.archSpec.hidden_size).toBe(4096)
    expect(scene.archSpec.intermediate_size).toBe(11264)
    expect(scene.archSpec.attention.kind).toBe('GQA')
    expect(scene.archSpec.attention.num_heads).toBe(32)
    expect(scene.archSpec.attention.num_kv_heads).toBe(8)

    const state: WorkspaceState = {
      preset: 2,
      expandedIds: new Set(),
      collapsedIds: new Set(),
      selectedLayer: 0,
      selectedVisionLayer: 0,
      activeStage: 'all',
      selectedNodeId: null,
      focusedNodeId: null,
    }
    const layout = scene.computeLayout(state)
    expect(layout.rootNodes.length).toBeGreaterThanOrEqual(4)

    const timeline = scene.buildFlowTimeline({
      prompt: 'Paris',
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    const atlas = scene.buildAtlas({
      tokens: [{ text: 'Paris', tokenId: 1 }],
      grid: null,
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    for (const stage of timeline) {
      expect(atlas.flows.has(stage.id), `Day-0 model missing 3D flow ${stage.id}`).toBe(true)
    }

    expect(scene.dataProbe.modality).toBe('text')
    expect(scene.dataProbe.transitions.length).toBeGreaterThanOrEqual(4)
  })

  it('detects stacked 3D MoE experts and unnamed low-rank MLA bottlenecks via Shape Algebra', () => {
    const tensorMeta = {
      'layers.0.attn.latent_kv': { shape: [512, 4096], dtype: 'BF16' },
      'layers.0.attn.kv_decompress': { shape: [4096, 512], dtype: 'BF16' },
      'layers.0.mlp.experts': { shape: [64, 1408, 4096], dtype: 'BF16' },
    }
    const weightMap = Object.fromEntries(Object.keys(tensorMeta).map(k => [k, 's1.safetensors']))
    const schedule = parseBlockSchedule(weightMap, tensorMeta)
    const alg = computeShapeAlgebra({ rawConfig: null, subConfigs: {}, schedule, tensorMeta })

    expect(alg.routedExperts).toBe(64)
    expect(alg.moeIntermediateSize).toBe(1408)
    expect(alg.inferredMla).toBe(true)
    expect(alg.kvLoraRank).toBe(512)
    expect(alg.inferredAttentionKind).toBe('MLA')
  })

  it('mounts DeepSeek-V3 MTP side branch in 2D, 4-mode export, selectedLayer=3, 3D Atlas, and DataProbe spotlight', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 's1',
      'lm_head.weight': 's3',
    }
    for (let i = 0; i < 4; i++) {
      wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's1'
      wm[`model.layers.${i}.mlp.${i >= 3 ? 'experts.0.gate_proj' : 'gate_proj'}.weight`] = 's1'
    }
    const ev = createEvidenceFromFixtures({
      repoId: 'deepseek-ai/DeepSeek-V3',
      rawConfig: {
        model_type: 'deepseek_v3',
        architectures: ['DeepseekV3ForCausalLM'],
        hidden_size: 7168,
        num_hidden_layers: 6,
        num_attention_heads: 128,
        kv_lora_rank: 512,
        q_lora_rank: 1536,
        qk_nope_head_dim: 128,
        qk_rope_head_dim: 64,
        v_head_dim: 128,
        n_routed_experts: 256,
        num_experts_per_tok: 8,
        n_shared_experts: 1,
        first_k_dense_replace: 3,
        intermediate_size: 18432,
        moe_intermediate_size: 2048,
        vocab_size: 129280,
      },
      weightMap: wm,
    })

    const scene = compileModelScene(ev)
    expect(scene.archSpec.side_branches?.some(b => b.id === 'mtp_head')).toBe(true)

    for (const preset of [1, 2, 3] as const) {
      const state: WorkspaceState = {
        preset,
        expandedIds: new Set(),
        collapsedIds: new Set(),
        selectedLayer: 3,
        selectedNodeId: 'branch_mtp_head',
        focusedNodeId: null,
      }
      const layout = scene.computeLayout(state)
      assertNoBranchOverlap(layout, 'branch_mtp_head')
      const brNode = layout.allNodes.get('branch_mtp_head')
      expect(brNode, `preset ${preset} missing branch_mtp_head node`).toBeDefined()
      expect(brNode!.width).toBeGreaterThanOrEqual(270)
      const interactiveSvg = scene.renderSvg(state, true)
      expect(interactiveSvg).toContain('data-node-id="branch_mtp_head"')
      expect(interactiveSvg).toContain('MTP Lookahead Head (D=1)')
    }

    const modes = scene.exportAll4Modes({ selectedLayer: 3, preset: 2 })
    for (const [modeName, res] of Object.entries(modes)) {
      assertNoBranchOverlap(res.layout, 'branch_mtp_head')
      expect(res.svg, `export mode ${modeName} missing MTP branch SVG label`).toContain('MTP')
    }

    const timeline = scene.buildFlowTimeline({
      prompt: 'Paris',
      preset: 3,
      selectedLayer: 3,
      selectedVisionLayer: 0,
    })
    const atlas = scene.buildAtlas({
      tokens: [{ text: 'Paris', tokenId: 1 }],
      grid: null,
      preset: 3,
      selectedLayer: 3,
      selectedVisionLayer: 0,
    })
    expect(atlas.blocks.some(b => b.id === 'atlas_branch_mtp_head')).toBe(true)
    expect(atlas.flows.has('branch_mtp_head')).toBe(true)
    for (const stage of timeline) {
      expect(atlas.flows.has(stage.id), `missing DeepSeek 3D flow ${stage.id}`).toBe(true)
    }

    const choreography = scene.buildChoreography({
      prompt: 'Paris',
      preset: 3,
      selectedLayer: 3,
      selectedVisionLayer: 0,
    })
    expect(choreography.some(c => c.isSignatureInnovation && c.noveltyScore === 3)).toBe(true)
    expect(scene.dataProbe.transitions.some(t => t.stageId === 'branch_mtp_head')).toBe(true)
  })

  it('supports declarative defineArchitecture() matching with stem + head side branches across 2D & 3D', () => {
    expect(listDeclarativeArchitectures().some(a => a.id === 'qwen4-deltanet-moe-mtp')).toBe(true)

    const customDecl = defineArchitecture({
      id: 'test-ngram-mtp',
      displayName: 'Test Hybrid + N-Gram + MTP',
      familyId: 'text',
      solverId: 'cycle',
      match: {
        modelTypes: ['custom_omega_mtp'],
        requiredTensors: ['omega_ngram\\.weight', 'omega_mtp\\.weight'],
      },
      backbone: { blocks: ['block.attention', 'block.mlp'], cyclePattern: 'periodic' },
      branches: [
        {
          id: 'test_ngram',
          attachTo: 'stem',
          placement: 'side_branch',
          blockId: 'block.io',
          label: 'N-Gram Table',
          badge: 'N-GRAM',
        },
        {
          id: 'test_mtp',
          attachTo: 'head',
          placement: 'side_branch',
          blockId: 'block.io',
          label: 'MTP Lookahead',
          badge: 'MTP',
        },
      ],
    })
    expect(customDecl.id).toBe('test-ngram-mtp')

    const ev = createEvidenceFromFixtures({
      repoId: 'test/Custom-Omega-MTP',
      rawConfig: {
        model_type: 'custom_omega_mtp',
        hidden_size: 2048,
        num_hidden_layers: 4,
        num_attention_heads: 16,
        num_key_value_heads: 2,
        vocab_size: 151936,
      },
      weightMap: {
        'model.embed_tokens.weight': 's1',
        'model.omega_ngram.weight': 's1',
        'model.omega_mtp.weight': 's2',
        'model.layers.0.linear_attn.in_proj_qkvz.weight': 's1',
        'model.layers.1.self_attn.q_proj.weight': 's1',
      },
    })

    const matched = matchDeclarativeArchitecture(ev)
    expect(matched?.id).toBe('test-ngram-mtp')
    expect(collectDeclarativeBranches(matched).length).toBe(2)

    const qwen4Ev = createEvidenceFromFixtures({
      repoId: 'test/Qwen4-Hybrid-Demo',
      rawConfig: {
        model_type: 'qwen4_next',
        hidden_size: 2048,
        num_hidden_layers: 4,
        num_attention_heads: 16,
        num_key_value_heads: 2,
        vocab_size: 151936,
      },
      weightMap: {
        'model.embed_tokens.weight': 's1',
        'model.ngram_memory.weight': 's1',
        'model.mtp.weight': 's2',
        'model.layers.0.linear_attn.in_proj_qkvz.weight': 's1',
      },
    })
    expect(matchDeclarativeArchitecture(qwen4Ev)?.id).toBe('qwen4-deltanet-moe-mtp')

    const scene = compileModelScene(ev)
    const exported = scene.exportAll4Modes({ selectedLayer: 1 })
    assertNoBranchOverlap(exported.preset2.layout, 'branch_test_ngram')
    assertNoBranchOverlap(exported.preset2.layout, 'branch_test_mtp')

    const timeline = scene.buildFlowTimeline({
      prompt: 'Qwen4',
      preset: 3,
      selectedLayer: 1,
      selectedVisionLayer: 0,
    })
    const atlas = scene.buildAtlas({
      tokens: [{ text: 'Qwen4', tokenId: 1 }],
      grid: null,
      preset: 3,
      selectedLayer: 1,
      selectedVisionLayer: 0,
    })
    for (const s of timeline) {
      expect(atlas.flows.has(s.id), `missing declarative branch 3D flow ${s.id}`).toBe(true)
    }
  })

  it('enforces zero any casts and zero three/react/visualization/api leakage in grammar/ and choreography/', () => {
    const rawFiles = import.meta.glob(['../grammar/**/*.ts', '../choreography/**/*.ts'], {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    const entries = Object.entries(rawFiles)
    expect(entries.length).toBeGreaterThanOrEqual(6)
    for (const [filePath, raw] of entries) {
      const src = typeof raw === 'string' ? raw : ''
      expect(src, `disallowed any cast in ${filePath}`).not.toMatch(/:\s*any\b|\bas\s+any\b/)
      const importLines = src
        .split('\n')
        .filter(line => /^\s*(import|export)\b/.test(line))
        .join('\n')
      expect(importLines, `illegal three import in ${filePath}`).not.toMatch(/['"]three['"]/)
      expect(importLines, `illegal visualization/ import in ${filePath}`).not.toMatch(/visualization\//)
      expect(importLines, `illegal react import in ${filePath}`).not.toMatch(/['"]react['"]/)
      expect(importLines, `illegal api.ts import in ${filePath}`).not.toMatch(/shared\/api\/api/)
    }
  })
})
