---
name: automated-documentation-sync
description: Reconcile requirements, architecture, plans, changelog, and PR notes after code or API changes. Use during implementation, review, or release preparation when documentation may be stale.
---

# Automated Documentation Sync

Keep the implementation and its lifecycle record consistent without inventing product decisions.

1. Identify the changed behavior, API contract, data shape, security boundary, and affected tests.
2. Read `.github/docs/requirements.md`, `.github/docs/architecture.md`, `.github/docs/design-review.md`, `.github/docs/impl-plan.md`, and `CHANGELOG.md` before editing documentation.
3. If the source story is unavailable or a behavior is ambiguous, ask the human. Label any accepted demo assumption; do not present it as a confirmed product requirement.
4. Update only the artifacts that are now stale. Preserve review findings, unresolved risks, and blockers that remain true.
5. Keep acceptance-criteria IDs in `.github/docs/requirements.md` traceable to tests. Run `npm run docs:check` and `npm test`.
6. Update `.github/docs/PR_DESCRIPTION.md` with the final change list, actual test evidence, known limitations, and an actionable reviewer checklist. Never claim a test, CI run, review, or remote PR that did not happen.
7. Report changed docs, check results, unresolved questions, and anything that still needs human approval.

The documentation check validates required lifecycle files, local links in the primary docs, and acceptance-criteria references in tests. It does not prove that prose is factually current; inspect the affected sections and ask for review when needed.