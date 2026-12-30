# Case 04 — Project document viewer

## Scenario
A project detail view loads a document using both a project ID and a document ID.

## Your assignment
Review how the project and document identifiers are used to load a project detail view. Determine whether the returned result is consistent with the selected project and the caller's expected permissions.

## Scope
- API route: `GET /api/labs/access-control/level-4/projects/:projectId/documents/:documentId`
- Controller: `apps/api/src/labs/access-control.controller.ts`

## Deliverables
Record the relationship invariant, demonstrate any mismatch safely with seeded data, and recommend a query-level fix.
