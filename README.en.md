![Capivara Lanches · 07Dev](cover.png)

[Português](README.md) · **English** &nbsp; / &nbsp; [Luís Felipe Carneiro](https://github.com/luisfecarneiro-dev/luisfecarneiro-dev/blob/main/README.en.md) · [07Dev](https://07devpagerp.com.br) · [Product](https://capivaralanches.app.br)

# Two clicks, how many orders?

The restaurant should prepare an order once even if the connection drops after checkout. I designed the flow to recognize repeat attempts and recalculate prices on the server.

![The response for order 42 gets lost. Retrying with the same key returns reference 42.](flow-en.gif)

[View still image](flow-en.png) · Illustration with synthetic data.

**My role:** full-stack developer through **07Dev**, working across domain analysis, responsive UI, backend use cases, PostgreSQL data modeling, access controls, delivery workflows and operational documentation.

> The 26 Aug 2026 acceptance record lists 215 passing unit and contract tests. This count comes from the original internal report. The private suite was not rerun for this study.

## How it works

### The response was lost after checkout

The customer retries with the same key. The order has already been stored in this scenario. Returning its original reference avoids a second sale.

```mermaid
sequenceDiagram
  participant C as Customer
  participant A as Server
  participant B as Database
  C->>A: Checkout with key K
  A->>A: Recalculate and validate
  A->>B: Commit order and items
  B-->>A: Order 42
  A--xC: Response lost
  C->>A: Retry with key K
  A->>B: Look up K
  B-->>A: Order 42
  A-->>C: Same reference
```

<details>
<summary><strong>Price and availability</strong></summary>

The cart shows an estimate. At checkout the server checks current catalog prices, extras and delivery rules before accepting the order.

```mermaid
flowchart TD
  A["Items and options"] --> B["Read current catalog"]
  B --> C["Recalculate extras and delivery"]
  C --> D{"Items available?"}
  D -->|Yes| E["Check order key"]
  D -->|No| F["Explain conflict"]
```

</details>

<details>
<summary><strong>Competing table reservations</strong></summary>

This is a validation scenario. Two QR scans can start from an available table. Storage needs to prevent conflicting reservations.

```mermaid
sequenceDiagram
  participant A as Guest A
  participant M as Table
  participant B as Guest B
  A->>M: Request reservation
  B->>M: Request reservation
  M-->>A: Reservation accepted
  M-->>B: Conflict
  A->>M: Request bill
  Note over A,M: Staff finalizes the bill
```

</details>

## Full engineering notes

<details>
<summary>Context, architecture, decisions and evidence</summary>

### Project overview

**Capivara Lanches / Chalezinho do Capivara** is a digital menu and order-management application built for a food-service business in Brazil. Its documented scope covers product catalogs, configurable items, shopping carts, delivery and pickup, QR-based table ordering, order tracking, kitchen operations and back-office management.

**My role:** full-stack developer through **07Dev**, working across domain analysis, responsive UI, backend use cases, PostgreSQL data modeling, access controls, delivery workflows and operational documentation.

**Documented stack:** Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS 4, PostgreSQL on Neon, Drizzle ORM, Zod, Vercel Blob/Sharp, Vitest and Playwright.

**Evidence status:** a private **v1.0.0 acceptance record dated August 26, 2026** reports approved business flows and **215 passing unit/contract tests**. Subsequent commits address tracking authorization and error behavior as well as table-session resolution. These records are historical; I have **not rerun tests, audited production or independently verified uptime** for this public documentation.

### The engineering problem

A checkout must not trust totals sent by the browser. Retries should not silently create duplicate orders. Delivery charges, variants and availability must be evaluated from server-side state. Table reservations introduce concurrency, while kitchen status transitions need explicit rules and traceable changes. The project addresses these problems with server-side domain validation, transactional persistence, idempotency and access boundaries.

### High-level architecture

```mermaid
flowchart TD
    CUSTOMER[Customers: menu, cart, table, tracking] --> WEB[Next.js / React application]
    STAFF[Operators: orders, kitchen, catalog] --> WEB
    WEB --> API[Validation and authorization boundary]
    API --> DOMAIN[Order, pricing, table, inventory use cases]
    DOMAIN --> DB[(PostgreSQL / Neon)]
    DOMAIN --> MEDIA[Product image storage]
    DOMAIN --> AUDIT[Business events and audit trail]
```

*Conceptual diagram only; does not disclose protected endpoints or live infrastructure layout.*

### Key technical decisions

- **Authoritative server-side pricing:** the server recalculates cart totals, item options, availability and applicable fees.
- **Idempotent order creation:** documented requests carry an idempotency contract and transactional persistence reduces duplicate writes.
- **Explicit table-session lifecycle:** QR-based flows model reservation, ordering, checkout requests and closure as state transitions.
- **Defense in depth:** session boundaries, input validation, security headers, contextual database access and auditing.
- **Evidence-aware delivery:** acceptance records and test counts are distinguished from current production verification.

</details>

## Documentation

| Document | Engineering topic |
| --- | --- |
| [01 · Context](docs/01-context.md) | Product requirements and constraints |
| [02 · Architecture](docs/02-architecture.md) | Domain and infrastructure boundaries |
| [03 · Decisions](docs/03-decisions.md) | Architectural trade-offs |
| [04 · Order consistency](docs/04-order-consistency.md) | Pricing, transactions, idempotency |
| [05 · QR/table sessions](docs/05-table-sessions.md) | State machines and concurrency |
| [06 · Security](docs/06-security.md) | Access control, privacy and trust boundaries |
| [07 · Quality and release](docs/07-quality-release.md) | Tests and release evidence |
| [08 · Operations](docs/08-operations.md) | Deployment, rollback, incident response |
| [09 · Lessons learned](docs/09-lessons-learned.md) | Real defects and engineering improvements |
| [10 · Recruiter walkthrough](docs/10-recruiter-walkthrough.md) | Technical interview discussion |
| [11 · Evidence index](docs/11-evidence-index.md) | Source provenance and limitations |

## Historical evidence, not fabricated metrics

The private acceptance record reports a production deployment and passing quality checks in August 2026. Later engineering changes required additional fixes. Accordingly, this repository **does not claim zero bugs, a presently green CI pipeline, current uptime, production-scale benchmarks, customer revenue, or verified business impact**.

## Disclosure boundary

No proprietary source, credentials, private service identifiers, actual orders, customer information, company contracts, internal endpoints or client-owned media are included. The client's trade name and public application address are included only to identify the work.

Independent in-memory demo with synthetic data. Run with Node.js 24.

```sh
node --test demo.test.mjs
```

---

**Luís Felipe Guimarães Isaías Carneiro** · [07Dev](https://07devpagerp.com.br) · [Authorship and use](NOTICE.md)

More case studies · [NexoLumi CRM](https://github.com/luisfecarneiro-dev/nexolumi-engineering-study-case/blob/main/README.en.md) · [Take Burguer & João Gastrobar](https://github.com/luisfecarneiro-dev/take-joao-case-study/blob/main/README.en.md) · [Glamour Acessórios](https://github.com/luisfecarneiro-dev/glamour-acessorios-case-study/blob/main/README.en.md) · [Olhar Sem Barreiras](https://github.com/luisfecarneiro-dev/olhar-sem-barreiras-case-study/blob/main/README.en.md)
