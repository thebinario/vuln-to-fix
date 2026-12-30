# Access Control / Level 04 — Broken object relationship

## Scenario
A project detail view loads a document using both a project ID and a document ID.

## Your assignment
Check whether the document is actually a child of the project named in the URL. Trace both identifiers through the query and verify that the relationship is enforced.

## Scope
- API route: `GET /api/labs/access-control/level-4/projects/:projectId/documents/:documentId`
- Controller: `apps/api/src/labs/access-control.controller.ts`

## Deliverables
Record the relationship invariant, demonstrate any mismatch safely with seeded data, and recommend a query-level fix.
