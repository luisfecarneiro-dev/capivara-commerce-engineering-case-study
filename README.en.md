# Capivara Lanches — Software Engineering Case Study

**Transactional Systems · Food Commerce · PostgreSQL · Application Security · Engineering Quality**

[Versão em português](README.md) · [Public product](https://capivaralanches.app.br) · [07Dev portfolio](https://07devpagerp.com.br) · [Developer's GitHub](https://github.com/luisfecarneiro-dev)

> **Documentation-only case study.** This is not the client's source code. It explains business constraints, architecture, technical decisions, debugging and historical validation records without publishing proprietary code, customer data or production configuration.

## Project overview

**Capivara Lanches / Chalezinho do Capivara** is a digital menu and order-management application built for a food-service business in Brazil. Its documented scope covers product catalogs, configurable items, shopping carts, delivery and pickup, QR-based table ordering, order tracking, kitchen operations and back-office management.

**My role:** full-stack developer through **07Dev**, working across domain analysis, responsive UI, backend use cases, PostgreSQL data modeling, access controls, delivery workflows and operational documentation.

**Documented stack:** Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS 4, PostgreSQL on Neon, Drizzle ORM, Zod, Vercel Blob/Sharp, Vitest and Playwright.

**Evidence status:** a private **v1.0.0 acceptance record dated August 26, 2026** reports approved business flows and **215 passing unit/contract tests**. Subsequent commits address tracking authorization and error behavior as well as table-session resolution. These records are historical; I have **not rerun tests, audited production or independently verified uptime** for this public documentation.

## The engineering problem

A checkout must not trust totals sent by the browser. Retries should not silently create duplicate orders. Delivery charges, variants and availability must be evaluated from server-side state. Table reservations introduce concurrency, while kitchen status transitions need explicit rules and traceable changes. The project addresses these problems with server-side domain validation, transactional persistence, idempotency and access boundaries.

## High-level architecture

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

## Key technical decisions

- **Authoritative server-side pricing:** the server recalculates cart totals, item options, availability and applicable fees.
- **Idempotent order creation:** documented requests carry an idempotency contract and transactional persistence reduces duplicate writes.
- **Explicit table-session lifecycle:** QR-based flows model reservation, ordering, checkout requests and closure as state transitions.
- **Defense in depth:** session boundaries, input validation, security headers, contextual database access and auditing.
- **Evidence-aware delivery:** acceptance records and test counts are distinguished from current production verification.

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

**Author:** Luís Felipe Guimarães Isaías Carneiro — Full Stack Developer / 07Dev  
**Compiled:** October 11, 2026 · [Intellectual-property notice](NOTICE.md)
