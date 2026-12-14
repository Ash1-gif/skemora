import type { FeaturedModelHint } from './types'

/**
 * Lightweight landing-page quick-picks & offline search hints (~12 repos).
 * All other Hugging Face checkpoints resolve live via the 268 Sub-Family SafeTensors engine.
 */
export const FEATURED_EXAMPLES: readonly FeaturedModelHint[] = [
  { repoId: 'deepseek-ai/DeepSeek-V3', displayName: 'DeepSeek-V3 (671B MLA + MoE)', familyId: 'text', categoryTag: 'MoE' },
  { repoId: 'Qwen/Qwen3-30B-A3B', displayName: 'Qwen3-30B-A3B (QK-Norm MoE)', familyId: 'text', categoryTag: 'MoE' },
  { repoId: 'Qwen/Qwen3-0.6B', displayName: 'Qwen3-0.6B (QK-Norm GQA)', familyId: 'text', categoryTag: 'LLM' },
  { repoId: 'Qwen/Qwen2.5-1.5B-Instruct', displayName: 'Qwen2.5-1.5B (QKV-Bias GQA)', familyId: 'text', categoryTag: 'LLM' },
  { repoId: 'HuggingFaceTB/SmolLM2-1.7B', displayName: 'SmolLM2-1.7B (Edge GQA)', familyId: 'text', categoryTag: 'LLM' },
  { repoId: 'google/gemma-3-4b-it', displayName: 'Gemma 3 4B (5:1 Sliding + Sandwich)', familyId: 'multimodal', categoryTag: 'VLM' },
  { repoId: 'Qwen/Qwen4-35B-A3B', displayName: 'Qwen4-35B-A3B (DeltaNet + M-RoPE)', familyId: 'multimodal', categoryTag: 'VLM' },
  { repoId: 'Qwen/Qwen2.5-VL-7B-Instruct', displayName: 'Qwen2.5-VL-7B (2x2 Merger)', familyId: 'multimodal', categoryTag: 'VLM' },
  { repoId: 'google/siglip-so400m-patch14-384', displayName: 'SigLIP-400M (No CLS + MAP)', familyId: 'vision', categoryTag: 'Vision' },
  { repoId: 'black-forest-labs/FLUX.1-dev', displayName: 'FLUX.1 Dev (MMDiT Flow)', familyId: 'vision', categoryTag: 'Diffusion' },
  { repoId: '2Noise/ChatTTS', displayName: 'ChatTTS (RVQ + Vocos TTS)', familyId: 'audio', categoryTag: 'Audio' },
]
