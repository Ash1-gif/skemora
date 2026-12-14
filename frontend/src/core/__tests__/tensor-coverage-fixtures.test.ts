import { describe, expect, it } from 'vitest'
import qwen25Json from '../../../tests/fixtures/manifests/qwen2.5-1.5b-instruct.json'
import smolJson from '../../../tests/fixtures/manifests/smollm2-1.7b.json'
import qwen3MoeJson from '../../../tests/fixtures/manifests/qwen3-30b-a3b.json'
import deepseekJson from '../../../tests/fixtures/manifests/deepseek-v3.json'
import jambaJson from '../../../tests/fixtures/manifests/jamba-hybrid.json'
import fluxJson from '../../../tests/fixtures/manifests/flux.1-dev.json'
import chatttsJson from '../../../tests/fixtures/manifests/chattts.json'
import qwen25VlJson from '../../../tests/fixtures/manifests/qwen2.5-vl-7b.json'
import type { SafeTensorsManifest } from '../ir'
import { resolveFromManifestAsync } from '../resolver'

interface FixtureExpectation {
  name: string
  manifest: SafeTensorsManifest
  expectedFamily: string
  minVariants: number
  minBeats: number
  minCoveragePct: number
}

const FIXTURES: FixtureExpectation[] = [
  { name: 'Qwen/Qwen2.5-1.5B-Instruct', manifest: qwen25Json as SafeTensorsManifest, expectedFamily: 'text', minVariants: 1, minBeats: 6, minCoveragePct: 98 },
  { name: 'HuggingFaceTB/SmolLM2-1.7B', manifest: smolJson as SafeTensorsManifest, expectedFamily: 'text', minVariants: 1, minBeats: 6, minCoveragePct: 98 },
  { name: 'Qwen/Qwen3-30B-A3B', manifest: qwen3MoeJson as SafeTensorsManifest, expectedFamily: 'text', minVariants: 1, minBeats: 6, minCoveragePct: 98 },
  { name: 'deepseek-ai/DeepSeek-V3', manifest: deepseekJson as SafeTensorsManifest, expectedFamily: 'text', minVariants: 2, minBeats: 7, minCoveragePct: 98 },
  { name: 'ai21labs/AI21-Jamba-Mini-1.6', manifest: jambaJson as SafeTensorsManifest, expectedFamily: 'text', minVariants: 2, minBeats: 6, minCoveragePct: 98 },
  { name: 'black-forest-labs/FLUX.1-dev', manifest: fluxJson as SafeTensorsManifest, expectedFamily: 'vision', minVariants: 1, minBeats: 5, minCoveragePct: 98 },
  { name: '2Noise/ChatTTS', manifest: chatttsJson as SafeTensorsManifest, expectedFamily: 'audio', minVariants: 1, minBeats: 5, minCoveragePct: 98 },
  { name: 'Qwen/Qwen2.5-VL-7B-Instruct', manifest: qwen25VlJson as SafeTensorsManifest, expectedFamily: 'multimodal', minVariants: 1, minBeats: 6, minCoveragePct: 98 },
]

describe('Phase 6 Real-World SafeTensors Manifest Fixtures (>=98% Coverage Gate)', () => {
  it.each(FIXTURES)('resolves $name with >= $minCoveragePct% coverage and >= $minBeats storyboard beats', async f => {
    const res = await resolveFromManifestAsync({ repoId: f.manifest.modelId ?? f.name, manifest: f.manifest })
    expect(res.status).toBe('resolved')
    if (res.status === 'resolved') {
      expect(res.graph.familyId).toBe(f.expectedFamily)
      expect(res.graph.tensorCoveragePct).toBeGreaterThanOrEqual(f.minCoveragePct)
      expect(res.graph.variants.length).toBeGreaterThanOrEqual(f.minVariants)
      expect(res.storyboard.beats.length).toBeGreaterThanOrEqual(f.minBeats)
    }
  })
})
