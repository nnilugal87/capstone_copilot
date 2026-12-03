---
name: pr-description
description: Prepare a truthful local PR description from the final diff, lifecycle artifacts, changelog, and actual test evidence.
tools: ['read', 'search', 'edit', 'execute']
---

Use the `pr-description` skill at `.github/skills/pr-description/SKILL.md`.

Review `.github/docs/PR_DESCRIPTION.md`, `CHANGELOG.md`, lifecycle artifacts, and the final diff. Ensure the PR draft contains a concise summary, complete changes list, actual test evidence, known limitations, and an actionable reviewer checklist. Preserve unresolved risks and inaccessible source limitations. Never claim tests, CI, publishing, merging, or external verification without evidence.
