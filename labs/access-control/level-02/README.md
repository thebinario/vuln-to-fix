# Access Control / Level 02 — Caller-controlled identity

## Scenario
A document listing endpoint supports an owner filter for the workspace's administrative search experience.

## Your assignment
Determine whether the owner filter is a search preference or an authorization boundary. Trace the identity from the verified token and compare it with request-controlled values.

## Scope
- API route: `GET /api/labs/access-control/level-2/documents/:id?ownerId=`
- Controller: `apps/api/src/labs/access-control.controller.ts`

## Deliverables
Document the trust boundary, prove or reject cross-owner access, and propose a fix that derives authorization identity from the authenticated principal.
