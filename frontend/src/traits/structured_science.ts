/**
 * Layer 0 Time-Series, Tabular, Recommendation, Science, Bio-Omics, Robotics, World Models & Classical ML Traits
 * (`src/traits/structured_science.ts`).
 */
import type { AtomicTrait } from '../core/ir'
import { makeDomainTrait } from './domainHelpers'

export const STRUCTURED_SCIENCE_TRAITS: AtomicTrait[] = [
  makeDomainTrait({
    id: 'time_series_patcher',
    category: 'structured_science',
    displayName: 'Channel-Independent Temporal Patch Tokenizer',
    role: 'embedding',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:patch_embedding|ts_patch|value_embedding|input_patch_layer).*weight'],
      optionalPatterns: ['(?:revin|instance_norm).*'],
    },
    formulaLatex: 'P = \\text{Unfold}(\\text{RevIN}(x),\\, L_p, S_p) \\cdot W_p',
    stageKind: 'time_series',
    preset2ChildLabel: 'RevIN Instance Norm + Temporal Patch Projection',
    preset3OpLabel: 'Channel-Independent Sub-Series Unfolding',
    contrastTag: 'Distribution-Shift Safe',
    defaultBadge: 'TS Patcher + RevIN',
    tensorInLabel: () => '[B, C_vars, L_ctx]',
    tensorOutLabel: s => (s.channelsOut ? `[B*C, N_patches, ${s.channelsOut}]` : '[B*C, N_patches, D]'),
    buildNarration: s =>
      `Normalizes each variate series via reversible instance statistics and projects local time patches (${s.primaryShapeText}, ${s.tensorCount} tensors) into compact tokens so attention focuses on multi-horizon dynamics.`,
    buildInsightCallout: () =>
      'Temporal patching cuts attention length by 8x–16x while RevIN absorbs arbitrary sensor unit/scale drift at test time.',
  }),
  makeDomainTrait({
    id: 'seasonal_trend_decomp',
    category: 'structured_science',
    displayName: 'Seasonal-Trend Moving-Average Decomposition',
    role: 'mixer',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:decomp|moving_avg|trend_linear|seasonal_linear).*weight'],
      optionalPatterns: ['(?:autocorrelation).*weight'],
    },
    formulaLatex: 'X_{\\text{trend}} = \\text{AvgPool}_{k}(X),\\quad X_{\\text{seas}} = X - X_{\\text{trend}}',
    stageKind: 'ts_decomp',
    preset2ChildLabel: 'Dual-Branch Trend & Seasonal Residual Separation',
    preset3OpLabel: 'Fourier / Auto-Correlation Period Lag Weighting',
    contrastTag: 'Explicit Trend Split',
    defaultBadge: 'Seasonal/Trend Decomp',
    tensorInLabel: () => '[B, L, D]',
    tensorOutLabel: () => '[B, L, D] (Trend + Seasonal)',
    buildNarration: s =>
      `Separates slow secular drift from repeating periodic harmonics (${s.primaryShapeText}) inside every layer so linear trend predictors and spectral seasonality blocks stay disentangled.`,
    buildInsightCallout: () =>
      'Prevents high-amplitude trend drift from drowning out recurring daily/weekly periodic patterns during multi-step forecasting.',
  }),
  makeDomainTrait({
    id: 'tabular_ft_tokenizer',
    category: 'structured_science',
    displayName: 'Heterogeneous Tabular Feature Tokenizer (FT-Transformer)',
    role: 'embedding',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:feature_tokenizer|weight_num|weight_cat|num_embeddings|cat_embeddings).*weight'],
      optionalPatterns: ['(?:cls_token).*'],
    },
    formulaLatex: 'T_j^{(\\text{num})} = x_j \\cdot w_j + b_j,\\quad T_k^{(\\text{cat})} = E_k[x_k]',
    stageKind: 'tabular',
    preset2ChildLabel: 'Continuous Affine Feature Projections + Categorical Lookups',
    preset3OpLabel: 'Column-Type Bias Embedding & [CLS] Target Gather',
    contrastTag: 'Column-Wise Attention',
    defaultBadge: 'Tabular Feature Tokenizer',
    tensorInLabel: () => '[B, F_num + F_cat]',
    tensorOutLabel: s => (s.channelsOut ? `[B, F+1, ${s.channelsOut}]` : '[B, F+1, D]'),
    buildNarration: s =>
      `Maps every scalar numeric or categorical table column into its own D=${s.channelsOut ?? 'D'} token (${s.tensorCount} feature weights, ${s.primaryShapeText}), enabling Transformer self-attention over higher-order feature interactions.`,
    buildInsightCallout: () =>
      'Elevates heterogeneous columns into uniform sequence tokens so deep attention competes directly with gradient-boosted trees.',
  }),
  makeDomainTrait({
    id: 'rec_two_tower_cross',
    category: 'structured_science',
    displayName: 'Two-Tower Retrieval + Cross-Network Interaction (DCN / DLRM)',
    role: 'mixer',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:cross_net|cross_layers|user_tower|item_tower|dot_interaction).*weight'],
      optionalPatterns: ['(?:embedding_bag|sparse_emb).*weight'],
    },
    formulaLatex: 'x_{l+1} = x_0 (x_l^T w_l) + b_l + x_l',
    stageKind: 'recommendation',
    preset2ChildLabel: 'Explicit Bounded-Degree Cross Network + Tower Similarity',
    preset3OpLabel: 'Pairwise Dot-Product & Late Cosine Scoring',
    contrastTag: 'Explicit Feature Crosses',
    defaultBadge: 'Two-Tower + CrossNet',
    tensorInLabel: () => '[User Sparse + Dense] x [Item]',
    tensorOutLabel: () => '[B, Score / Top-K Ranking]',
    buildNarration: s =>
      `Computes explicit degree-k feature crosses and user-item tower dot products (${s.primaryShapeText}, ${s.tensorCount} ranking tensors) at sub-millisecond candidate-scoring latency.`,
    buildInsightCallout: () =>
      'Explicit polynomial feature crosses capture exact co-occurrence signals (user_age x item_category) poorly learned by plain MLPs.',
  }),
  makeDomainTrait({
    id: 'evoformer_pair_stack',
    category: 'structured_science',
    displayName: 'Evoformer / Pairformer Triangle Axial Attention Stack',
    role: 'attention',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:pair_rep|triangle_update|triangle_attn|msa_stack|outer_product_mean).*weight'],
      optionalPatterns: ['(?:evoformer|pairformer).*weight'],
    },
    formulaLatex: 'z_{ij} \\leftarrow z_{ij} + \\sum_k \\text{Attn}(z_{ik}, z_{jk}) \\text{ (Triangle Inequality)}',
    stageKind: 'bio_evoformer',
    preset2ChildLabel: '1D Sequence/MSA Track <-> 2D Residue-Pair Triangle Track',
    preset3OpLabel: 'Triangle Multiplication & Axial Row/Col Attention',
    contrastTag: '3D Metric Consistency',
    defaultBadge: 'Pairformer / Evoformer',
    tensorInLabel: () => 'Single [B, L, D_s] + Pair [B, L, L, D_p]',
    tensorOutLabel: () => 'Pairwise 2D Geometry [B, L, L, D_p]',
    buildNarration: s =>
      `Co-evolves 1D sequence/MSA representations alongside a 2D LxL pairwise interaction tensor (${s.primaryShapeText}, ${s.tensorCount} structural bio tensors) via triangular updates enforcing Euclidean distance geometry.`,
    buildInsightCallout: () =>
      'Triangle axial updates enforce physical triangle-inequality constraints directly inside 2D attention before any 3D coordinates are emitted.',
  }),
  makeDomainTrait({
    id: 'ipa_structure_module',
    category: 'structured_science',
    displayName: 'SE(3)-Equivariant Structure / Diffusion Coordinate Head',
    role: 'head',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:ipa|structure_module|backbone_update|atom_decoder|diffusion_module).*weight'],
      optionalPatterns: ['(?:frame_proj).*weight'],
    },
    formulaLatex: 'T_i \\in SE(3):\\; x_i^{\\text{global}} = R_i x_i^{\\text{local}} + t_i',
    stageKind: 'bio_structure',
    preset2ChildLabel: 'Local Backbone Rigid-Frame Attention + All-Atom Refinement',
    preset3OpLabel: 'SE(3) Quaternion Rotation & Translation Frame Update',
    contrastTag: 'Rotation Invariant 3D',
    defaultBadge: 'SE(3) Structure Head',
    tensorInLabel: () => 'Single [L, D_s] + Pair [L, L, D_p]',
    tensorOutLabel: () => '[N_atoms, 3] (Angstroms)',
    buildNarration: s =>
      `Translates invariant sequence and pairwise residue features (${s.primaryShapeText}, ${s.tensorCount} tensors) into 3D atomic coordinates invariant to global molecular rotation and translation.`,
    buildInsightCallout: () =>
      'Guarantees identical chemical energies and binding geometry regardless of how a molecule is rotated in 3D space.',
  }),
  makeDomainTrait({
    id: 'robotics_action_chunk_head',
    category: 'structured_science',
    displayName: 'VLA Action-Chunking / Flow Policy Head',
    role: 'head',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:action_head|action_expert|action_out_proj|policy_head|cvae_decoder).*weight'],
      optionalPatterns: ['(?:proprio_proj|state_proj).*weight'],
    },
    formulaLatex: 'a_{t:t+H} \\sim \\pi_{\\theta}(\\cdot \\mid o_t, \\text{lang}, q_t),\\; a \\in \\mathbb{R}^{H \\times DoF}',
    stageKind: 'robotics_vla',
    preset2ChildLabel: 'Proprioceptive State Fusion + Multi-Step Action Horizon Head',
    preset3OpLabel: 'Flow/Diffusion Denoising over Joint Torques & Gripper DoFs',
    contrastTag: 'Smooth H-Step Chunks',
    defaultBadge: 'Action Chunk Head',
    tensorInLabel: s => (s.channelsIn ? `[B, Context, ${s.channelsIn}] + Proprio` : '[B, Context, D] + Proprio'),
    tensorOutLabel: () => '[B, H_horizon, N_DoF]',
    buildNarration: s =>
      `Conditions an action expert/MLP (${s.primaryShapeText}, ${s.tensorCount} control tensors) on multimodal observations and robot proprioception to synthesize coherent H-step action trajectories.`,
    buildInsightCallout: () =>
      'Predicting H-step action chunks instead of greedy single frames suppresses high-frequency robot jitter on multi-modal tasks.',
  }),
  makeDomainTrait({
    id: 'world_model_dynamics',
    category: 'structured_science',
    displayName: 'Latent World-Model Transition / RSSM Dynamics Block',
    role: 'mixer',
    importanceWeight: 3,
    tensorPatterns: {
      requiredPatterns: ['(?:rssm|dynamics_model|transition_model|world_predictor|jepa_predictor).*weight'],
      optionalPatterns: ['(?:posterior_net|prior_net|reward_head).*weight'],
    },
    formulaLatex: 'z_{t+1} \\sim p_{\\theta}(z_{t+1} \\mid h_t, z_t, a_t),\\; h_{t+1} = f_{\\theta}(h_t, z_t, a_t)',
    stageKind: 'world_dynamics',
    preset2ChildLabel: 'Deterministic Recurrent Spine + Stochastic Latent Future Prior',
    preset3OpLabel: 'Action-Conditioned Imagination Rollout Step',
    contrastTag: 'Latent Rollout Planning',
    defaultBadge: 'World Dynamics',
    tensorInLabel: s => (s.channelsIn ? `[B, T, ${s.channelsIn}] + Actions` : '[B, T, D_lat] + Actions'),
    tensorOutLabel: s => (s.channelsOut ? `[B, T_future, ${s.channelsOut}]` : '[B, T_future, D_lat]'),
    buildNarration: s =>
      `Advances compact scene states z_t forward under candidate actions a_t (${s.primaryShapeText}, ${s.tensorCount} dynamics tensors) so planning happens inside latent space instead of regenerating pixels.`,
    buildInsightCallout: () =>
      'Predicting compact latent transitions avoids wasting capacity on stochastic background pixel textures during long rollouts.',
  }),
  makeDomainTrait({
    id: 'classical_ml_estimator',
    category: 'structured_science',
    displayName: 'Declarative Classical Estimator / Decision Ensemble',
    role: 'ffn',
    importanceWeight: 2,
    tensorPatterns: {
      requiredPatterns: ['(?:classical\\.|sklearn\\.|xgboost\\.|lightgbm\\.|catboost\\.|svm\\.|tree_ensemble)'],
      optionalPatterns: ['(?:feature_importances|coef|splits)'],
    },
    formulaLatex: '\\hat{y}(x) = \\sum_{m=1}^{M} \\eta\\, f_m(x)\\quad \\text{or}\\quad \\sigma(w^T \\phi(x) + b)',
    stageKind: 'classical_ml',
    preset2ChildLabel: 'Axis-Aligned Split Ensemble / Margin Kernel Transform',
    preset3OpLabel: 'Leaf Weight Aggregation / Regularized Objective',
    contrastTag: 'Non-Neural Tabular Engine',
    defaultBadge: 'Classical Estimator',
    tensorInLabel: () => '[N_samples, F_features]',
    tensorOutLabel: () => '[N_samples, Score / Class]',
    buildNarration: () =>
      'Evaluates axis-aligned tree splits, kernel support vectors, or convex generalized linear decision boundaries natively on structured feature vectors without gradient-descent tensor layers.',
    buildInsightCallout: () =>
      'Axis-aligned splits naturally isolate threshold discontinuities on medium tabular datasets with ultra-fast CPU inference.',
  }),
]
