# Project Instructions

- Treat `.github/docs/requirements.md` as the approved demo contract, not as the authoritative Jira story. Ask before changing product behavior that is not specified.
- Keep order-domain logic in `src/orders.mjs`, HTTP handling in `src/server.mjs`, and presentation in `public/`.
- Never add real customer data, credentials, provider calls, or persistent guest contact data to this capstone. SMS remains simulated and consent-gated.
- Use safe generic not-found behavior; do not expose contact fields in public API responses; render untrusted values with text APIs rather than HTML injection.
- When behavior or an API changes, inspect `.github/docs/requirements.md`, `.github/docs/architecture.md`, `.github/docs/design-review.md`, `.github/docs/impl-plan.md`, and `CHANGELOG.md`; update only what is stale. Keep acceptance IDs traceable to tests.
- Run `npm test` and `npm run docs:check` after relevant changes. Report checks that were not run; never invent evidence.
- Keep the work local until a human approves external integrations, GitHub publishing, or deployment. The configured repository remote is GitLab.