# Case 05 — Customer workspace documents

## Scenario
The platform serves multiple customer tenants. A route includes a tenant identifier and a document identifier.

## Your assignment
Review the document access flow in a multi-customer workspace. Determine how the application establishes the active customer context and applies it to the requested record.

## Scope
- API route: `GET /api/labs/access-control/level-5/tenants/:tenantId/documents/:id`
- Controller: `apps/api/src/labs/access-control.controller.ts`
- Seed data: `apps/api/database/init.sql`

## Deliverables
Explain the cross-tenant boundary, prove or reject access using the seeded identities, and propose a fix that derives tenant scope from trusted server-side identity.
