# Implementation Plan: ORD-3 Guest Order Tracking Demo

## Scope and Constraints

- Implement only the approved AC-01 through AC-04 local-demo behavior.
- Keep order domain logic in `src/orders.mjs`, HTTP handling in `src/server.mjs`, and presentation in `public/`.
- Use only fictional fixtures under `.test` domains and in-memory state.
- SMS and map behavior remain simulated; do not add provider calls, credentials, real customer data, durable contact storage, or external writes.
- Public responses and errors must omit guest contact fields.

## Dependency-Ordered Tasks

| P | Task | Acceptance | Depends on | Affected files | Observable verification and exit criterion | Status |
| --- | --- | --- | --- | --- | --- | --- |
| P0 | Establish or confirm the fictional order fixtures and public response contract. | AC-01 | Approved requirements and architecture | `src/orders.mjs` | Fixture lookup tests prove a fixture-matched order, ETA/date, ordered timeline, item summary, optional map metadata, and no public email/phone fields. | Complete |
| P0 | Implement fixture-matched guest verification by Order ID plus email or international-format phone. | AC-01, AC-03 | Fictional fixture/public contract | `src/orders.mjs`, `src/server.mjs` | Unit and HTTP tests prove email-only lookup, phone-only lookup, normalized input, wrong/missing details as generic 404 behavior, and no private-field exposure. | Pending |
| P1 | Bind all JSON API inputs to the shared 16 KiB limit and safe invalid-JSON handling. | AC-04 | Verification request contract | `src/server.mjs` | HTTP tests prove malformed JSON and scalar bodies return 400, oversized bodies return 413, and the server remains usable after each request. | Complete |
| P1 | Implement contact-free tracking presentation and 15-second visible-page refresh. | AC-01 | Public DTO and verification endpoint | `public/index.html`, `public/app.js`, `public/styles.css`, `test/public.test.mjs` | Browser/unit evidence proves the status, ETA/date, timeline, items, and available fictional map render; untrusted values use text APIs; polling runs only while visible and stops when lookup is lost. | Complete |
| P1 | Add explicit consent-gated SMS opt-in with international phone validation and masked in-memory state. | AC-02 | Fixture verification and domain contract | `src/orders.mjs`, `src/server.mjs`, `public/index.html`, `public/app.js`, `public/styles.css` | Unit/HTTP/UI tests prove consent is mandatory, international-format phones are accepted, invalid/non-consented requests fail clearly, and no full contact value appears in queue/public responses. | Complete |
| P1 | Implement at-most-one simulated Shipped and at-most-one Out for Delivery demo alert. | AC-02 | SMS opt-in and fixture state | `src/orders.mjs`, `src/server.mjs` | Unit/HTTP tests prove each opted-in milestone queues once, each concise demo message includes status and a local quick-access tracking link, repeats do not add entries, and no delivery/provider call occurs. | Complete |
| P1 | Implement demo STOP and later-milestone suppression. | AC-03 | SMS opt-in and fixture verification | `src/orders.mjs`, `src/server.mjs`, `public/app.js` | Unit/HTTP/UI tests prove STOP removes opt-in, is recorded in-memory, later Shipped/Out for Delivery alerts are suppressed, and STOP acknowledgement contains no private data. | Complete |
| P1 | Apply secure HTTP/API behavior and restrictive same-origin browser headers. | AC-01, AC-03, AC-04 | Server routes and bounded-body handling | `src/server.mjs`, `public/app.js` | Tests prove generic not-found behavior, recoverable error messages, no contact fields in public payloads/logging, 404 handling for unknown routes, and same-origin CSP/cache/header behavior. | Pending |
| P1 | Complete semantic, keyboard, live-status, narrow-viewport, and reduced-motion presentation behavior. | AC-01, AC-02, AC-03 | Tracking and SMS UI | `public/index.html`, `public/app.js`, `public/styles.css` | Automated checks and manual desktop/narrow-viewport review prove semantic landmarks/forms, explicit labels, keyboard-visible focus, live status announcements, reduced motion, and demo labels for SMS/map behavior. | Complete |
| P1 | Add or revise acceptance traceability tests for every AC-01 through AC-04 behavior. | AC-01, AC-02, AC-03, AC-04 | Domain, API, UI tasks | `test/orders.test.mjs`, `test/server.test.mjs`, `test/public.test.mjs`, `test/customizations.test.mjs` | Tests are named and asserted by acceptance ID; `npm test` passes and every acceptance criterion has an observable positive and safe-error case where applicable. | Complete |
| P2 | Run local verification and review the implementation diff for scope/privacy/security regressions. | AC-01–AC-04 | Implementation and test tasks | Implementation, test, and documentation files | `npm test` passes; `npm run docs:check` passes; git diff contains no provider, credential, real-customer, or external-integration additions. A peer review may proceed only after verification. | Blocked: populated credentials found in `.env.example`; SMS opt-in destination-matching decision remains unresolved |

## Acceptance Traceability

- **AC-01:** P0 fixture/public contract; fixture-matched email or phone verification; contact-free tracking DTO; timeline, ETA/date, items, fictional map; 15-second visible polling; generic not-found and accessible UI.
- **AC-02:** P1 consent-gated opt-in; international phone validation; masked in-memory state; at-most-one Shipped and one Out for Delivery simulated alert; status plus local quick-access tracking link; no real delivery.
- **AC-03:** P1 verified STOP; in-memory opt-out; suppression of later milestone alerts; generic secure lookup/tracking errors; no private data exposure.
- **AC-04:** P1 shared 16 KiB body bound; invalid JSON, scalar JSON, and oversized bodies fail safely without process crash.

## Dependencies and Blockers

- **External dependencies:** None for implementation. `Node.js 20+` built-ins and existing browser APIs are sufficient.
- **Unavailable systems/credentials:** No SMS provider, real map provider, production order system, or customer data is required or available by design; these remain blocked by scope approval.
- **State dependency:** Opt-in, opt-out, and queued demo alerts reset with process restart.
- **Implementation blocker:** No task may begin until scope approval is recorded for this plan. Production integrations remain excluded.

## Decisions

- Keep one verified fixture order plus email-or-phone verification as the approved demo mechanism.
- Keep public order responses contact-free and use generic not-found behavior.
- Keep SMS queue and opt-out state in memory and masked.
- Keep map data as fictional metadata, not a real route or location service.
- Keep JSON body handling in `src/server.mjs` with a shared 16 KiB bound.
- Keep polling at 15 seconds and active only while the document is visible.

## Unresolved Decisions

- **SMS opt-in destination matching:** The requirements and plan require international format but do not decide whether the number must match the fixture phone. The current implementation accepts any valid international number after fixture-matched order verification. Product confirmation is needed; behavior was not changed during verification.
- Production authentication, real provider contracts, durable consent storage, legal unsubscribe infrastructure, credentials, and deployment require separate human approval outside this implementation plan.

## Verification Commands

- `npm test`
- `npm run docs:check`
- `git diff --stat` and targeted diff review for privacy, scope, and external-call boundaries.

## Copilot Delivery Practices

1. Do not implement or edit source/tests from this phase.
2. Keep later documentation and PR artifacts unchanged until implementation and verification are complete.
3. Tie implementation test names and assertions to AC-01 through AC-04.
4. Never publish, merge, deploy, call an SMS provider, call a map/provider service, or perform external writes.