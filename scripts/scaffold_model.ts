/**
 * One-Command Sparse Override Scaffolder (`scripts/scaffold_model.ts`).
 * Creates a clean single override file under `frontend/src/catalog/overrides/<slug>.ts`.
 * Usage:
 *   npm --prefix frontend run new:model -- <hf-repo-id> [--subfamily <id>] [--dry-run]
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadSafeTensorsManifest, parseTensorTopology } from '../frontend/src/core/safetensors'
import { resolveFromManifestAsync } from '../frontend/src/core/resolver'
import type { CuratedModelRecord } from '../frontend/src/core/ir'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OVERRIDES_DIR = path.join(ROOT, 'frontend', 'src', 'catalog', 'overrides')

function parseArgs(argv: string[]) {
  let repoId = ''
  let subFamilyId: string | undefined
  let dryRun = false
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--subfamily' && argv[i + 1]) {
      subFamilyId = argv[++i]
    } else if (a === '--dry-run') {
      dryRun = true
    } else if (!a.startsWith('--') && !repoId) {
      repoId = a
    }
  }
  return { repoId, subFamilyId, dryRun }
}

function repoSlug(repoId: string): string {
  const leaf = repoId.split('/').pop() ?? repoId
  return leaf
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function main() {
  const { repoId, subFamilyId, dryRun } = parseArgs(process.argv.slice(2))
  if (!repoId) {
    console.error('Usage: npm --prefix frontend run new:model -- <hf-repo-id> [--subfamily <id>] [--dry-run]')
    process.exit(1)
  }

  console.log(`Fetching SafeTensors manifest for '${repoId}'...`)
  const manifest = await loadSafeTensorsManifest({ repoId, allowClassicalFallback: false })
  const topo = parseTensorTopology(manifest)
  const res = await resolveFromManifestAsync({ repoId, manifest, overrideSubFamilyId: subFamilyId })

  if (res.status === 'unsupported') {
    console.log('\nStatus: UNSUPPORTED')
    console.log(`Reason: ${res.reason}`)
    console.log(`Total Tensors: ${res.tensorSummary.totalTensors}, Layers: ${res.detectedLayerCount}`)
    console.log('Closest family:', res.closestFamilyId)
    console.log('Sample keys:', res.sampleKeys.slice(0, 8))
    process.exit(2)
  }

  const { graph, storyboard } = res
  const nodeIds = graph.nodes.map(n => n.id)
  const beatIds = storyboard.beats.map(b => b.id)

  console.log(`\nMatched Family:     ${graph.familyId}`)
  console.log(`Matched Sub-Family: ${graph.subFamilyId} (${res.resolutionKind})`)
  console.log(`Layer Variants (${graph.variants.length}):`)
  for (const v of graph.variants) {
    console.log(`  - ${v.id}: ${v.label} [${v.layerIndices.length} layers] slots=${JSON.stringify(v.slotTraits)}`)
  }
  console.log(`Tensor Coverage:    ${graph.tensorCoveragePct}% (${graph.claimedTensors.length}/${topo.allTensors.length})`)
  if (graph.unmappedTensors.length > 0) {
    console.log('Unmapped Tensors (first 20):', graph.unmappedTensors.slice(0, 20))
  }
  console.log(`Available nodeIds:  ${nodeIds.slice(0, 24).join(', ')}`)
  console.log(`Available beatIds:  ${beatIds.join(', ')}`)

  const firstNodeId = nodeIds.find(id => id.startsWith('v0.')) ?? nodeIds[0] ?? 'backbone.v0'
  const firstBeatId = beatIds[0] ?? 'macro.overview'

  const record: CuratedModelRecord = {
    repoIds: [repoId],
    displayName: repoId.split('/').pop() ?? repoId,
    extendsSubFamily: graph.subFamilyId,
    curatedSummary: `${repoId} verified ${graph.subFamilyId} checkpoint (${graph.metrics.numLayers} layers, ${graph.tensorCoveragePct}% tensor coverage).`,
    verifiedSpecs: {
      layers: graph.metrics.numLayers,
      ...(graph.metrics.dModel ? { d_model: graph.metrics.dModel } : {}),
      ...(graph.metrics.routedExperts ? { routed_experts: graph.metrics.routedExperts } : {}),
    },
    graphPatches: [
      {
        op: 'annotateNode',
        targetNodeId: firstNodeId,
        badge: 'TODO: non-weight mechanic',
        tooltip: 'Replace with verified runtime behavior not inferable from SafeTensors keys.',
      },
    ],
    explanationPatches: [
      {
        op: 'replaceBeat',
        beatId: firstBeatId,
        patch: {
          insightCallout: 'TODO: replace with quantitative insight or architectural contrast.',
        },
      },
    ],
  }

  if (dryRun) {
    console.log('\n--dry-run override:\n', JSON.stringify(record, null, 2))
    return
  }

  fs.mkdirSync(OVERRIDES_DIR, { recursive: true })
  const outPath = path.join(OVERRIDES_DIR, `${repoSlug(repoId)}.ts`)
  const content = `import { defineModelOverride } from '../types'

// Available nodeIds: ${nodeIds.slice(0, 16).join(', ')}
// Available beatIds: ${beatIds.join(', ')}
export default defineModelOverride(${JSON.stringify(record, null, 2)})
`
  fs.writeFileSync(outPath, content, 'utf8')
  console.log(`\nWrote sparse override to ${path.relative(ROOT, outPath)}.`)
  console.log('Edit graphPatches/explanationPatches before running tests (empty stubs fail CI).')
  console.log('Run `npm --prefix frontend run build` (or prebuild) to refresh catalog index.')
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
