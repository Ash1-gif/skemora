/**
 * Layer 0 Vision & Video Domain Atomic Traits (`src/traits/vision_video.ts`):
 * conv2d_block, resnet_stage, unet_encoder_decoder, dit_block, vae_codec,
 * spatiotemporal_attn, flow_matching_head.
 */
import type { AtomicTrait } from '../core/ir'
import { makeDomainTrait } from './domainHelpers'

export const VISION_VIDEO_TRAITS: AtomicTrait[] = [
  makeDomainTrait({
    id: 'conv2d_block',
    category: 'vision_video',
    displayName: 'Spatial Conv2D Feature Stage',
    role: 'mixer',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:conv_in|conv1|stem\\.conv|patch_conv).*weight'],
      optionalPatterns: ['(?:conv2|norm1|bn1).*weight'],
    },
    formulaLatex: 'Y_{c,h,w} = \\sum_{k,u,v} W_{c,k,u,v} X_{k,h+u,w+v} + b_c',
    stageKind: 'vision_conv',
    preset2ChildLabel: '2D Spatial Filter Bank + GroupNorm',
    preset3OpLabel: 'Im2Col Patch Stride + SiLU/ReLU Activation',
    contrastTag: 'Translation Equivariant',
    defaultBadge: 'Conv2D',
    tensorInLabel: s => (s.channelsIn ? `[B, ${s.channelsIn}, H, W]` : '[B, C_in, H, W]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, ${s.channelsOut}, H', W']` : '[B, C_out, H\', W\']'),
    buildNarration: s =>
      `Slides a learned ${s.kernelShape ?? '3x3'} spatial filter bank across ${s.channelsIn ?? 'C_in'} input channels to synthesize ${s.channelsOut ?? 'C_out'} local edge/texture feature maps (${s.tensorCount} SafeTensors).`,
    buildInsightCallout: s =>
      `Local ${s.kernelShape ?? '3x3'} receptive fields scale linearly O(H*W) with image pixels instead of quadratic O((H*W)^2) ViT self-attention.`,
  }),
  makeDomainTrait({
    id: 'resnet_stage',
    category: 'vision_video',
    displayName: 'Residual Conv / Bottleneck Stage',
    role: 'ffn',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:resnets\\.\\d+|layer\\d+\\.\\d+\\.conv).*weight'],
      optionalPatterns: ['(?:shortcut|conv_shortcut|downsample).*weight'],
    },
    formulaLatex: 'y = F(x; \\{W_i\\}) + W_s x',
    stageKind: 'resnet',
    preset2ChildLabel: 'Double-Conv Residual Block + Time/Cond Scale',
    preset3OpLabel: 'Zero-Init Residual Skip Add',
    contrastTag: 'Identity Skip Path',
    defaultBadge: 'ResBlock',
    tensorInLabel: s => (s.channelsIn ? `[B, ${s.channelsIn}, H, W]` : '[B, C, H, W]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, ${s.channelsOut}, H, W]` : '[B, C, H, W]'),
    buildNarration: s =>
      `Projects ${s.channelsIn ?? 'C'} channels through paired normalized convolutions (${s.primaryShapeText}) and sums back the skip tensor so gradient norms stay bounded across deep resolution pyramids.`,
    buildInsightCallout: () =>
      'Additive identity skips prevent vanishing gradients across 50+ convolutional stages without quadratic attention cost.',
  }),
  makeDomainTrait({
    id: 'unet_encoder_decoder',
    category: 'vision_video',
    displayName: 'Multi-Scale U-Net Skip Hierarchy',
    role: 'group',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:down_blocks|up_blocks).*weight'],
      optionalPatterns: ['(?:mid_block|downsamplers|upsamplers).*weight'],
    },
    formulaLatex: 'h_{l}^{\\text{up}} = \\text{UpBlock}(\\text{Concat}(h_{l+1}^{\\text{up}}, h_{l}^{\\text{down}}))',
    stageKind: 'unet_hourglass',
    preset2ChildLabel: 'Downsample Encoder + Cross-Res Skip Concat + Upsampler',
    preset3OpLabel: 'Long-Range Encoder-to-Decoder Skip Fusion',
    contrastTag: 'Hourglass Pyramid',
    defaultBadge: 'U-Net Hourglass',
    tensorInLabel: s => (s.channelsIn ? `[B, ${s.channelsIn}, H/8, W/8]` : '[B, C_lat, H/8, W/8]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, ${s.channelsOut}, H/8, W/8]` : '[B, C_lat, H/8, W/8]'),
    buildNarration: s =>
      `Downsamples latent spatial maps through hierarchical encoder stages into a dense bottleneck (${s.tensorCount} tensors, lead shape ${s.primaryShapeText}), then mirrors back via channel-wise skip concatenations.`,
    buildInsightCallout: () =>
      'Skip-concatenating encoder activations preserves crisp pixel alignment while the bottleneck models global scene layout.',
  }),
  makeDomainTrait({
    id: 'dit_block',
    category: 'vision_video',
    displayName: 'Diffusion Transformer (DiT / MM-DiT) Block',
    role: 'attention',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:transformer_blocks|single_transformer_blocks|double_blocks|single_blocks|joint_blocks).*weight'],
      optionalPatterns: ['(?:adaln|scale_shift_table|norm1\\.linear|context_embedder|img_in|txt_in|time_in|guidance_in|vector_in|final_layer).*'],
    },
    formulaLatex: 'h = h + \\alpha_1 \\text{Attn}(\\gamma_1 h + \\beta_1),\\; h = h + \\alpha_2 \\text{FFN}(\\gamma_2 h + \\beta_2)',
    stageKind: 'dit_diffusion',
    preset2ChildLabel: 'AdaLN-Zero Modulation + Joint Text-Latent Self-Attention',
    preset3OpLabel: 'Zero-Initialized Residual Gate (alpha * f(x))',
    contrastTag: 'Isotropic DiT Scaling',
    defaultBadge: 'DiT / MM-DiT',
    tensorInLabel: s => (s.channelsIn ? `[B, N_patches, ${s.channelsIn}]` : '[B, N_patches, D]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, N_patches, ${s.channelsOut}]` : '[B, N_patches, D]'),
    buildNarration: s =>
      `Modulates D=${s.channelsOut ?? 'D'} latent patch tokens (lead tensor ${s.primaryShapeText}, ${s.tensorCount} SafeTensors) via timestep-conditioned AdaLN shifts/scales inside an isotropic Transformer backbone.`,
    buildInsightCallout: () =>
      'Replaces U-Net convolutions and fixed skip bottlenecks with predictable FLOPs-to-FID scaling borrowed from LLM Transformers.',
  }),
  makeDomainTrait({
    id: 'vae_codec',
    category: 'vision_video',
    displayName: 'Latent Spatial/Causal VAE Codec',
    role: 'embedding',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:vae\\.|quant_conv|post_quant_conv|encoder\\.conv_in|decoder\\.conv_out).*weight'],
      optionalPatterns: ['(?:vae\\.encoder|vae\\.decoder|decoder\\.up_blocks|encoder\\.down_blocks).*'],
    },
    formulaLatex: 'z \\sim \\mathcal{N}(\\mu_{\\phi}(x), \\sigma_{\\phi}^2(x)),\\; \\hat{x} = D_{\\theta}(z)',
    stageKind: 'vae_codec',
    preset2ChildLabel: 'Pixel-to-Latent Downsample Compression & Pixel Decoder',
    preset3OpLabel: 'Diagonal Gaussian KL Bottleneck Sampling',
    contrastTag: '8x Spatial Compression',
    defaultBadge: 'Latent VAE',
    tensorInLabel: () => '[B, 3, H, W]',
    tensorOutLabel: s => (s.channelsOut ? `[B, ${s.channelsOut}, H/8, W/8]` : '[B, C_lat, H/8, W/8]'),
    buildNarration: s =>
      `Compresses raw RGB/video frames (${s.tensorCount} VAE SafeTensors, primary shape ${s.primaryShapeText}) by ~8x spatially into compact continuous latents so denoising runs at 64x fewer elements.`,
    buildInsightCallout: () =>
      'Offloads high-frequency texture synthesis to the VAE decoder so the denoiser spends compute on semantics rather than raw pixels.',
  }),
  makeDomainTrait({
    id: 'spatiotemporal_attn',
    category: 'vision_video',
    displayName: '3D Spatiotemporal Axial / Factorized Attention',
    role: 'attention',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:temporal_transformer|motion_modules|attn_temp|time_attn|rope_3d).*weight'],
      optionalPatterns: ['(?:conv_3d|patch_embedding\\.weight)'],
    },
    formulaLatex: '\\text{Attn}_{3D}(Q, K, V) = \\text{Softmax}\\left(\\frac{\\text{RoPE}_{t,y,x}(Q) \\text{RoPE}_{t,y,x}(K)^T}{\\sqrt{d}}\\right)V',
    stageKind: 'video_spatiotemporal',
    preset2ChildLabel: '3D Axial RoPE + Spatial/Temporal Token Mixing',
    preset3OpLabel: 'Causal Frame-Order Mask & Temporal Motion Sync',
    contrastTag: 'Joint Space-Time',
    defaultBadge: '3D Spatiotemporal',
    tensorInLabel: s => (s.channelsIn ? `[B, T*H*W, ${s.channelsIn}]` : '[B, T*H*W, D]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, T*H*W, ${s.channelsOut}]` : '[B, T*H*W, D]'),
    buildNarration: s =>
      `Mixes patch tokens across frame index T alongside spatial (H, W) coordinates (${s.tensorCount} motion/3D tensors, ${s.primaryShapeText}) to keep object identity coherent over time.`,
    buildInsightCallout: () =>
      'Factorizing or applying 3D Axial RoPE avoids flickering across frames without exploding to full unstructured video attention.',
  }),
  makeDomainTrait({
    id: 'flow_matching_head',
    category: 'vision_video',
    displayName: 'Rectified Flow / Velocity Prediction Head',
    role: 'head',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:proj_out|final_layer\\.linear|final_layer\\.|norm_out\\.linear).*weight'],
      optionalPatterns: ['(?:time_proj|timestep_embedder|final_layer\\.adaLN).*weight'],
    },
    formulaLatex: 'v_{\\theta}(x_t, t) \\approx x_1 - x_0,\\; x_{t+\\Delta t} = x_t + \\Delta t\\, v_{\\theta}(x_t, t)',
    stageKind: 'flow_matching',
    preset2ChildLabel: 'AdaLN Final Norm + Unpatchify Velocity Linear Head',
    preset3OpLabel: 'Straight-Line ODE Transport Step',
    contrastTag: 'Linear ODE Path',
    defaultBadge: 'Flow Velocity Head',
    tensorInLabel: s => (s.channelsIn ? `[B, N_patches, ${s.channelsIn}]` : '[B, N_patches, D]'),
    tensorOutLabel: s => (s.channelsOut ? `[B, C_lat, H_lat, W_lat]` : '[B, C, H, W]'),
    buildNarration: s =>
      `Unpatchifies backbone tokens via ${s.primaryShapeText} output weights to predict the instantaneous transport velocity dx/dt toward clean latent data.`,
    buildInsightCallout: () =>
      'Rectified Flow targets straight-line trajectories between noise and data, cutting sampling from 50+ DDIM steps down to 4–20 steps.',
  }),
]
