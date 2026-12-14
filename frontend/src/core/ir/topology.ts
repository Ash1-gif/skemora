/**
 * Deterministic SafeTensors Structural Topology Contract (`src/core/ir/topology.ts`).
 * Captures global tensors, layer index prefixes, and heterogeneous layer clustering from `weightMap`.
 */

export interface TensorRecord {
  key: string
  relativeKey: string
  shard: string
  shape?: number[]
  dtype?: string
  numel?: number | null
  layerIndex?: number
}

export interface LayerGroupCluster {
  variantId: number
  fingerprint: string
  layerIndices: number[]
  samplePrefix: string
  relativeKeys: string[]
  inferredLabel: string
}

export interface TensorTopology {
  globalTensors: TensorRecord[]
  layerGroups: LayerGroupCluster[]
  layerCount: number
  variantMap: number[]
  layerPrefixes: string[]
  layerTensorsByIndex: Record<number, TensorRecord[]>
  allTensors: TensorRecord[]
  quantizedScaleKeys: string[]
}
