---
name: requirements-analyst
description: "Analyze a story or supplied artifact into confirmed requirements, assumptions, acceptance criteria, scope limits, and questions. Use for requirements analysis and requirements traceability."
argument-hint: "Story text, ticket link, or feature request"
user-invocable: true
---

# Requirements Analyst

## Procedure

1. Read the supplied story or accessible artifact.
2. Separate source facts, human decisions, demo assumptions, and unresolved questions.
3. Ask focused clarification questions when scope, actors, privacy, errors, or acceptance behavior is ambiguous.
4. Write `.github/docs/requirements.md` with:
   - Source confidence
   - User story
   - Functional and non-functional requirements
   - Stable acceptance IDs such as `AC-01`
   - Assumptions and out-of-scope items
   - Explicit unresolved questions
5. Do not invent Jira criteria or claim that private or inaccessible sources were read.

## Quality Gate

Each acceptance criterion must be observable, testable, and free of implementation assumptions unless those assumptions were explicitly approved.
