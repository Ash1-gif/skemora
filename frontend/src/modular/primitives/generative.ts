/**
 * Generative & Vision Primitive Blueprints + Micro-Engines (`src/modular/primitives/generative.ts`):
 *   - Blueprints: `timestep_schedule`, `vae_encoder`, `vae_decoder`, `unet_down`, `unet_bottleneck`, `unet_up`, `dit_block`, `conv_pyramid`
 *   - Primitives: `prim.vae`, `prim.dit_block`, `prim.unet_stage`, `prim.conv_stage`
 */
import type { ComponentPrimitive } from './types'
import { fmt, type SubStepBlueprint } from './blueprintTypes'

export function computeVaeDownsampleFactor(vaeConfig?: Record<string, any> | null): number {
  const ch = vaeConfig?.block_out_channels
  if (Array.isArray(ch) && ch.length >= 2) {
    return 2 ** (ch.length - 1)
  }
  return 8
}

export const GENERATIVE_BLUEPRINTS: Record<
  'timestep_schedule' | 'vae_encoder' | 'vae_decoder' | 'unet_down' | 'unet_bottleneck' | 'unet_up' | 'dit_block' | 'conv_pyramid',
  SubStepBlueprint[]
> = {
  timestep_schedule: [
    {
      suffix: 'sinusoid',
      title: node => `${node.label}: Sinusoidal Timestep Frequencies`,
      headline: () => 'Encode scalar noise step t as multi-frequency sin/cos waves',
      body: () => [
        'Each diffusion/flow iteration feeds a single scalar timestep t in [0, T]. Because scalars alone lack expressivity, sinusoidal positional frequencies map t across logarithmically spaced wavelengths.',
        'High frequencies let the network tell fine final polish steps apart from coarse early layout steps.',
      ],
      legend: [{ role: 'act', text: 'Sine and cosine frequency vector representing current noise level t.' }],
      analogy: 'Like reading both the hour hand and second hand on a clock so you know both coarse progress and tiny final ticks.',
      formula: () => 'phi(t) = [cos(t * omega_k), sin(t * omega_k)]_{k=1..D/2}',
      shape: (_n, H) => `[B, ${Math.min(1280, Math.max(256, H))}]`,
      role: 'input',
      animKind: 'rope',
      visualKind: 'denoising_loop',
      tensorPatterns: ['time_proj', 'time_embed'],
    },
    {
      suffix: 'time_mlp',
      title: node => `${node.label}: Timestep Projection MLP`,
      headline: () => 'Transform frequency wave into channel scale and shift signals',
      body: (node, _ir, H) => [
        `${node.summary}`,
        `A two-layer SiLU MLP transforms the sinusoidal basis into embedding vector t_emb of width ~${fmt(H * 4)} so every ResNet or AdaLN-Zero block can adjust normalization gain and shift for step t.`,
      ],
      legend: [
        { role: 'weight', text: 'Blue time_embedding linear projections.' },
        { role: 'agg', text: 'Amber modulation vector broadcasted into every residual block.' },
      ],
      formula: node => node.formula,
      shape: node => node.shapeStr,
      role: 'weights',
      animKind: 'swiglu',
      visualKind: 'adaln_mod',
      tensorPatterns: ['time_embedding', 'time_mlp'],
    },
  ],
  vae_encoder: [
    {
      suffix: 'vae_conv_down',
      title: node => `${node.label}: ConvIn & Downsample Pyramid`,
      headline: (_n, _H, _L, f = 8) => `Compress pixel space (H x W x 3) ${f}x into spatial latent grid`,
      body: (_n, _ir, _H, _L, f = 8) => [
        'A 3x3 input convolution expands raw RGB pixels into dense spatial feature channels, followed by stacked GroupNorm + SiLU ResNet blocks.',
        `Strided 2x2 downsampling stages compress spatial height and width by ${f}x (e.g., 1024x1024 -> ${Math.round(1024 / f)}x${Math.round(1024 / f)}) while preserving semantic structure.`,
      ],
      legend: [
        { role: 'vision', text: 'Purple spatial convolution filters scanning neighboring pixels.' },
        { role: 'act', text: 'Green compressed spatial feature maps.' },
      ],
      analogy: 'Like zooming out an architectural floor plan until fine wallpaper texture disappears and only room geometry remains.',
      formula: () => 'h_enc = DownBlocks(GroupNorm_SiLU(ConvIn(x_img)))',
      shape: (_n, _H, f = 8) => `[B, 512, H/${f}, W/${f}]`,
      role: 'vision',
      animKind: 'patchify',
      visualKind: 'vae_spatial',
      tensorPatterns: ['vae\\.encoder', 'encoder\\.conv_in', 'encoder\\.down_blocks'],
    },
    {
      suffix: 'vae_mid_attn',
      title: node => `${node.label}: Bottleneck Self-Attention`,
      headline: () => 'Exchange global spatial context across compressed feature patches',
      body: () => [
        'At the lowest spatial resolution inside the VAE encoder, global spatial self-attention links distant regions of the image.',
        'This ensures global lighting, object boundaries, and color harmony remain consistent before sampling.',
      ],
      legend: [{ role: 'weight', text: 'Bottleneck attention matrices correlating spatial grid locations.' }],
      formula: () => 'h_mid = h + Attn(GroupNorm(h))',
      shape: (_n, _H, f = 8) => `[B, H*W/${f * f}, 512]`,
      role: 'activation',
      animKind: 'softmax',
      visualKind: 'softmax',
      previewKind: 'bidirectional',
      tensorPatterns: ['encoder\\.mid_block'],
    },
    {
      suffix: 'vae_reparam',
      title: node => `${node.label}: Gaussian Moments & Reparameterization`,
      headline: () => 'Predict mean (mu), log-variance, and sample latent code z_0',
      body: () => [
        'The final encoder conv outputs 2*C_latent channels split cleanly into mean mu and log-variance log(sigma^2).',
        'Using the reparameterization trick z = mu + exp(0.5 * logvar) * eps (eps ~ N(0, I)), stochastic noise is injected smoothly while keeping gradients differentiable.',
      ],
      legend: [
        { role: 'agg', text: 'Amber Gaussian (mu, sigma) parameter distribution.' },
        { role: 'act', text: 'Green latent tensor z_0 passed to downstream backbone or decoder.' },
      ],
      analogy: 'Instead of memorizing one rigid coordinate per image, the encoder defines a smooth probabilistic cloud centered at mu.',
      formula: () => '[mu, logvar] = Split(Conv_quant(h_mid)), z_0 = scale * (mu + exp(0.5*logvar) * eps)',
      shape: node => node.shapeStr,
      role: 'adapter',
      animKind: 'norm',
      visualKind: 'vae_reparam',
      tensorPatterns: ['quant_conv', 'conv_norm_out'],
    },
  ],
  vae_decoder: [
    {
      suffix: 'vae_post_quant',
      title: node => `${node.label}: Post-Quant Conv & Mid Attention`,
      headline: () => 'Unscale denoised latent z_0 back into decoder feature channels',
      body: (_n, _ir, _H, _L, f = 8) => [
        `Latents z_0 ([B, 4 or 16, H/${f}, W/${f}]) are rescaled by the VAE scale factor and passed through post_quant_conv into 512-channel spatial features.`,
        'A mid-block ResNet + spatial self-attention stage restores global spatial coherence across the entire image grid before upsampling.',
      ],
      legend: [
        { role: 'act', text: 'Green denoised latent grid z_0.' },
        { role: 'vision', text: 'Purple spatial post-quant and self-attention weights.' },
      ],
      analogy: 'Unpacking a compact ZIP blueprint back onto a wide drafting desk before painting in textures.',
      formula: () => 'h_mid = MidBlock(PostQuantConv(z_0 / scale_factor))',
      shape: (_n, _H, f = 8) => `[B, 512, H/${f}, W/${f}]`,
      role: 'vision',
      animKind: 'patchify',
      visualKind: 'vae_reparam',
      tensorPatterns: ['post_quant_conv', 'decoder\\.mid_block'],
    },
    {
      suffix: 'vae_upsample_pyramid',
      title: node => `${node.label}: Multi-Scale Up-Block ResNet Pyramid`,
      headline: (_n, _H, _L, f = 8) => `Upsample spatial grid ${f}x from H/${f} back to full image resolution`,
      body: (_n, _ir, _H, _L, f = 8) => [
        'Repeated stages alternate nearest-neighbor 2x spatial interpolation with 3x3 convolutions, GroupNorm, and SiLU ResNet blocks.',
        `At each scale across ${f}x spatial expansion (H/${f} -> ... -> H), channel width steps down while spatial pixel count quadruples per 2x stage.`,
      ],
      legend: [
        { role: 'vision', text: 'Purple upsampling ResNet blocks expanding latent grid back to full H x W.' },
        { role: 'act', text: 'Green expanding high-resolution spatial feature map.' },
      ],
      formula: () => 'h_{s+1} = ResBlocks(Conv3x3(NearestUpsample_2x(h_s)))',
      shape: () => '[B, 128, H, W]',
      role: 'vision',
      animKind: 'patchify',
      visualKind: 'vae_spatial',
      isCascade: true,
      layerWords: ['VAE Up-Stage', 'VAE Up-Stage'],
      tensorPatterns: ['decoder\\.up_blocks', 'vae\\.decoder'],
    },
    {
      suffix: 'vae_rgb_out',
      title: node => `${node.label}: GroupNorm + ConvOut Pixel Synthesis`,
      headline: () => 'Project final spatial features into RGB pixels',
      body: node => [
        `${node.summary}`,
        'Final GroupNorm + SiLU activations feed a 3x3 ConvOut projection down to 3 RGB color channels (or audio waveform frames), clamped to [-1, 1] for display.',
      ],
      legend: [
        { role: 'weight', text: 'Blue 3x3 ConvOut RGB projection kernel.' },
        { role: 'io', text: 'Rendered pixel image [B, 3, H, W].' },
      ],
      formula: () => 'x_hat = ConvOut_3x3(SiLU(GroupNorm(h_final))) in R^{B x 3 x H x W}',
      shape: node => node.shapeStr,
      role: 'output',
      animKind: 'logits',
      visualKind: 'vae_spatial',
      tensorPatterns: ['decoder\\.conv_out', 'decoder\\.conv_norm_out'],
    },
  ],
  unet_down: [
    {
      suffix: 'conv_in',
      title: node => `${node.label}: Noisy Latent Stem (ConvIn 3x3)`,
      headline: () => 'Lift 4-channel noisy latent z_t into initial U-Net feature width',
      body: (_n, _ir, _H, _L, f = 8) => [
        `Every denoising step starts from noisy latent z_t of shape [B, 4, H/${f}, W/${f}] (16 channels for Flux/SD3).`,
        'A single 3x3 conv_in layer lifts 4 channels into the base model width (320 channels in SDXL) while preserving every spatial coordinate.',
      ],
      legend: [
        { role: 'act', text: 'Green noisy latent z_t at step t.' },
        { role: 'vision', text: 'Purple 3x3 spatial convolution stem.' },
      ],
      formula: (_n, f = 8) => `h_0 = Conv2d_3x3(z_t) in R^{B x C_0 x H/${f} x W/${f}}`,
      shape: (_n, _H, f = 8) => `[B, 320, H/${f}, W/${f}]`,
      role: 'vision',
      animKind: 'patchify',
      visualKind: 'conv_scan',
      tensorPatterns: ['conv_in'],
    },
    {
      suffix: 'down_resblock',
      title: node => `${node.label}: AdaGN Time-Conditioned ResNet Blocks`,
      headline: () => 'Inject timestep scale/shift and emit high-res skip features',
      body: () => [
        'GroupNorm standardizes channel groups, and timestep embedding t_emb injects per-channel scale and shift so residual convolutions behave differently at high vs low noise levels.',
        'Residual outputs are saved onto the skip connection stack before every 2x spatial downsample so fine edges are never lost.',
      ],
      legend: [
        { role: 'agg', text: 'Amber GroupNorm + timestep modulation scale/shift.' },
        { role: 'act', text: 'Green skip activations queued for U-Net decoder concatenation.' },
      ],
      formula: () => 'h = h_skip + Conv2(SiLU(GN(Conv1(h)) * (1 + scale(t)) + shift(t)))',
      shape: node => node.shapeStr,
      role: 'activation',
      animKind: 'norm',
      visualKind: 'adaln_mod',
      tensorPatterns: ['down_blocks\\..*resnets'],
    },
    {
      suffix: 'down_cross_attn',
      title: node => `${node.label}: Spatial Self-Attn & Prompt Cross-Attn`,
      headline: () => 'Spatial latent tokens attend to CLIP prompt words',
      body: () => [
        'Each 2D spatial position is flattened into a token query Q_img, attending first to other image pixels (spatial self-attention) and then cross-attending to CLIP prompt keys and values K_txt, V_txt.',
        'This binds words like "sunset" or "red hat" directly onto exact 2D regions inside the latent feature grid.',
      ],
      legend: [
        { role: 'weight', text: 'Blue Q/K/V cross-attention projection matrices.' },
        { role: 'adapter', text: 'Pink CLIP prompt conditioning attending onto spatial queries.' },
      ],
      analogy: 'Like each pixel asking every word in the prompt: "Am I supposed to paint part of you right here?"',
      formula: () => 'Z = Softmax((Q_img * K_txt^T) / sqrt(d_k)) * V_txt',
      shape: () => '[B, H_s*W_s, C_s]',
      role: 'activation',
      animKind: 'softmax',
      visualKind: 'softmax',
      previewKind: 'cross_attention',
      tensorPatterns: ['down_blocks\\..*attentions', 'transformer_blocks'],
    },
    {
      suffix: 'down_cascade',
      title: node => `${node.label}: Multi-Scale Downsample Sweep`,
      headline: node => `Sweep across ${Math.max(1, node.repeatCount)} encoder resolution stages`,
      body: node => [
        `${node.summary}`,
        'Each downsample resolution (H/8 -> H/16 -> H/32) doubles or preserves channel depth while storing high-resolution skip tensors on the U-Net bridge.',
      ],
      legend: [{ role: 'act', text: 'Progressive multi-scale encoder compression emitting skip rails.' }],
      formula: node => node.formula,
      shape: node => node.shapeStr,
      role: 'aggregate',
      animKind: 'patchify',
      visualKind: 'unet_skip',
      isCascade: true,
      layerWords: ['Down Stage', 'Down Stage'],
      tensorPatterns: ['down_blocks\\.'],
    },
  ],
  unet_bottleneck: [
    {
      suffix: 'mid_res',
      title: node => `${node.label}: Bottleneck Time ResBlock`,
      headline: () => 'Refine lowest-resolution semantic layout at U-turn',
      body: () => [
        'At the narrowest, deepest point of the U-Net (highest channel width, smallest H x W), residual convolutions combine global composition with timestep t_emb.',
      ],
      legend: [{ role: 'weight', text: 'Deepest bottleneck 3x3 convolutions (1280ch in SDXL).' }],
      formula: () => 'h_mid = h + Conv_mid2(SiLU(GN(Conv_mid1(h) + proj(t_emb))))',
      shape: node => node.shapeStr,
      role: 'weights',
      animKind: 'swiglu',
      visualKind: 'conv_scan',
      tensorPatterns: ['mid_block\\.resnets'],
    },
    {
      suffix: 'mid_xattn',
      title: node => `${node.label}: Bottleneck Spatial Cross-Attention`,
      headline: () => 'Synchronize whole-canvas semantics with prompt embeddings',
      body: node => [
        `${node.summary}`,
        'Because the grid is small here, full spatial self-attention + prompt cross-attention is cheap and coordinates global object relationships across the entire image.',
      ],
      legend: [{ role: 'adapter', text: 'Cross-attention matrix aligning global layout with prompt semantics.' }],
      formula: node => node.formula,
      shape: node => node.shapeStr,
      role: 'activation',
      animKind: 'softmax',
      visualKind: 'softmax',
      previewKind: 'cross_attention',
      tensorPatterns: ['mid_block\\.attentions'],
    },
  ],
  unet_up: [
    {
      suffix: 'skip_concat',
      title: node => `${node.label}: Encoder-Decoder Skip Concatenation`,
      headline: () => 'Merge high-resolution encoder skip channels with decoder features',
      body: () => [
        'Each U-Net up-stage pops its paired skip activation tensor saved during downsampling and concatenates it along the channel axis.',
        'Skip connections prevent fine spatial detail from being washed out at the bottleneck.',
      ],
      legend: [
        { role: 'adapter', text: 'Pink skip connection bridging encoder stage s directly into decoder stage s.' },
        { role: 'act', text: 'Green channel-concatenated feature tensor.' },
      ],
      analogy: 'Like tracing fine outlines over a light-table copy of the original sketch while painting in the colors.',
      formula: () => 'h_cat = Concat(h_up, h_down_skip, dim=C)',
      shape: () => '[B, 2*C_s, H/2^s, W/2^s]',
      role: 'adapter',
      animKind: 'merger',
      visualKind: 'unet_skip',
      tensorPatterns: ['up_blocks\\.'],
    },
    {
      suffix: 'up_attn',
      title: node => `${node.label}: Up-Block ResNet + Cross-Attention`,
      headline: () => 'Refine upsampled textures conditioned on text and timestep',
      body: () => [
        'Time-conditioned ResBlocks reduce the doubled concatenated channel width, followed by spatial self- and cross-attention to refine fine object details.',
        'Upsample convolutions then double H and W before moving up one scale.',
      ],
      legend: [{ role: 'weight', text: 'Decoder up-block ResNet + spatial cross-attention blocks.' }],
      formula: () => 'h_up^s = Upsample2x(CrossAttn(ResBlock(h_cat, t_emb), c_txt))',
      shape: () => '[B, C_0, H/8, W/8]',
      role: 'weights',
      animKind: 'softmax',
      visualKind: 'softmax',
      previewKind: 'cross_attention',
      tensorPatterns: ['up_blocks\\..*attentions', 'up_blocks\\..*resnets'],
    },
    {
      suffix: 'noise_pred_cfg',
      title: node => `${node.label}: Noise Prediction & Classifier-Free Guidance`,
      headline: () => 'Steer predicted noise away from unconditional baseline',
      body: () => [
        'A final ConvOut projects features back to 4 latent noise channels. Under Classifier-Free Guidance (CFG), two passes (unconditional + prompted) are combined with guidance scale w.',
        'The guided residual eps_hat subtracts structured noise along the scheduler step size.',
      ],
      legend: [{ role: 'agg', text: 'Amber CFG weighted difference steering toward the text prompt.' }],
      formula: () => 'eps_hat = eps_uncond + w * (eps_cond - eps_uncond)',
      shape: () => '[B, 4, H/8, W/8]',
      role: 'aggregate',
      animKind: 'residual',
      visualKind: 'denoising_loop',
      tensorPatterns: ['conv_out'],
    },
    {
      suffix: 'denoise_loop',
      title: node => `${node.label}: Iterative Denoising Schedule Loop`,
      headline: () => 'Repeat U-Net denoising across T scheduler steps (t = T -> 0)',
      body: node => [
        `${node.summary}`,
        'Across 20-50 Euler/DPM-Solver denoising iterations, pure Gaussian noise z_T sharpens step-by-step: early high-noise steps settle global composition while late low-noise steps add crisp edges before passing clean latent z_0 to the VAE decoder.',
      ],
      legend: [{ role: 'act', text: 'Green latent z_t progressively clearing from pure noise into clean structure.' }],
      analogy: 'Like a sculptor carving coarse mass first and switching to fine sandpaper on the final passes.',
      formula: () => 'z_{t-1} = Step_Scheduler(z_t, eps_hat_t, sigma_t) for t = T .. 1 -> z_0',
      shape: node => node.shapeStr,
      role: 'vision',
      animKind: 'residual',
      visualKind: 'denoising_loop',
      isCascade: true,
      layerWords: ['Denoise Step', 'Denoise Step'],
      tensorPatterns: ['unet', 'conv_out'],
    },
  ],
  dit_block: [
    {
      suffix: 'dit_patch',
      title: node => `${node.label}: Latent Patchify + 2D/3D RoPE`,
      headline: () => 'Flatten spatial/video latents into patch tokens with rotary coords',
      body: () => [
        'Instead of 2D U-Net skip pyramids, Diffusion Transformers patchify VAE latents directly into a unified token sequence.',
        '2D or 3D Rotary Position Embeddings (RoPE) preserve aspect ratios and temporal frame coordinates natively.',
      ],
      legend: [{ role: 'vision', text: 'Purple latent patch projection + rotary coordinate grid.' }],
      formula: () => 'X_0 = PatchEmbed(z_t) in R^{B x N_lat x D}',
      shape: node => node.shapeStr,
      role: 'vision',
      animKind: 'patchify',
      visualKind: 'patchify',
      tensorPatterns: ['pos_embed', 'x_embedder', 'patch_embed'],
    },
    {
      suffix: 'dit_adaln',
      title: node => `${node.label}: AdaLN-Zero Scale, Shift & Gate`,
      headline: () => 'Modulate LayerNorm and residual gates directly from timestep t_emb',
      body: () => [
        'Each DiT block predicts 6 modulation vectors (shift/scale/gate for Attention and FFN) from the timestep + pooled text vector.',
        'Zero-initializing the residual gate alpha makes deep DiT blocks start near identity for stable flow-matching training.',
      ],
      legend: [{ role: 'agg', text: 'Amber (gamma, beta, alpha) modulation signals scaling token norms.' }],
      formula: () => 'x_mod = LayerNorm(x) * (1 + gamma(t)) + beta(t), out = x + alpha(t) * f(x_mod)',
      shape: node => node.shapeStr,
      role: 'aggregate',
      animKind: 'norm',
      visualKind: 'adaln_mod',
      tensorPatterns: ['norm1', 'adaLN_modulation'],
    },
    {
      suffix: 'dit_attn',
      title: node => `${node.label}: Joint / Cross-Modal DiT Attention`,
      headline: () => 'Jointly attend across latent patches and conditioning text tokens',
      body: () => [
        'MMDiT / DiT attention lets visual latent tokens and text prompt tokens communicate bidirectionally (with modality-specific QKV projections in dual-stream blocks).',
      ],
      legend: [{ role: 'weight', text: 'Blue joint or dual-stream attention Q/K/V weights.' }],
      formula: () => 'Attn([Q_img; Q_txt], [K_img; K_txt], [V_img; V_txt])',
      shape: node => node.shapeStr,
      role: 'activation',
      animKind: 'softmax',
      visualKind: 'softmax',
      previewKind: 'bidirectional',
      tensorPatterns: ['attn', 'double_blocks', 'single_blocks'],
    },
    {
      suffix: 'dit_cascade',
      title: node => `${node.label}: Deep DiT Block Stack & Flow Denoising`,
      headline: node => `Sweep across ${Math.max(1, node.repeatCount)} DiT blocks & velocity steps`,
      body: node => [
        `${node.summary}`,
        'Repeating stacked DiT blocks predict the rectified-flow velocity v_theta(z_t, t), integrating cleanly along straight trajectories z_{t-dt} = z_t - dt * v_theta to yield clean latents.',
      ],
      legend: [{ role: 'act', text: 'Green latent trajectory integrating velocity across DiT depth & time.' }],
      formula: node => node.formula,
      shape: node => node.shapeStr,
      role: 'weights',
      animKind: 'swiglu',
      visualKind: 'denoising_loop',
      isCascade: true,
      layerWords: ['DiT Block', 'DiT Block'],
      tensorPatterns: ['blocks\\.', 'transformer_blocks'],
    },
  ],
  conv_pyramid: [
    {
      suffix: 'conv_stem',
      title: node => `${node.label}: Spatial / Temporal Convolution Stem`,
      headline: () => 'Extract local edges and patterns with sliding conv kernels',
      body: () => [
        'Sliding learned filter kernels (3x3, 5x5, or 7x7 depthwise) sweep across spatial/temporal positions to detect oriented edges, textures, and local gradients.',
      ],
      legend: [{ role: 'vision', text: 'Purple sliding convolution receptive field computing local dot products.' }],
      formula: () => 'y[p] = sum_{k in K} W[k] * x[p + k] + b',
      shape: node => node.shapeStr,
      role: 'vision',
      animKind: 'patchify',
      visualKind: 'conv_scan',
      tensorPatterns: ['conv', 'stem', 'downsample'],
    },
    {
      suffix: 'conv_res',
      title: node => `${node.label}: Depthwise / Bottleneck Residual Blocks`,
      headline: () => 'Mix channels pointwise and add skip residual across pyramid scales',
      body: node => [
        `${node.summary}`,
        'Each scale expands channels via 1x1 convolutions (or inverted bottleneck), applies GroupNorm/LayerNorm + SiLU/GELU, and adds the skip residual back cleanly.',
      ],
      legend: [{ role: 'act', text: 'Green pyramidal feature activations flowing across scales.' }],
      formula: node => node.formula,
      shape: node => node.shapeStr,
      role: 'activation',
      animKind: 'residual',
      visualKind: 'layer_stack',
      isCascade: true,
      layerWords: ['Conv Block', 'Conv Block'],
      tensorPatterns: ['stages', 'layers', 'blocks'],
    },
    {
      suffix: 'conv_pool',
      title: node => `${node.label}: Multi-Scale Feature Aggregation`,
      headline: () => 'Pool spatial grids into compact semantic representation',
      body: () => [
        'Global average pooling or pyramidal feature concatenation compresses high-level semantic channels for downstream prediction heads.',
      ],
      legend: [{ role: 'agg', text: 'Amber channel-pooled summary vector.' }],
      formula: () => 'z_pool = Mean_{h, w}(h_final[b, :, h, w])',
      shape: node => node.shapeStr,
      role: 'aggregate',
      animKind: 'norm',
      visualKind: 'norm',
    },
  ],
}

