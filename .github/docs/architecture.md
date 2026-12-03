# Architecture: Guest Order Tracking Demo

## Context

This architecture implements the approved ORD-3 local demo contract: AC-01 through AC-04. It uses fictional order data and simulated SMS behavior; it is not a production tracking system or real-time service.

## Components

```mermaid
flowchart LR
  Guest[Guest browser]
  UI[Accessible static UI
lookup, timeline, map, SMS controls]
  API[Bounded Node HTTP API
static assets and demo endpoints]
  Domain[Order domain service
verification, tracking, milestones, STOP]
  Fixture[(In-memory fictional fixture
order and masked SMS state)]

  Guest -->|lookup and SMS actions| UI
  UI -->|same-origin requests| API
  API --> Domain
  Domain --> Fixture
  API -->|public tracking DTO or demo result| UI
```

### Guest Browser

Renders the lookup form, verified order, ordered progress timeline, ETA, items, optional fictional map metadata, and consent-gated SMS controls. It submits one fixture-matched verification value: email or international-format phone. Visible tracking refreshes every 15 seconds. Untrusted values are rendered through text APIs, and status changes use accessible live announcements.

### Node HTTP API

Serves same-origin static assets and bounded demo endpoints for health, lookup, SMS opt-in, simulated Shipped/Out for Delivery milestones, and STOP opt-out. Every endpoint applies a 16 KiB body limit and safe invalid-JSON handling. Responses use generic not-found and recoverable error behavior, exclude contact fields, avoid guest contact logging, and use restrictive same-origin headers.

### Order Domain

Keeps order and notification behavior in `src/orders.mjs`. It normalizes and matches only in-memory fixture values, maps successful verification to public tracking data, and returns no private contact fields. It validates international phone format and consent, maintains masked SMS opt-in/opt-out state, queues at most the concise demo alerts required for milestone behavior, and suppresses later alerts after STOP.

### In-Memory Fixture

Contains only fictional order, status, timeline, ETA, item, route/map, and masked phone/email values under the local `.test` fixture domain. State resets on process restart. Milestones are explicit demo operations, not provider events or real SMS delivery.

## Data Flow

1. Guest submits an order number and one verification value: fixture-matched email or phone.
2. HTTP handling validates the bounded request and delegates fixture matching and public DTO mapping to the order domain.
3. Success returns only status, ETA, estimated date, timeline, item summary, and optional fictional map metadata. Invalid details receive a generic secure error.
4. A consented SMS opt-in first validates the international-format phone; the domain records only masked demo state.
5. A simulated Shipped or Out for Delivery milestone queues one concise demo SMS containing status and a local quick-access tracking link. STOP changes masked state to unsubscribed and suppresses later milestones.
6. Visible-page polling refreshes public tracking every 15 seconds; missing fixtures or API failures produce recoverable browser messages.

## Technology Decisions

- **Node.js 20+ built-ins:** smallest local runtime with no external provider or framework dependency.
- **Vanilla HTML/CSS/JavaScript:** same-origin static presentation with no build step and text-node rendering.
- **15-second visible polling:** deterministic simulated refresh; no real-time event infrastructure.
- **In-memory fixtures and state:** predictable demo behavior with no guest contact persistence or logging.
- **16 KiB request bound:** shared safety limit for JSON API bodies, with AC-04 invalid-JSON handling in the HTTP layer.

## Security and Privacy Boundaries

The demo uses fixture-matched Order ID plus matching fixture email or phone as the verification mechanism. It has no account authentication and must not be represented as a production security boundary. Public responses never include contact fields, and request handling does not persist or log guest contact information. It validates lengths and international phone format, rejects oversized or malformed JSON safely, uses generic not-found behavior, and applies restrictive same-origin response headers.

## Operational Limits and Reliability

Bind to `127.0.0.1`; do not deploy as-is. The browser should remain usable at narrow and desktop widths, expose semantic forms and landmarks, maintain keyboard-visible focus and reduced-motion support, and clearly label every SMS and map function as demo behavior.

The local process is the complete runtime boundary. Missing fixtures or API errors must remain recoverable and must not expose contact fields. State resets on restart, so opt-in, opt-out, and queued demo alerts are not durable.

## Out of Scope

Production order-system integration, real-time provider events, durable customer storage, real maps/location services, real SMS delivery, unsubscribe compliance infrastructure, legal opt-out processing, credentials, production authentication hardening, deployment infrastructure, and real customer data remain out of scope.

## Acceptance Traceability

- **AC-01:** fixture verification, public tracking DTO, timeline, ETA/date, and optional fictional map metadata.
- **AC-02:** consent-gated opt-in, international phone validation, simulated milestone alert, local tracking link, and no provider delivery.
- **AC-03:** in-memory STOP, later-alert suppression, and generic secure error handling.
- **AC-04:** HTTP 16 KiB body bound and safe invalid-JSON rejection without process failure.