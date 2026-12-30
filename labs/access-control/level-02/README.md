# Case 02 — Document search filters

## Scenario
A document listing endpoint supports an owner filter for the workspace's administrative search experience.

## Your assignment
Review how the filter interacts with the authenticated identity and any role-based access rules. Determine which values are trusted and where the access policy is enforced.

## Scope
- API route: `GET /api/labs/access-control/level-2/documents/:id?ownerId=`
- Controller: `apps/api/src/labs/access-control.controller.ts`

## Deliverables
Document the trust boundary, prove or reject cross-owner access, and propose a fix that derives authorization identity from the authenticated principal.