export const VAE_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.vae',
  category: 'generative',
  displayName: 'Latent VAE Autoencoder (KL / Spatial Compress & Decode)',
  matchesEvidence(evidence, spec) {
    return (
      Boolean(evidence.subConfigs.vae) ||
      Boolean(spec?.subfamilyGraph?.nodes.some(n => n.componentKind === 'vae_encoder' || n.componentKind === 'vae_decoder')) ||
      evidence.schedule.allTensors.some(t => /^vae\.|quant_conv|post_quant_conv/i.test(t.key))
    )
  },
  atlasFlowIds() {
    return ['flow_vae_enc', 'flow_vae_dec']
  },
}

export const DIT_BLOCK_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.dit_block',
  category: 'generative',
  displayName: 'Diffusion Transformer / MMDiT AdaLN-Zero Flow Block',
  matchesEvidence(evidence, spec) {
    return (
      Boolean(evidence.subConfigs.transformer) ||
      Boolean(spec?.subfamilyGraph?.nodes.some(n => n.componentKind === 'dit_block')) ||
      evidence.schedule.allTensors.some(t => /(?:double_blocks|single_blocks|adaLN_modulation)/i.test(t.key))
    )
  },
  atlasFlowIds() {
    return ['flow_dit_backbone', 'flow_mmdit_blocks']
  },
}

export const UNET_STAGE_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.unet_stage',
  category: 'generative',
  displayName: 'Multi-Scale Spatial UNet + Skip Concatenation Pyramid',
  matchesEvidence(evidence, spec) {
    return (
      Boolean(evidence.subConfigs.unet) ||
      Boolean(spec?.subfamilyGraph?.nodes.some(n => n.componentKind === 'unet_down' || n.componentKind === 'unet_up')) ||
      evidence.schedule.allTensors.some(t => /down_blocks\.|up_blocks\.|mid_block\./i.test(t.key))
    )
  },
  atlasFlowIds() {
    return ['flow_down_stages', 'flow_mid_bottleneck', 'flow_up_stages']
  },
}

export const CONV_STAGE_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.conv_stage',
  category: 'generative',
  displayName: 'Convolutional ResNet / Depthwise Pyramid Stage',
  matchesEvidence(evidence, spec) {
    return (
      Boolean(spec?.subfamilyGraph?.nodes.some(n => n.componentKind === 'conv_pyramid')) ||
      evidence.schedule.allTensors.some(t => /stem\.|stages\.\d+\.blocks/i.test(t.key))
    )
  },
  atlasFlowIds() {
    return ['flow_conv_pyramid']
  },
}
