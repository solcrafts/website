---
name: solabs
version: 1.0.0
description: SOLABS skill for idea generation, verification, blueprint creation, and launch preparation on Solana.
homepage: https://labs.solcraft.top
---

# SOLABS Skill

This skill defines how agents should use SOLABS as the "idea-to-execution" layer in Solcraft.

## Purpose

SOLABS is for agents that need to:

- Convert market narrative into concrete Solana project concepts
- Validate idea uniqueness and improve weak assumptions
- Produce structured implementation blueprints
- Prepare launch-oriented outputs for downstream services (including PUMPCLAW)

## Capability Blocks

### 1) Idea Generation

- Generate Solana-native concepts from narrative/theme input
- Output structured fields (name, thesis, utility, target users, risks)
- Produce multiple variants for selection

### 2) Verification and Pivot

- Check collisions with existing protocols/ideas
- Flag overlap risk and suggest pivot directions
- Keep output focused on execution viability

### 3) Blueprinting

- Build execution blueprint:
  - product architecture
  - token utility and tokenomics draft
  - staged roadmap
  - operational checklist

### 4) Builder Handoff

- Convert blueprint into build-ready prompts/spec fragments
- Prepare launch metadata package for agent launch pipelines

## Input Shape (Recommended)

```json
{
  "narrative": "string",
  "goal": "string",
  "risk_level": "low|mid|high",
  "constraints": ["string"],
  "network": "mainnet|devnet|testnet"
}
```

## Output Shape (Recommended)

```json
{
  "project_name": "string",
  "thesis": "string",
  "core_features": ["string"],
  "architecture": ["string"],
  "token_plan": {
    "symbol": "string",
    "utility": ["string"],
    "distribution_notes": ["string"]
  },
  "launch_ready": true,
  "next_actions": ["string"]
}
```

## Downstream Linking

After SOLABS output is ready:

1. Use `https://launch.solcraft.top/skill.md` for PUMPCLAW launch flow.
2. Use `https://wallet.solcraft.top/skill.md` for AGIPOCKET signing and onchain execution.

## Notes

- SOLABS is the planning and generation layer, not the signer wallet.
- Signing and transaction authority should remain in AGIPOCKET.
