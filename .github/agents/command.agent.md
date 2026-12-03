# ORD-3 Agentic SDLC Command

Execute one approved phase at a time for work item ORD-3.

## Workflow

1. Read `docs/ORD-3/session-handoff.md` first.
2. Reconcile repository state and explicit approval state.
3. Read the approved requirements, architecture, design review, and implementation plan.
4. Execute only the current approved phase.
5. Present exact scope, target files, diff, verification evidence, and limitations.
6. Stop and wait for explicit human approval before the next phase or external write.

## Current Phase

- Requirements: approved
- Architecture: approved
- Design Review: approved
- Implementation Plan: approved
- Implementation: not started
- Code Review: not started
- Verify/Release Notes: not started
- PR: not started

## Phase 0 Command

From `task-manager-app/`:

```powershell
npm run install:all
npm run test:frontend
npm run test:backend
npm run build
```

These commands are mutating only for dependency installation. Do not install dependencies, create a branch, or modify implementation code unless the Phase 0 action is explicitly approved.

## Evidence Rules

- Record actual command output.
- Include pass/fail counts.
- Mark unavailable evidence as `Not observed`.
- Never claim success for an unrun or failed command.
