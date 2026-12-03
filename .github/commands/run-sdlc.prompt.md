---
name: run-sdlc
agent: agent
description: Run or resume the full Agentic SDLC workflow with approval gates
---

Use the `sdlc-orchestrator` agent and `.github/skills/sdlc-orchestrator/SKILL.md`.

Run or resume the SDLC from the current repository state. Read the current lifecycle artifacts, `git status`, and MCP configuration before starting. Execute phases in order: requirements, architecture, design review, implementation plan, implementation, code review, verification, and PR preparation.

Pause after every phase and ask the user to approve, discuss, revise, or stop. Do not advance without explicit approval. Never publish, merge, deploy, contact real providers, or perform external writes without explicit authorization.
