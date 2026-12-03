---
name: sdlc-orchestrator
description: "Coordinate the requirements-to-PR SDLC workflow. Use for running or resuming the repository workflow, delegating specialist phases, managing approval gates, and preserving verified evidence."
argument-hint: "Task, ticket, or workflow state to run or resume"
user-invocable: true
---

# SDLC Orchestrator

## When to Use

Use this skill to run or resume the complete local SDLC, in phase order, with explicit human approval between phases.

## Procedure

1. Read `.github/docs/requirements.md`, architecture, design review, implementation plan, `CHANGELOG.md`, PR draft, and `git status`.
2. Delegate bounded work to Requirements Analyst, architecture, design-review, Implementation Planner, Peer Reviewer, and PR_DESCRIPTION specialists.
3. Keep facts, decisions, assumptions, blockers, and verification evidence separate.
4. Print a completion gate after every phase: summary, artifact paths, decisions, and `approve | discuss | revise | stop`.
5. End the turn at every gate; do not advance without explicit approval.
6. Never publish, merge, deploy, add credentials, contact providers, or perform external writes without explicit authorization.

## Handoff Rules

- Report the specialist used, artifact changed, unresolved decisions, and next phase.
- A phase is complete only when its required artifact and verification evidence exist.
- If a specialist is unavailable, say so and either perform a clearly bounded fallback or stop.

## Phase Paths

- Requirements: `.github/docs/requirements.md`
- Architecture: `.github/docs/architecture.md`
- Design review: `.github/docs/design-review.md`
- Implementation plan: `.github/docs/impl-plan.md`
- PR draft: `.github/docs/PR_DESCRIPTION.md`
