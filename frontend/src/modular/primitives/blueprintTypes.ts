import type { FlowAnimationKind, FlowStageRole } from '../../engine/semantic/flowSimulation'
import type { ConcreteTopologyNode, RichFlowStepMeta, StepVisualKind, SubfamilyEngineIR } from '../../engine/domains/types'

export interface ExpandedSubStepSpec {
  id: string
  title: string
  subtitle: string
  formula: string
  tensorShape: string
  role: FlowStageRole
  animationKind: FlowAnimationKind
  previewKind: ConcreteTopologyNode['previewKind']
  layerRange?: [number, number]
  dwell: number
  richMeta: RichFlowStepMeta
}

export interface SubStepBlueprint {
  suffix: string
  title: (node: ConcreteTopologyNode, H: number, L: number) => string
  headline: (node: ConcreteTopologyNode, H: number, L: number) => string
  body: (node: ConcreteTopologyNode, ir: SubfamilyEngineIR, H: number, L: number) => string[]
  legend: Array<{ role: 'io' | 'weight' | 'act' | 'agg' | 'vision' | 'adapter'; text: string }>
  analogy?: string
  formula: (node: ConcreteTopologyNode) => string
  shape: (node: ConcreteTopologyNode, H: number) => string
  role: FlowStageRole
  animKind: FlowAnimationKind
  visualKind: StepVisualKind
  previewKind?: ConcreteTopologyNode['previewKind']
  tensorPatterns?: string[]
  isCascade?: boolean
  layerWords?: [string, string]
}

export const fmt = (n: number) => n.toLocaleString('en-US')
