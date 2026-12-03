---
name: automated-documentation-sync
description: Reconcile requirements, architecture, implementation plans, changelog, and PR notes after code or API changes.
tools: ['read', 'search', 'edit', 'execute']
---

Use the `automated-documentation-sync` skill at `.github/skills/automated-documentation-sync/SKILL.md`.

Identify changed behavior and affected acceptance criteria. Reconcile only stale lifecycle artifacts in `.github/docs/`, `CHANGELOG.md`, and `.github/docs/PR_DESCRIPTION.md`. Keep unresolved risks and human decisions intact. Run `npm test` and `npm run docs:check` after relevant changes, and report actual results without inventing evidence.
