# vuln-to-fix

A local-first security code review lab built around a realistic product-style application. Practice tracing vulnerabilities from attacker-controlled entry points through routes, middleware, services, and persistence; validate findings with tests and PoCs; then review root-cause patches.

> **Safety:** This repository intentionally contains vulnerable code for local education. Run it only on your own machine using the provided Docker Compose setup. Do not expose the services to a public network or use real credentials/data.

## What you will practice

- Manual security code review (sources, sinks, trust boundaries, and call paths)
- BOLA/IDOR and broken object-level authorization across five progressive cases
- Authentication, authorization, tenant isolation, and mass assignment
- SQL injection, SSRF, and path traversal review modules (curriculum roadmap)
- Reading NestJS guards, middleware, controllers, services, Prisma queries, and tests
- Writing minimal PoCs, validating reachability, and reviewing root-cause fixes

## Stack

- Web: Next.js, React, TypeScript
- API: NestJS, TypeScript
- Database: PostgreSQL + Prisma
- Tests: Jest, Supertest, Playwright (progressively introduced)
- Local environment: Docker Compose

## Quick start

Prerequisites: Docker Desktop with Compose.

```bash
docker compose up --build
```

The initial scaffold exposes the web app at http://localhost:3000 and the API at http://localhost:4000. Database access is bound to localhost only. Follow the setup instructions in [docs/SETUP.md](docs/SETUP.md).

## Learning path

1. Read [the lab methodology](docs/METHODOLOGY.md) before opening a challenge.
2. Start with [Access Control — Level 01](labs/access-control/level-01/README.md).
3. For each level: map the route, trace the identity and resource IDs, inspect guards and service calls, write a PoC, add a regression test, and propose the smallest root-cause fix.
4. Use [the review checklist](docs/SECURITY-REVIEW-CHECKLIST.md) to record evidence.
5. Compare your reasoning with the remediation notes only after completing your own review.

## Repository map

- `apps/api` — NestJS API and intentionally vulnerable lab scenarios
- `apps/web` — product-style security assessment workspace
- `labs` — challenge briefs, objectives, and expected review artifacts
- `docs` — setup, methodology, and review checklists

## Important

This is a learning environment, not a production application or a substitute for professional security review. The vulnerabilities are intentional and must remain confined to the local lab environment.
