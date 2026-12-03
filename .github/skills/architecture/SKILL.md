---
name: architecture
description: "Create or revise the smallest viable system architecture from approved requirements. Use for component design, data flow, security boundaries, technology decisions, and Mermaid diagrams."
argument-hint: "Requirements or architecture change to assess"
user-invocable: true
---

# Architecture

## Procedure

1. Read `.github/docs/requirements.md` and unresolved decisions.
2. Ask before choosing architecture where an unresolved product decision affects boundaries or behavior.
3. Document `.github/docs/architecture.md` with:
   - Component responsibilities
   - Data flow
   - Technology choices
   - Security and privacy boundaries
   - Operational limits
   - Mermaid diagram
4. Separate approved demo choices from production requirements.
5. Do not silently resolve blocking findings or invent external integrations.

## Quality Gate

The architecture must describe the smallest viable implementation, identify out-of-scope capabilities, and remain consistent with the requirement acceptance IDs.
