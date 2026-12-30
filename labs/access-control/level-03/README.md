# Case 03 — Document editor

## Scenario
Employees can edit the title and body of documents through an authenticated API.

## Your assignment
Review the document update flow, including the request contract, route-level controls, service behavior, and persistence operation. Determine whether it matches the expected workspace policy.

## Scope
- API route: `PATCH /api/labs/access-control/level-3/documents/:id`
- Controller: `apps/api/src/labs/access-control.controller.ts`

## Deliverables
Create a PoC with two users, identify the missing control, and propose a root-cause fix plus positive and negative regression tests.
