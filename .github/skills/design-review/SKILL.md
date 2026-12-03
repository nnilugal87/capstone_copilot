---
name: design-review
description: "Review architecture against approved requirements for correctness, privacy, security, failures, accessibility, scale, dependencies, and unresolved decisions."
argument-hint: "Architecture or design change to review"
user-invocable: true
---

# Design Review

## Procedure

1. Read `.github/docs/requirements.md` and `.github/docs/architecture.md`.
2. Review correctness, privacy/security, failure handling, accessibility, scale, external dependencies, and scope truthfulness.
3. Record findings and concrete decisions or questions in `.github/docs/design-review.md`.
4. Present resolutions for human approval; do not silently edit architecture or requirements.
5. Mark whether blocking findings are resolved, accepted, or unresolved.

## Finding Format

For each finding, state:

- Area and impact
- Concrete risk
- Recommended decision or question
- Approval state
