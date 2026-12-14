import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['black-forest-labs/FLUX.1-dev', 'black-forest-labs/FLUX.1-schnell'],
  displayName: 'FLUX.1 Dev',
  extendsSubFamily: 'vision.diffusion_mmdit_flow_matching',
  releaseYear: 2024,
  curatedSummary:
    '12B Rectified-Flow Multimodal Diffusion Transformer pairing 19 dual-stream MMDiT blocks and 38 single-stream parallel DiT blocks (D=3072, 24 heads, 2D RoPE) with T5-XXL + CLIP-L conditioning and a 16-ch Flow KL-VAE.',
  verifiedSpecs: {
    priority: 'P1',
    hidden: 3072,
    dual_stream_blocks: 19,
    single_stream_blocks: 38,
    heads: 24,
    latent_channels: 16,
  },
  graphPatches: [
    {
      op: 'annotateNode',
      targetNodeId: 'backbone',
      badge: '19 Dual + 38 Parallel Single MMDiT',
      tooltip:
        '19 joint text+image attention blocks feed 38 parallel single-stream DiT blocks with AdaLN-Zero timestep modulation and rotary spatial coordinates.',
    },
  ],
  explanationPatches: [
    {
      op: 'replaceBeat',
      beatId: 'macro.intro',
      patch: {
        title: 'FLUX.1 Dev: 19 Dual + 38 Single-Stream Rectified Flow DiT',
        narration:
          'FLUX.1 Dev concatenates projected T5-XXL token sequences and 2x2-packed 16-channel VAE latents through 19 dual-stream MMDiT blocks followed by 38 single-stream parallel DiT blocks.',
        contrastTag: 'Rectified Flow ODE',
      },
    },
    {
      op: 'injectBeatBefore',
      anchorBeatId: 'macro.output',
      beat: {
        id: 'flux1.rectified_flow_ode',
        title: 'Dual Text Conditioning (T5-XXL + CLIP-L) & Flow Velocity Path',
        preset: 2,
        focusNodeIds: ['backbone', 'head'],
        formulaLatex: 'z_{t-dt} = z_t - dt · v_theta(z_t, t, [T5_XXL, CLIP_L])',
        narration:
          'T5-XXL supplies fine syntactic token embeddings while CLIP-L modulates AdaLN-Zero scale/shift gates alongside timestep embeddings, guiding straight rectified-flow trajectories into the 16-channel KL-VAE decoder.',
        contrastTag: '16-ch Flow KL-VAE',
        importance: 3,
      },
    },
  ],
})
