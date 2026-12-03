---
name: peer-reviewer
description: "Review implementation and tests against approved requirements. Use for read-only code review, actionable findings, security risks, test gaps, and residual-risk reporting."
argument-hint: "Files or implementation change to review"
user-invocable: true
---

# Peer Reviewer

## Procedure

1. Read changed code and tests against `.github/docs/requirements.md`.
2. Review correctness, security, secrets, input validation, error handling, missing data, test coverage, clarity, duplication, and dependency risk.
3. Report findings first, ordered by severity, with file references and suggested corrections.
4. Do not edit files or claim tests, scans, or reviews ran without actual evidence.
5. If no findings remain, state that explicitly and list validation gaps.

## Finding Format

- Severity
- File and line reference
- Impact
- Reproducible evidence
- Suggested correction or test
