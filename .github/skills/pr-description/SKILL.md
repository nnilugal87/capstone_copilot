---
name: pr-description
description: "Prepare a truthful local PR description from the final diff, lifecycle artifacts, changelog, and actual test evidence. Use for PR drafts and reviewer checklists."
argument-hint: "Change set or release scope"
user-invocable: true
---

# PR Description

## Procedure

1. Review `.github/docs/PR_DESCRIPTION.md`, `CHANGELOG.md`, lifecycle artifacts, and the final diff.
2. Fill `.github/docs/PR_DESCRIPTION.md` with:
   - 2–3 sentence summary
   - Complete changes list
   - Actual test evidence
   - Known limitations
   - Reviewer checklist
3. Preserve unresolved risks and inaccessible source limitations.
4. State the configured GitLab remote and that publishing to GitHub requires explicit approval.
5. Do not claim tests, CI, review, publishing, merging, or external verification unless evidence exists.

## Quality Gate

A review checklist item must be specific and actionable. Every test statement must copy or summarize actual command output.
