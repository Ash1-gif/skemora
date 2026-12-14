/**
 * Shared Layer-1 Family Skeleton Factory (`src/families/builder.ts`).
 * Constructs macro topology nodes (input -> stem -> backbone container -> optional branches -> head),
 * claims matching global SafeTensors keys, and emits paradigm-level macro explanation beats.
 * Zero sub-family or model-specific conditionals.
 */
import type {
  ExplanationBeat,
  FamilyBlueprint,
  FamilyBlueprintContext,
  GraphEdge,
  GraphNode,
  MacroLayoutKind,
  SubgraphFragment,
} from '../core/ir'

export interface FamilyBlueprintConfig {
  id: string
  displayName: string
  description: string
  macroLayout: MacroLayoutKind
  requiredSlots: string[]
  optionalSlots: string[]
  inputLabel: string
  stemLabel: string
  backboneLabel: string
  headLabel: string
  outputLabel: string
  defaultGlobalSlots?: Record<string, string>
  layerPrefixPatterns?: string[]
  hasMultimodalTower?: boolean
  multimodalTowerLabel?: string
  hasAuxBranch?: boolean
  auxBranchLabel?: string
  macroNarration: string
  macroContrast: string
}

export function createFamilyBlueprint(cfg: FamilyBlueprintConfig): FamilyBlueprint {
  return {
    id: cfg.id,
    displayName: cfg.displayName,
    description: cfg.description,
    macroLayout: cfg.macroLayout,
    requiredSlots: cfg.requiredSlots,
    optionalSlots: cfg.optionalSlots,
    defaultGlobalSlots: cfg.defaultGlobalSlots,
    layerPrefixPatterns: cfg.layerPrefixPatterns,

    buildSkeleton(ctx: FamilyBlueprintContext): SubgraphFragment {
      const { topology, variantCount } = ctx
      const nLayers = Math.max(1, topology.layerCount)
      const nodes: GraphNode[] = [
        {
          id: 'input',
          role: 'input',
          label: cfg.inputLabel,
          sublabel: `${topology.allTensors.length} SafeTensors · ${nLayers} layers`,
          minPreset: 1,
        },
        {
          id: 'stem',
          role: 'embedding',
          label: cfg.stemLabel,
          minPreset: 1,
          collapsible: true,
        },
        {
          id: 'backbone',
          role: 'group',
          label: `${nLayers}x ${cfg.backboneLabel}`,
          sublabel:
            variantCount > 1
              ? `${variantCount} heterogeneous layer variants`
              : `${nLayers} uniform blocks`,
          minPreset: 1,
          collapsible: true,
          defaultExpanded: true,
        },
        {
          id: 'head',
          role: 'head',
          label: cfg.headLabel,
          minPreset: 1,
          collapsible: true,
        },
        {
          id: 'output',
          role: 'input',
          label: cfg.outputLabel,
          minPreset: 1,
        },
      ]

      const edges: GraphEdge[] = [
        { id: 'edge.in_stem', source: 'input', target: 'stem', kind: 'data', minPreset: 1 },
        { id: 'edge.stem_bb', source: 'stem', target: 'backbone', kind: 'data', minPreset: 1 },
        { id: 'edge.bb_head', source: 'backbone', target: 'head', kind: 'data', minPreset: 1 },
        { id: 'edge.head_out', source: 'head', target: 'output', kind: 'data', minPreset: 1 },
      ]

      if (cfg.hasMultimodalTower && cfg.multimodalTowerLabel) {
        nodes.push({
          id: 'mm_tower',
          role: 'attention',
          label: cfg.multimodalTowerLabel,
          minPreset: 1,
          collapsible: true,
        })
        nodes.push({
          id: 'mm_projector',
          role: 'mixer',
          label: 'Cross-Modal Alignment Projector',
          minPreset: 1,
          collapsible: true,
        })
        edges.push(
          { id: 'edge.mm_proj', source: 'mm_tower', target: 'mm_projector', kind: 'data', minPreset: 1 },
          { id: 'edge.proj_bb', source: 'mm_projector', target: 'backbone', kind: 'control', minPreset: 1 }
        )
      }

      if (cfg.hasAuxBranch && cfg.auxBranchLabel) {
        nodes.push({
          id: 'aux_cond',
          role: 'auxiliary',
          label: cfg.auxBranchLabel,
          minPreset: 1,
          collapsible: true,
        })
        edges.push({ id: 'edge.aux_bb', source: 'aux_cond', target: 'backbone', kind: 'control', minPreset: 1 })
      }

      return {
        nodes,
        edges,
        entryNodeId: 'input',
        exitNodeId: 'output',
      }
    },

    buildMacroBeats(ctx: FamilyBlueprintContext): ExplanationBeat[] {
      const nLayers = ctx.topology.layerCount
      const hasVariants = ctx.variantCount > 1
      const beats: ExplanationBeat[] = [
        {
          id: 'macro.intro',
          title: `${cfg.displayName} Macro Topology`,
          subtitle: `${nLayers} backbone layers · ${ctx.topology.allTensors.length} SafeTensors`,
          preset: 1,
          focusNodeIds: ['input', 'stem', 'backbone', 'head'],
          traceEdges: [
            { edgeId: 'edge.in_stem', tensorShapeLabel: cfg.inputLabel },
            { edgeId: 'edge.bb_head', tensorShapeLabel: cfg.outputLabel },
          ],
          narration: `${cfg.macroNarration} Detected ${nLayers} repeating layer blocks (${ctx.variantCount} structural signature${ctx.variantCount === 1 ? '' : 's'}).`,
          contrastTag: cfg.macroContrast,
          importance: 2,
        },
      ]
      if (hasVariants) {
        beats.push({
          id: 'macro.heterogeneous',
          title: `Heterogeneous Layer Schedule (${ctx.variantCount} Block Variants)`,
          preset: 2,
          focusNodeIds: ['backbone'],
          narration: `Tensor fingerprint clustering across the ${nLayers} layers uncovered ${ctx.variantCount} distinct block signatures interleaved along depth.`,
          contrastTag: `${ctx.variantCount} Layer Variants`,
          importance: 3,
        })
      }
      return beats
    },
  }
}
