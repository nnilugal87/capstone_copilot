# Changelog

## 1.0.0 - 2026-11-30

- Added a guest order tracking page with verified lookup, progress timeline, and estimated arrival.
- Added semantic landmarks and labels, keyboard-visible focus, live status announcements, responsive narrow layouts, explicit SMS/map demo labels, and reduced-motion behavior.
- Refreshes tracking every 15 seconds only while the page is visible and stops polling when lookup is lost.
- Added consent-gated SMS enrollment and at-most-once simulated Shipped and Out for Delivery alerts with local tracking links; STOP records an in-memory opt-out and later milestones are suppressed. No SMS provider is contacted.
- Added bounded JSON API handling, generic not-found responses, browser security headers, and unit/integration tests.
- Added Agentic SDLC artifacts, Copilot customizations, documentation traceability checks, and a PR description draft.
- Marked production integrations and confirmation of private Jira acceptance criteria as out of scope/blocking.
- Marked real providers, durable storage, compliance infrastructure, production authorization, and deployment as out of scope.