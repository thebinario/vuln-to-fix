# Access Control / Level 03 — Missing ownership on update

## Scenario
Employees can edit the title and body of documents through an authenticated API.

## Your assignment
Review the update path. Confirm whether authorization is enforced before the write and whether the database mutation is scoped to the caller's permitted resources.

## Scope
- API route: `PATCH /api/labs/access-control/level-3/documents/:id`
- Controller: `apps/api/src/labs/access-control.controller.ts`

## Deliverables
Create a PoC with two users, identify the missing control, and propose a root-cause fix plus positive and negative regression tests.
