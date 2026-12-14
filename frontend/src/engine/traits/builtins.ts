/**
 * Built-in Layer-0 Atomic Traits across Attention, Normalization, Position, FFN/MoE,
 * Diffusion/VAE, and Selective SSM primitives. Every trait computes live quantitative metrics
 * and contrasts its design against canonical Transformer baselines.
 */
import type { ArchSpec } from '../spec'
import type { AtomicTrait, TraitInsight } from './types'

const fmt = (n: number | null | undefined) =>
  typeof n === 'number' && Number.isFinite(n) ? n.toLocaleString('en-US') : '?'

export const BUILTIN_ATOMIC_TRAITS: AtomicTrait[] = [
  {
    id: 'attn.gqa',
    category: 'attention',
    title: 'Grouped-Query Attention (GQA)',
    contrastBaseline: 'Standard Multi-Head Attention (MHA)',
    computeInsights(spec: ArchSpec): TraitInsight {
      const qh = spec.attention?.num_heads ?? 32
      const kvh = Math.max(1, spec.attention?.num_kv_heads ?? qh)
      const groupRatio = Math.max(1, Math.round(qh / kvh))
      const kvSavingsPct = Math.round((1 - kvh / Math.max(1, qh)) * 1000) / 10
      const dh = spec.attention?.head_dim ?? 128
      return {
        traitId: 'attn.gqa',
        category: 'attention',
        title: 'Grouped-Query Attention (GQA)',
        metricBadge: `${groupRatio}:1 GQA (-${kvSavingsPct}% KV)`,
        contrastSummary: `These ${qh} query heads share just ${kvh} Key-Value head groups (${groupRatio}:1 ratio, d_head=${dh}), cutting KV-cache memory and decode bandwidth by ${kvSavingsPct}% vs standard ${qh}-head MHA.`,
        formula: `Q_g @ K_g^T / sqrt(${dh}),  g = floor(h / ${groupRatio})`,
        metrics: { queryHeads: qh, kvHeads: kvh, groupRatio, kvSavingsPct },
      }
    },
  },
  {
    id: 'attn.mqa',
    category: 'attention',
    title: 'Multi-Query Attention (MQA)',
    contrastBaseline: 'Standard Multi-Head Attention (MHA)',
    computeInsights(spec: ArchSpec): TraitInsight {
      const qh = spec.attention?.num_heads ?? 32
      const kvSavingsPct = Math.round((1 - 1 / Math.max(1, qh)) * 1000) / 10
      return {
        traitId: 'attn.mqa',
        category: 'attention',
        title: 'Multi-Query Attention (MQA)',
        metricBadge: `${qh}:1 MQA (-${kvSavingsPct}% KV)`,
        contrastSummary: `All ${qh} query heads attend to a single shared Key/Value projection, slashing KV-cache size by ${kvSavingsPct}% vs MHA for high-throughput autoregressive decoding.`,
        formula: 'Softmax(Q_h @ K_0^T / sqrt(d_h)) @ V_0',
        metrics: { queryHeads: qh, kvHeads: 1, kvSavingsPct },
      }
    },
  },
  {
    id: 'attn.mha',
    category: 'attention',
    title: 'Multi-Head Attention (MHA)',
    contrastBaseline: 'Single-head global pooling',
    computeInsights(spec: ArchSpec): TraitInsight {
      const qh = spec.attention?.num_heads ?? 16
      const dh = spec.attention?.head_dim ?? 64
      return {
        traitId: 'attn.mha',
        category: 'attention',
        title: 'Multi-Head Attention (MHA)',
        metricBadge: `${qh} heads x d=${dh}`,
        contrastSummary: `Projects representations into ${qh} independent (Q, K, V) subspaces of width ${dh}, giving every attention head dedicated Key-Value capacity (1:1 Q/KV ratio).`,
        formula: `Concat_{h=1..${qh}}(Softmax(Q_h K_h^T / sqrt(${dh})) V_h) W_O`,
        metrics: { queryHeads: qh, headDim: dh },
      }
    },
  },
  {
    id: 'attn.mla',
    category: 'attention',
    title: 'Multi-Head Latent Attention (MLA)',
    contrastBaseline: 'Standard MHA KV Cache',
    computeInsights(spec: ArchSpec): TraitInsight {
      const mla = spec.attention?.mla
      const rank = mla?.kv_lora_rank ?? 512
      const ropeDim = mla?.qk_rope_head_dim ?? 64
      const qh = spec.attention?.num_heads ?? 128
      const fullKv = 2 * qh * ((mla?.qk_nope_head_dim ?? 128) + ropeDim)
      const savings = Math.max(0, Math.round((1 - (rank + ropeDim) / Math.max(1, fullKv)) * 1000) / 10)
      return {
        traitId: 'attn.mla',
        category: 'attention',
        title: 'Multi-Head Latent Attention (MLA)',
        metricBadge: `c_KV=${rank} (-${savings}% KV)`,
        contrastSummary: `Compresses Keys & Values into a single ${rank}-dim low-rank latent vector plus a ${ropeDim}-dim decoupled RoPE key, shrinking KV cache by ~${savings}% compared to explicit ${qh}-head KV storage.`,
        formula: `c_KV = W_DKV h_t in R^{${rank}};  K, V = [W_UK, W_UV] c_KV`,
        metrics: { kvLoraRank: rank, ropeDim, kvSavingsPct: savings },
      }
    },
  },
  {
    id: 'attn.dit_adaln',
    category: 'attention',
    title: 'AdaLN-Zero Diffusion Conditioning',
    contrastBaseline: 'Additive sinusoidal bias / static U-Net',
    computeInsights(spec: ArchSpec): TraitInsight {
      const h = spec.hidden_size || 3072
      const l = spec.num_layers || 24
      return {
        traitId: 'attn.dit_adaln',
        category: 'conditioning',
        title: 'AdaLN-Zero Flow Conditioning',
        metricBadge: `${l} DiT x 6-param AdaLN`,
        contrastSummary: `Across all ${l} DiT layers (D=${fmt(h)}), timestep embeddings predict 6 channel-wise shift, scale, and zero-initialized residual gates (gamma, beta, alpha), acting like identity blocks at init unlike static U-Net group-norms.`,
        formula: 'y = x + alpha_1(t) * Attn(gamma_1(t) * LN(x) + beta_1(t))',
        metrics: { layers: l, hidden: h },
      }
    },
  },
  {
    id: 'attn.cross_attn',
    category: 'attention',
    title: 'Conditioning Cross-Attention Bridge',
    contrastBaseline: 'Unconditional self-attention',
    computeInsights(spec: ArchSpec): TraitInsight {
      const h = spec.hidden_size || 1024
      return {
        traitId: 'attn.cross_attn',
        category: 'attention',
        title: 'Prompt / Context Cross-Attention',
        metricBadge: `Q_lat x K,V_cond (D=${fmt(h)})`,
        contrastSummary: `Spatial or decoder queries attend directly to cached encoder Key-Value states of width ${fmt(h)}, binding semantic prompt/context tokens to exact spatial or autoregressive steps without re-encoding context each step.`,
        formula: 'CrossAttn(Q_target, K_cond, V_cond)',
        metrics: { hidden: h },
      }
    },
  },
  {
    id: 'attn.gated_deltanet',
    category: 'ssm',
    title: 'Gated DeltaNet Linear Attention',
    contrastBaseline: 'Quadratic softmax self-attention',
    computeInsights(spec: ArchSpec): TraitInsight {
      const vh = spec.delta?.valueHeads ?? spec.attention?.num_heads ?? 16
      const dh = spec.delta?.valueDim ?? spec.attention?.head_dim ?? 128
      return {
        traitId: 'attn.gated_deltanet',
        category: 'ssm',
        title: 'Gated DeltaNet Recurrent Mixer',
        metricBadge: `O(1) state · ${vh} V-heads`,
        contrastSummary: `Maintains a fixed ${dh}x${dh} associative state matrix across ${vh} value heads using the delta-rule update S_t = alpha_t S_{t-1} + beta_t k_t (v_t - S_{t-1} k_t), delivering O(1) per-token memory instead of O(S) KV growth.`,
        formula: 'S_t = alpha_t * S_{t-1}(I - beta_t k_t k_t^T) + beta_t v_t k_t^T',
        metrics: { valueHeads: vh, headDim: dh },
      }
    },
  },
  {
    id: 'ssm.selective_scan',
    category: 'ssm',
    title: 'Selective State-Space Scan (Mamba / SSM)',
    contrastBaseline: 'Softmax dot-product attention',
    computeInsights(spec: ArchSpec): TraitInsight {
      const h = spec.hidden_size || 768
      const l = spec.num_layers || 24
      return {
        traitId: 'ssm.selective_scan',
        category: 'ssm',
        title: 'Input-Selective State Space (Mamba)',
        metricBadge: `O(S) train · O(1) decode`,
        contrastSummary: `Projects hidden width D=${fmt(h)} across ${l} recurrent blocks where step size Delta_t and (B_t, C_t) adapt per token, achieving constant O(1) memory per token at inference vs quadratic attention matrices.`,
        formula: 'h_t = A_bar(Delta_t) h_{t-1} + B_bar(Delta_t) x_t;  y_t = C_t h_t',
        metrics: { hidden: h, layers: l },
      }
    },
  },
  {
    id: 'ffn.swiglu',
    category: 'ffn',
    title: 'Gated SwiGLU / GeGLU Feed-Forward',
    contrastBaseline: 'Classic 2-layer ReLU/GELU MLP',
    computeInsights(spec: ArchSpec): TraitInsight {
      const h = Math.max(1, spec.hidden_size || 1024)
      const inter = Math.max(h, spec.intermediate_size || h * 4)
      const ratio = (inter / h).toFixed(2)
      return {
        traitId: 'ffn.swiglu',
        category: 'ffn',
        title: 'Gated SwiGLU Feed-Forward',
        metricBadge: `${ratio}x expansion (${fmt(h)}->${fmt(inter)})`,
        contrastSummary: `Expands each token by ${ratio}x (${fmt(h)} -> ${fmt(inter)}) using a bilinear gate W_gate * W_up with ${spec.activation || 'SiLU'} nonlinearity instead of a single up-projection, trading 3 weight matrices for sharper feature gating.`,
        formula: 'W_down @ (SiLU(W_gate @ x) * (W_up @ x))',
        metrics: { hidden: h, intermediate: inter, expansionRatio: Number(ratio) },
      }
    },
  },
  {
    id: 'ffn.dense_mlp',
    category: 'ffn',
    title: 'Classic Two-Layer MLP',
    contrastBaseline: 'Linear projection',
    computeInsights(spec: ArchSpec): TraitInsight {
      const h = Math.max(1, spec.hidden_size || 768)
      const inter = Math.max(h, spec.intermediate_size || h * 4)
      const ratio = (inter / h).toFixed(1)
      return {
        traitId: 'ffn.dense_mlp',
        category: 'ffn',
        title: 'Dense Two-Layer MLP',
        metricBadge: `${ratio}x (${fmt(h)}->${fmt(inter)})`,
        contrastSummary: `Expands ${fmt(h)} -> ${fmt(inter)} (${ratio}x) through two projections with pointwise ${spec.activation || 'GELU'} activation (simpler 2-matrix footprint vs 3-matrix SwiGLU).`,
        formula: `W_fc2 @ ${spec.activation || 'GELU'}(W_fc1 @ x)`,
        metrics: { hidden: h, intermediate: inter },
      }
    },
  },
  {
    id: 'ffn.moe_shared_routed',
    category: 'ffn',
    title: 'Sparse + Shared Mixture-of-Experts',
    contrastBaseline: 'Dense FFN running 100% weights per token',
    computeInsights(spec: ArchSpec): TraitInsight {
      const m = spec.moe
      const E = m?.num_experts ?? spec.customBlueprint?.defaultDims?.experts ?? 64
      const k = m?.experts_per_tok ?? spec.customBlueprint?.defaultDims?.activeExperts ?? 8
      const shared = m?.shared_experts ?? 0
      const activePct = Math.round((k / Math.max(1, E)) * 1000) / 10
      return {
        traitId: 'ffn.moe_shared_routed',
        category: 'ffn',
        title: shared > 0 ? 'Shared + Routed Sparse MoE' : 'Sparse Routed MoE',
        metricBadge: `Top-${k}/${E} active (${activePct}%)`,
        contrastSummary: `Top-${k} gating activates only ${activePct}% (${k} of ${E}) routed expert FFNs per token${shared > 0 ? ` alongside ${shared} always-on shared expert${shared > 1 ? 's' : ''}` : ''}, decoupling total knowledge capacity from per-token FLOPs.`,
        formula: `y = ${shared > 0 ? 'SharedFFN(x) + ' : ''}Sum_{i in Top-${k}(W_r x)} p_i Expert_i(x)`,
        metrics: { experts: E, activeExperts: k, sharedExperts: shared, activePct },
      }
    },
  },
  {
    id: 'norm.rmsnorm',
    category: 'norm',
    title: 'Pre-RMSNorm Stabilization',
    contrastBaseline: 'Post-LayerNorm with mean subtraction',
    computeInsights(spec: ArchSpec): TraitInsight {
      const h = spec.hidden_size || 1024
      return {
        traitId: 'norm.rmsnorm',
        category: 'norm',
        title: 'RMSNorm Rescaling',
        metricBadge: `D=${fmt(h)} (1 scale/dim)`,
        contrastSummary: `Rescales vectors by their root-mean-square across ${fmt(h)} channels without computing or subtracting the mean or bias, removing one full reduction pass per layer vs classic LayerNorm.`,
        formula: 'gamma * x / sqrt(mean(x^2) + eps)',
        metrics: { hidden: h },
      }
    },
  },
  {
    id: 'norm.qk_norm',
    category: 'norm',
    title: 'Per-Head QK-Norm',
    contrastBaseline: 'Unnormalized Q/K dot products',
    computeInsights(spec: ArchSpec): TraitInsight {
      const dh = spec.attention?.head_dim ?? 128
      return {
        traitId: 'norm.qk_norm',
        category: 'norm',
        title: 'Per-Head QK Normalization',
        metricBadge: `QK-Norm d_h=${dh}`,
        contrastSummary: `Applies RMSNorm to Queries and Keys along head_dim=${dh} before computing attention logits, preventing extreme softmax spikes and stabilizing large-scale training vs unnormalized Q/K.`,
        formula: 'Q_hat = RMSNorm(Q),  K_hat = RMSNorm(K)',
        metrics: { headDim: dh },
      }
    },
  },
  {
    id: 'pos.rope',
    category: 'position',
    title: 'Rotary Position Embeddings (RoPE)',
    contrastBaseline: 'Learned absolute position additions',
    computeInsights(spec: ArchSpec): TraitInsight {
      const ctx = spec.context_length || 32768
      const theta = spec.rope_theta ?? 10000
      return {
        traitId: 'pos.rope',
        category: 'position',
        title: 'Rotary Position Encoding (RoPE)',
        metricBadge: `ctx=${fmt(ctx)} · theta=${fmt(theta)}`,
        contrastSummary: `Rotates Q and K pairs by position-dependent angles (base theta=${fmt(theta)}) so dot products encode exact relative token offsets up to ${fmt(ctx)} tokens, generalizing better than fixed additive tables.`,
        formula: 'R(m, theta) q · R(n, theta) k = f(q, k, m - n)',
        metrics: { contextLength: ctx, ropeTheta: theta },
      }
    },
  },
  {
    id: 'pos.rope_3d',
    category: 'position',
    title: 'Multimodal 2D / 3D Axial RoPE',
    contrastBaseline: '1D flattened token positions',
    computeInsights(spec: ArchSpec): TraitInsight {
      return {
        traitId: 'pos.rope_3d',
        category: 'position',
        title: '2D/3D Spatiotemporal RoPE',
        metricBadge: 'Axial [t, y, x] RoPE',
        contrastSummary: `Splits head channels across temporal (frame) and spatial (height, width) axes so attention scores respect 3D spatiotemporal distance regardless of resolution or clip length.`,
        formula: 'R_axial(t, h, w) applied across factorized head subspaces',
        metrics: { hidden: spec.hidden_size || 1024 },
      }
    },
  },
  {
    id: 'vae.causal_3d',
    category: 'vae',
    title: 'Causal 3D Spatiotemporal Video VAE',
    contrastBaseline: 'Per-frame 2D spatial VAE',
    computeInsights(spec: ArchSpec): TraitInsight {
      const comp = spec.customBlueprint?.defaultDims?.vaeCompression || '16x16x4'
      return {
        traitId: 'vae.causal_3d',
        category: 'vae',
        title: 'Causal 3D Video VAE',
        metricBadge: `${comp} compression`,
        contrastSummary: `Uses causal 3D convolutions with ${comp} spatial-temporal compression so future frames never leak into past latents while slashing token count by ~64x-1,024x prior to diffusion denoising.`,
        formula: 'z = mu_theta(Conv3d_causal(V)) + sigma * eps',
        metrics: { compression: comp },
      }
    },
  },
  {
    id: 'vae.spatial_kl',
    category: 'vae',
    title: 'Spatial KL Autoencoder (Latent Diffusion)',
    contrastBaseline: 'Pixel-space diffusion denoising',
    computeInsights(spec: ArchSpec): TraitInsight {
      const res = spec.customBlueprint?.defaultDims?.resolution || '1024px (128 latent)'
      return {
        traitId: 'vae.spatial_kl',
        category: 'vae',
        title: 'KL Spatial Latent Compressor',
        metricBadge: `64x spatial reduction · ${res}`,
        contrastSummary: `Compresses RGB images by 8x spatially (64x fewer pixels per step, operating around ${res}) so iterative U-Net/DiT denoising runs 20x-60x faster than pixel-space diffusion.`,
        formula: 'x_hat = Dec_phi(QuantConv(z_0)),  z_0 in R^{C_lat x H/8 x W/8}',
        metrics: { resolution: res },
      }
    },
  },
]
