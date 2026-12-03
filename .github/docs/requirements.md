# Requirements: ORD-3 Guest Order Tracking

## Source and Confidence

- Jira source: [ORD-3 Guest Real-Time Order Tracking & SMS Notifications](https://epam-team-ilai2jty.atlassian.net/jira/browse/ORD-3).
- The issue description and acceptance criteria AC1–AC3 were confirmed from the shared Jira page on 2026-11-30.
- Jira reconciliation is complete for the capstone contract below.
- Production integrations and legal/compliance details remain out of scope unless separately approved.

## User Story

As a guest who placed an order, I want to track my order through a secure portal and optionally receive text updates, so I can monitor delivery progress without creating an account.

## Functional Requirements

1. A guest can enter an order number and verify it with the phone number or email used at checkout.
2. After verification, the app shows status, estimated delivery date, ETA, ordered timeline, items, and an optional fictional map view.
3. The displayed order refreshes periodically while the page is visible.
4. A guest can opt in to simulated order-status texts with explicit consent and an international-format phone number.
5. The prototype simulates Shipped and Out for Delivery alerts with status and a quick-access tracking link.
6. The guest can stop simulated updates, and later milestone alerts are suppressed.
7. The guest can use only fictional fixture data; no real customer data or real SMS delivery is used.

## Acceptance Criteria

### AC-01: Guest Tracking Portal & Verification

Given a guest visits the public tracking page, when they enter an Order ID and matching checkout phone number or email, then the app securely verifies the fixture, displays an ordered progress timeline with estimated delivery date/ETA, and shows map information only when available.

### AC-02: Automated SMS Notifications & Opt-In

Given a guest opts in during or after checkout, when the fixture reaches Shipped or Out for Delivery, then the app queues one concise demo SMS containing the status and a quick-access tracking link and sends no real message.

### AC-03: Opt-Out & Error Handling

Given the guest receives or requests simulated SMS updates, when STOP is processed or invalid tracking details are submitted, then the demo suppresses later alerts or returns a clear, secure error without exposing private data.

### AC-04: Safe Request Handling

Given invalid JSON or a request body larger than 16 KiB, when an API endpoint receives it, then the app returns a safe client error and does not crash.

## Non-Functional Requirements

- **Privacy:** Do not persist or log guest contact information. Do not include contact data in public responses or error details.
- **Security:** Verify with fixture-matched order and phone/email, validate input lengths and international phone format, bound request bodies, and use restrictive same-origin headers.
- **Accessibility:** Use semantic landmarks and forms, explicit labels, keyboard-visible focus, live status announcements, and reduced-motion support.
- **Usability:** The flow works on narrow and desktop viewports and clearly labels every map and SMS function as demo behavior.
- **Maintainability:** Keep order logic in `src/orders.mjs`, HTTP handling in `src/server.mjs`, and presentation in `public/`.
- **Reliability:** Missing fixtures or API errors provide recoverable messages without exposing contact fields.

## Assumptions

- The supplied requirements artifact is the approved demo contract; the Jira story is recorded as supporting source rather than an externally re-read source during this phase.
- "Securely verifies" means a fixture-matched Order ID plus matching fixture email or phone; no production authentication or account system is implied.
- AC-04 is a local safety-hardening criterion added to the capstone contract and is not claimed as Jira acceptance criterion AC1–AC3.
- Polling, fixture status, ETA, and map data are simulated demo behavior with no real-time or provider integration.

## Unresolved Questions

- **SMS opt-in destination matching:** AC-02 requires an international-format phone number but does not specify whether it must match the fixture phone. The implementation accepts any valid international number after fixture-matched order verification. Product confirmation is needed; behavior was not changed during verification.
- Production integrations, compliance, authentication, and deployment decisions are explicitly out of scope and may require separate approval.

## Out of Scope

Production order-system integration, real-time provider events, durable customer storage, real maps/location services, real SMS delivery, unsubscribe compliance infrastructure, legal opt-out processing, credentials, authentication hardening, deployment infrastructure, and real customer data remain out of scope.