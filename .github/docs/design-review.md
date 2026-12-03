# Design Review: ORD-3 Guest Order Tracking Demo

## Review Status

**Approved for the local AC-01–AC-04 demo only; not approved for production.** The approved requirements and architecture form a consistent, provider-free local prototype contract for fixture-based tracking, consent-gated simulated SMS, opt-out, accessibility, and bounded request handling.

## Findings and Decisions

| Area | Impact and risk | Concrete decision | Approval state |
| --- | --- | --- | --- |
| Guest verification | Incorrect fixture matching could expose or misassociate another guest's order. | Require a fixture-matched Order ID plus one matching fixture email or phone. One valid verification value is sufficient. | Approved |
| Tracking details | Missing or malformed public data would break the tracking flow or expose private fields. | Return only status, ETA/date, ordered timeline, item summary, and optional fictional map metadata. Public DTOs omit contact fields. | Approved |
| SMS consent | Without explicit consent, simulated updates could be sent unexpectedly. | Require explicit consent and international-format phone input; retain only masked in-memory opt-in state. | Approved |
| Milestones | Excess or duplicate alerts could create misleading notification behavior. | Queue at most one concise demo alert for Shipped and one for Out for Delivery, containing status and a local quick-access tracking link. | Approved |
| STOP | Later milestones must not continue after opt-out. | Process STOP through a demo endpoint and suppress later simulated milestone alerts with in-memory state. | Approved |
| Personal data | Contact values create privacy, logging, and response-exposure risks. | Never persist or log contact values and never include them in public responses or error details. | Approved |
| External dependencies | Provider or real-map integration would change scope and may introduce credentials or external writes. | Use a fictional static map description, in-memory fixtures, and no SMS/map/provider calls. | Approved |
| Error handling | Invalid details or malformed fixtures could enumerate data or crash the process. | Preserve generic not-found behavior, clear validation failures, and recoverable missing-fixture/API messages. | Approved |
| Request safety | Oversized or malformed JSON can cause resource exhaustion or process failure. | Enforce a shared 16 KiB body limit and safe invalid-JSON handling in `src/server.mjs`, with no contact data in errors. | Approved |
| Accessibility | Low-visibility status changes or inaccessible controls would exclude keyboard/screen-reader users. | Use semantic landmarks/forms, explicit labels, keyboard-visible focus, live status announcements, and reduced-motion support. | Approved |
| Reliability and state | Polling or process restart could present stale or unavailable behavior. | Refresh every 15 seconds only while visible; keep state in memory, reset it on restart, and provide recoverable browser messages. | Approved |
| Scope truthfulness | Treating the local prototype as production-ready could create false compliance or security assumptions. | Keep production integration, legal opt-out infrastructure, durable storage, real authentication, maps, SMS, credentials, deployment, and real customer data explicitly out of scope. | Approved |

## Blocking Findings

No blocking findings remain for the approved local demo scope.

## Unresolved Decisions

- **SMS opt-in destination matching:** The contract and implementation plan do not decide whether the opt-in number must match the fixture phone or may be any valid international number. The current implementation accepts any valid international number after order verification; product confirmation is needed. No behavior change was made during verification.
- Production integrations and compliance, identity hardening, durable consent storage, real map/provider contracts, and deployment require separate human approval outside this phase.

## Release Gate

The AC-01–AC-04 local prototype may be demonstrated after implementation and tests satisfy the approved contract. It is not approved for production. Production release would require separate decisions and reviews covering a production identity flow, real map/location integration, real SMS/provider contracts, signed tracking links, durable consent and STOP storage, legal opt-out compliance, credentials, and deployment controls.

## Acceptance Traceability

- **AC-01:** fixture verification and public tracking DTO with timeline, ETA/date, items, and optional fictional map metadata.
- **AC-02:** consent-gated opt-in, international phone validation, at-most-once milestone demo alerts, local tracking link, and no real delivery.
- **AC-03:** in-memory STOP, later-alert suppression, generic secure errors, and no private-data disclosure.
- **AC-04:** shared 16 KiB body limit and safe malformed-JSON handling without process failure.