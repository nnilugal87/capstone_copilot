---
name: implementation
agent: agent
description: Implement the next approved task and keep docs and tests aligned
---
Read `.github/docs/impl-plan.md`, the approved requirements, relevant code, and tests. Select the next unblocked task only. Ask before changing scope or adding external dependencies/integrations. Implement the smallest cohesive change, add or update tests tied to acceptance IDs, reconcile affected docs, then run `npm test` and `npm run docs:check`. Report exact results and any remaining blockers.