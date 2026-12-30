# Access Control / Level 05 — Tenant isolation

## Scenario
The platform serves multiple customer tenants. A route includes a tenant identifier and a document identifier.

## Your assignment
Determine whether tenant scope is derived from the authenticated principal or trusted from the request. Inspect the token claims, route, query, and any tenant membership controls.

## Scope
- API route: `GET /api/labs/access-control/level-5/tenants/:tenantId/documents/:id`
- Controller: `apps/api/src/labs/access-control.controller.ts`
- Seed data: `apps/api/database/init.sql`

## Deliverables
Explain the cross-tenant boundary, prove or reject access using the seeded identities, and propose a fix that derives tenant scope from trusted server-side identity.
