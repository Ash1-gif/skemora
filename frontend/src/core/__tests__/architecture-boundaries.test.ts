import { describe, expect, it } from 'vitest'
import { buildManifestFromIndexJson } from '../safetensors'
import { resolveFromManifestAsync } from '../resolver'

const CORE_SOURCES = import.meta.glob('../**/*.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const TRAIT_SOURCES = import.meta.glob('../../traits/**/*.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const FAMILY_SOURCES = import.meta.glob('../../families/**/*.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const SUBFAMILY_SOURCES = import.meta.glob('../../subfamilies/**/*.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const CATALOG_SOURCES = import.meta.glob('../../catalog/**/*.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

describe('Phase 6 Architecture Boundaries & Bounded UnsupportedModelState', () => {
  it('enforces zero React/Three/visualization or legacy engine/domains|models imports across core, traits, families, subfamilies, and catalog', () => {
    const allModules = [
      ...Object.entries(CORE_SOURCES),
      ...Object.entries(TRAIT_SOURCES),
      ...Object.entries(FAMILY_SOURCES),
      ...Object.entries(SUBFAMILY_SOURCES),
      ...Object.entries(CATALOG_SOURCES),
    ].filter(([p]) => !p.includes('.test.'))

    expect(allModules.length).toBeGreaterThan(50)

    for (const [modPath, src] of allModules) {
      const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')
      expect(code, `${modPath} must not import React or Three.js`).not.toMatch(
        /from\s+['"](?:react|react-dom|three|@react-three[^'"]*)['"]/
      )
      expect(code, `${modPath} must not import legacy engine/domains or engine/models`).not.toMatch(
        /from\s+['"][^'"]*engine\/(?:domains|models)\//
      )
      // Compiler and resolver must remain SafeTensors-only (zero config.json coupling)
      if (modPath.includes('/compiler/') || modPath.includes('/resolver/')) {
        expect(code, `${modPath} must have zero config.json dependency`).not.toMatch(/\bconfig\.json\b|\brawConfig\b/)
      }
      expect(code, `${modPath} must not depend on visualization/`).not.toMatch(
        /from\s+['"][^'"]*visualization\//
      )
    }
  })

  it('resolves unknown or malformed SafeTensors manifests cleanly to bounded UnsupportedModelState without throwing', async () => {
    const unknownManifest = buildManifestFromIndexJson(
      {
        weight_map: {
          'weird_custom_net.alpha_matrix.0.kernel': 'shard-1.safetensors',
          'weird_custom_net.alpha_matrix.1.kernel': 'shard-1.safetensors',
          'weird_custom_net.beta_scalar': 'shard-1.safetensors',
        },
      },
      'unknown-lab/mystery-architecture-v99'
    )

    const res = await resolveFromManifestAsync({ repoId: 'unknown-lab/mystery-architecture-v99', manifest: unknownManifest })
    expect(res.status).toBe('unsupported')
    if (res.status === 'unsupported') {
      expect(res.modelId).toBe('unknown-lab/mystery-architecture-v99')
      expect(res.tensorSummary.totalTensors).toBe(3)
      expect(res.sampleKeys.length).toBe(3)
      expect(typeof res.reason).toBe('string')
    }

    const emptyManifest = buildManifestFromIndexJson({ weight_map: {} }, 'unknown-lab/empty-manifest')
    const emptyRes = await resolveFromManifestAsync({ repoId: 'unknown-lab/empty-manifest', manifest: emptyManifest })
    expect(emptyRes.status).toBe('unsupported')
  })
})
