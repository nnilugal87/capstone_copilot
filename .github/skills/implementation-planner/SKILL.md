---
name: implementation-planner
description: "Create a dependency-ordered, testable implementation plan from approved requirements and architecture. Use for task breakdown, blockers, affected files, verification, and scope approval."
argument-hint: "Approved feature or implementation scope"
user-invocable: true
---

# Implementation Planner

## Procedure

1. Read `.github/docs/requirements.md`, `.github/docs/architecture.md`, and `.github/docs/design-review.md`.
2. Identify tasks ordered by dependency and trace them to acceptance IDs.
3. Name affected files, test coverage, dependencies, blockers, decisions, and verification commands.
4. Write `.github/docs/impl-plan.md`.
5. Do not edit implementation files or begin coding.
6. Mark unavailable source systems or credentials as blocked.

## Quality Gate

No task should be ambiguous enough to change approved scope. Every implementation task should have observable verification and a human approval requirement when scope or integrations are uncertain.
