# Lab roadmap

## Available in the first foundation
- Product-style Next.js workspace with a fixed navigation sidebar.
- NestJS API with JWT-based demo login and PostgreSQL seed data.
- Five progressive BOLA/IDOR review scenarios covering read, caller-controlled identity, update, nested-resource binding, and tenant isolation.
- Cold-read briefs and a manual review checklist.

## Next implementation milestones
1. Add isolated PoC scripts and API integration tests for each access-control level.
2. Add secure reference patches on separate branches so vulnerable exercises remain reproducible.
3. Add SQL injection, SSRF, and path traversal modules with safe local-only fixtures.
4. Add findings workspace: evidence, severity, CWE, attack path, remediation, and retest status.
5. Add Playwright workflows for normal-behavior and security-regression checks.

## Quality gates
- Every scenario must have a reachable attacker-controlled entry point.
- Every finding must include source-to-sink or identity-to-resource evidence.
- Each remediation must include both a negative security test and a positive behavior test.
- No lab service may bind to a public network interface by default.
