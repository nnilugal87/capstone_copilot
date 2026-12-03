---
applyTo: "**"
description: "Project-wide SDLC, security, documentation, and MCP rules for the Fieldnote Market capstone."
---

# Project Instructions

## Code Organization

- Keep order-domain logic in `src/orders.mjs`.
- Keep HTTP handling in `src/server.mjs`.
- Keep presentation in `public/`.
- Never add real customer data, credentials, provider calls, or persistent guest contact data.
- Keep SMS simulated and consent-gated.
- Use generic not-found behavior and never expose contact fields in public API responses.
- Render untrusted values with text APIs rather than HTML injection.

## Lifecycle Documentation

After behavior or API changes, inspect:

- `.github/docs/requirements.md`
- `.github/docs/architecture.md`
- `.github/docs/design-review.md`
- `.github/docs/impl-plan.md`
- `CHANGELOG.md`
- `.github/docs/PR_DESCRIPTION.md`

Update only stale artifacts and keep acceptance IDs traceable to tests.

## Verification and External Operations

- Run `npm test` and `npm run docs:check` after relevant changes.
- Report actual command results and never fabricate test evidence.
- Keep external integrations disabled until explicitly approved.
- Do not publish, merge, deploy, or create remote content without explicit approval.

## MCP and Secrets

- Git MCP configuration: `.vscode/mcp.json` and `.mcp.json`
- Environment template: `.env.example`
- Local environment file: `.env`
- Never commit `.env` or populated credentials.
- Prefer OAuth or VS Code SecretStorage for MCP authentication.
