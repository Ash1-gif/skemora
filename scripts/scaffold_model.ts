/**
 * One-Command SafeTensors Model Scaffolder (`scripts/scaffold_model.ts`).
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
const PACKS_DIR = path.join(ROOT, 'frontend', 'src', 'catalog', 'packs')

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
  console.log(`\nMatched Family:     ${graph.familyId}`)
  console.log(`Matched Sub-Family: ${graph.subFamilyId} (${res.resolutionKind})`)
  console.log(`Layer Variants (${graph.variants.length}):`)
  for (const v of graph.variants) {
    console.log(`  - ${v.id}: ${v.label} [${v.layerIndices.length} layers] slots=${JSON.stringify(v.slotTraits)}`)
  }
  console.log(`Tensor Coverage:    ${graph.tensorCoveragePct}% (${graph.claimedTensors.length}/${topo.allTensors.length})`)
  if (graph.unmappedTensors.length > 0) {
    console.log(`Unmapped Tensors (first 20):`, graph.unmappedTensors.slice(0, 20))
  }
  console.log(`Available nodeIds:  ${graph.nodes.map(n => n.id).slice(0, 24).join(', ')}`)
  console.log(`Available beatIds:  ${storyboard.beats.map(b => b.id).join(', ')}`)

  const stub: CuratedModelRecord = {
    repoIds: [repoId],
    displayName: repoId.split('/').pop() ?? repoId,
    extendsSubFamily: graph.subFamilyId,
    curatedSummary: `${repoId} SafeTensors-verified ${graph.subFamilyId} checkpoint (${graph.metrics.numLayers} layers, ${graph.tensorCoveragePct}% tensor coverage).`,
    verifiedSpecs: {
      layers: graph.metrics.numLayers,
      ...(graph.metrics.dModel ? { d_model: graph.metrics.dModel } : {}),
      ...(graph.metrics.routedExperts ? { routed_experts: graph.metrics.routedExperts } : {}),
    },
    graphPatches: [],
    explanationPatches: [],
  }

  if (dryRun) {
    console.log('\n--dry-run stub:\n', JSON.stringify(stub, null, 2))
    return
  }

  const famDir = path.join(PACKS_DIR, graph.familyId)
  fs.mkdirSync(famDir, { recursive: true })
  const packPath = path.join(famDir, 'pack-custom.pack.ts')
  let existing: CuratedModelRecord[] = []
  if (fs.existsSync(packPath)) {
    const mod = (await import(packPath)) as { default: CuratedModelRecord[] }
    existing = [...mod.default]
  }
  const idx = existing.findIndex(r => r.repoIds.some(id => id.toLowerCase() === repoId.toLowerCase()))
  if (idx >= 0) existing[idx] = stub
  else existing.push(stub)

  fs.writeFileSync(
    packPath,
    `import { defineModelPack } from '../../types'\n\nexport default defineModelPack(${JSON.stringify(existing, null, 2)})\n`,
    'utf8'
  )
  console.log(`\nAppended stub cleanly to ${path.relative(ROOT, packPath)}.`)
  console.log('Run `npm --prefix frontend run build` (or prebuild) to refresh catalog index.')
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
