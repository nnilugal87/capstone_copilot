# DRAFT PR: ORD-3 Guest Order Tracking and Agentic SDLC Capstone

> **Draft only. The verification/release gate is incomplete.** This is a local description of the current candidate worktree, not an instruction to stage, publish, merge, or deploy it.

## Summary

Implements the fictional Fieldnote Market order-tracking demo with fixture-verified lookup, delivery progress, and consent-gated simulated SMS behavior. Adds bounded HTTP handling, acceptance-traceable tests, lifecycle documentation, Copilot workflow assets, and documentation checks; no real customer data or provider integration is intended.

## Changes Made

- Adds the tracking experience for fixture-matched email or checkout-phone verification, showing status, ETA/date, ordered timeline, items, and optional fictional map metadata. The page uses text rendering for returned values, accessible status messaging, responsive layouts, reduced-motion support, and 15-second polling only while visible.
- Adds in-memory SMS demo enrollment, consent and international-format validation, at-most-once Shipped and Out for Delivery milestone queueing, local tracking links, masked queue state, and STOP suppression. No SMS is sent.
- Adds bounded JSON request parsing, safe malformed/oversized-body responses, generic not-found behavior, restrictive same-origin headers, and contact-free public responses.
- Adds or updates AC-01 through AC-04 tests and the local lifecycle documentation, traceability checker, Copilot agents/skills/prompts/hooks, README, and changelog. Moves lifecycle documents from the repository root into `.github/docs/` and removes the former root copies.
- The candidate worktree also contains an untracked `.env.example`; see the blocker below. Do not include it in a published change until its values are resolved.

## Verification Evidence

- `npm test`: 35 tests passed, 0 failed (including AC-01 through AC-04 coverage).
- `npm run docs:check`: passed; 6 lifecycle documents found, 4 acceptance criteria traced to tests, and local links resolved.
- These are local command results only. No CI run, peer review, or manual browser/viewport verification was performed for this preparation pass.

## Decisions Reflected

- The contract is a local fictional-fixture demo; order verification requires the order number and matching fixture email or phone.
- SMS, STOP, milestones, map information, and tracking refresh are demo behavior. No provider, real customer data, or durable contact state is used.
- The configured `origin` is GitLab. This remains a local draft; publishing to GitHub requires an authorized GitHub remote and explicit approval. No remote write was performed.

## Unresolved Decisions and Blockers

- **Credential-like values in `.env.example`:** the untracked template assigns non-placeholder values to Git, Jira, and Confluence token variables. Values are intentionally omitted here. Treat them as potentially sensitive; determine whether they are live, revoke/rotate them if so, replace them with empty placeholders, and verify the resulting diff before staging or publishing. This is a publication blocker.
- **SMS destination matching:** requirements do not say whether the opt-in destination must match the fixture phone. Current behavior accepts any valid international number after order verification. Product confirmation is required; this preparation did not change behavior.
- **Implementation-plan gate:** the plan still marks fixture-matched verification and secure HTTP/API behavior as pending and final verification as blocked. Reconcile those statuses against the implementation and evidence; do not treat passing tests alone as completion of the full gate.
- **Production limitations:** one fictional in-memory order is used; state resets on restart and refresh is polling-based. There is no production authentication, rate limiting, durable consent/STOP handling, real map/order/SMS integration, legal compliance infrastructure, or deployment hardening. Do not deploy this prototype as-is.

## Reviewer Checklist

- [ ] Resolve the `.env.example` concern and confirm no populated credentials or secrets are in the intended staged diff; do not expose values in review notes.
- [ ] Decide whether SMS opt-in numbers must match the fixture phone and update the approved contract and tests if required.
- [ ] Reconcile pending/blocked implementation-plan statuses with the implementation and acceptance evidence.
- [ ] Run `npm test` and `npm run docs:check` again after any changes and record their actual output.
- [ ] Complete peer review and browser/viewport accessibility and responsive checks; neither is evidenced by this draft's current command runs.
- [ ] Inspect the final staged diff and ensure it contains only approved files, with no external integrations or credentials.
- [ ] Obtain explicit approval before any publishing, merge, deployment, or external integration.