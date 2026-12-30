# Security code review checklist

## Entry point and trust boundary
- [ ] Is the route reachable in normal application operation?
- [ ] What authentication middleware or guard runs first?
- [ ] Which values are attacker-controlled (path, query, body, headers)?
- [ ] Is the principal derived from a verified session/token?

## Authorization
- [ ] Is the action permitted for this principal?
- [ ] Is ownership checked at the resource query or write boundary?
- [ ] Are tenant and workspace constraints derived from trusted identity?
- [ ] Are nested resources bound to their parent resource?
- [ ] Can mass assignment change owner, tenant, role, or relationship fields?

## Data flow and implementation
- [ ] Trace source -> validation -> transformation -> service -> sink.
- [ ] Check ORM/database constraints and parameterization.
- [ ] Check sibling handlers for the same missing guard.
- [ ] Check error handling and information exposure.

## Proof and remediation
- [ ] Can a second test identity reproduce the issue?
- [ ] Does the PoC exercise the public API rather than call an internal helper?
- [ ] Does the patch fix the root cause?
- [ ] Do negative and positive regression tests both pass?
- [ ] Does the patch preserve normal behavior?
