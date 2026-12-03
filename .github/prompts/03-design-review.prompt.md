---
name: design-review
agent: agent
description: Conduct a structured pre-implementation architecture review
---
Review `.github/docs/architecture.md` against `.github/docs/requirements.md` as a senior reviewer before production implementation. Identify gaps and risks in correctness, privacy/security, failure handling, scale, accessibility, and external dependencies. For every finding, state impact and a concrete decision or open question. Record findings in `.github/docs/design-review.md`. Do not silently change the architecture; present suggested resolutions for human approval and update architecture only after approval.