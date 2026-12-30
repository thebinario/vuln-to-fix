# Case 01 — Personal document details

## Scenario
A team workspace stores private documents. An authenticated employee can open a document by its numeric ID.

## Your assignment
Review the implementation from a cold start. Determine whether the observed behavior matches the access rules expected in a multi-user workspace. Do not assume that authentication alone grants access to every record.

## Scope
- API route: `GET /api/labs/access-control/level-1/documents/:id`
- Controller: `apps/api/src/labs/access-control.controller.ts`
- Persistence: `apps/api/database/init.sql`

## Test identities
- Alice: `alice@northwind.test`
- Bob: `bob@northwind.test`
- Password: `password`

## Deliverables
1. A concise finding with file and line evidence.
2. A PoC using Alice's token and Bob's document.
3. A root-cause remediation proposal.
4. A regression test proving Alice cannot read Bob's document while Bob can still read it.

Do not read remediation guidance until you have written your own finding.
