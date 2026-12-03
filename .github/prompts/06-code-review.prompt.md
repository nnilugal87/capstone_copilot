---
name: code-review
agent: agent
description: Review implementation against the capstone's code-review checklist
---
Review changed code and tests against `.github/docs/requirements.md`. Evaluate correctness; security, input validation, and secrets; API failures and missing/empty data; happy-path and not-found/missing-field coverage; clarity; duplication; and dependency safety. Lead with actionable findings ordered by severity and cite files. Do not edit code. Do not claim tests or vulnerability scans ran unless you have actual evidence. State residual risks if no issue is found.