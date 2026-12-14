import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "edbeeching/decision-transformer-gym-hopper-medium",
  "archKey": "edbeeching_decision_transformer_gym_hopper_medium_arch",
  "family": "robotics_control",
  "subfamilyId": "robotics_control.offline_rl_policy",
  "priority": "P5",
  "displayName": "Decision Transformer",
  "paperOrFamily": "edbeeching - Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL)",
  "summary": "Decision Transformer (edbeeching/decision-transformer-gym-hopper-medium) implements Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL) via DecisionTransformerModel (3 layers, D=128; 1,122 HF downloads).",
  "mechanisms": [
    "DecisionTransformerModel backbone (decision_transformer)",
    "3 layers with D=128, 1 heads",
    "Subfamily family grammar: Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL)"
  ],
  "defaultDims": {
    "hidden": 128,
    "layers": 3,
    "heads": 1,
    "vocab": 1,
    "contextLength": 1024
  },
  "diagram2d": {
    "inputLabel": "Multi-camera visual obs + proprioception + instruction",
    "outputLabel": "Continuous/discrete k-step robot action trajectories",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "3 layers / 1 heads",
        "detail": "D=128 - DecisionTransformerModel"
      }
    ],
    "stageOverrides": {
      "dt_gpt": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Causal GPT-Style Return-Conditioned Trajectory Transformer (DT)",
            "sublabel": "D=128",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Decision Transformer Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "dt_tok",
        "archetype": "vision_vit",
        "headCount": 1
      },
      {
        "stageId": "dt_gpt",
        "archetype": "transformer_gqa",
        "headCount": 1
      },
      {
        "stageId": "dt_prompt",
        "archetype": "cross_attn_cond",
        "headCount": 1
      },
      {
        "stageId": "dt_head",
        "archetype": "vla_action",
        "headCount": 1
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Decision Transformer Live Walkthrough",
    "focusSummary": "Traces Decision Transformer across Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL) (3 layers, D=128).",
    "stageNarrations": {
      "dt_tok": {
        "headline": "Decision Transformer: Return-to-Go (RTG), Observation State & Action Triplet Interleave",
        "summary": "Converts offline reinforcement learning into sequence modeling by interleaving desired future cumulative reward R_t alongside states and past actions. Configured on Decision Transformer (D=128).",
        "formula": "T_ctx = Interleave([Embed(R_t), Embed(s_t), Embed(a_t)]_{t=1..K}) + TimestepEmb(t)",
        "intuition": "Transforms activations along (R_t, S_t, A_t) TRIPLET inside Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL)."
      },
      "dt_gpt": {
        "headline": "Decision Transformer: Causal GPT-Style Return-Conditioned Trajectory Transformer (DT)",
        "summary": "Conditions causal self-attention over past (Return, State, Action) triplets so the model recalls which optimal actions historically achieved the queried target Return-to-Go. Configured on Decision Transformer (D=128).",
        "formula": "H = CausalTransformer_L(T_ctx)",
        "intuition": "Transforms activations along CAUSAL GPT TRAJ inside Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL)."
      },
      "dt_prompt": {
        "headline": "Decision Transformer: Optional Prompt-Trajectory Cross-Attention / In-Context Task Spec",
        "summary": "Aligns current trajectory step tokens with desired return/skill demonstrations in multi-task offline RL. Configured on Decision Transformer (D=128).",
        "formula": "H_ref = LayerNorm(H + OptionalPromptDemoAttn(H))",
        "intuition": "Transforms activations along PROMPT TRAJ REFINE inside Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL)."
      },
      "dt_head": {
        "headline": "Decision Transformer: Autoregressive Action Prediction Head (Conditioned on Target RTG)",
        "summary": "Reads hidden states exclusively at state positions s_t to emit continuous or discrete actions calibrated to achieve target cumulative reward. Configured on Decision Transformer (D=128).",
        "formula": "a_hat_t = ActionLinear(H_at_state_t)",
        "intuition": "Transforms activations along RTG ACTION HEAD inside Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL)."
      }
    }
  }
})
