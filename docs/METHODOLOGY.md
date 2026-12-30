# Security review methodology

Treat every level as a small real-world code review. Do not begin by guessing the vulnerability class.

## Review sequence
1. **Cold read:** read the scenario brief and identify allowed scope. Do not open remediation notes yet.
2. **Map entry points:** locate the route, HTTP method, DTO, guards, middleware, and authentication context.
3. **Trace identity:** establish where the principal comes from and whether the caller can influence it.
4. **Trace the resource:** follow route parameters and request fields into service and database operations.
5. **Check every guard:** inspect route-level, controller-level, global, ORM, and database constraints.
6. **Prove reachability:** write the smallest PoC using two identities and resources with different owners or tenants.
7. **Review impact:** explain what an authenticated attacker can read or modify and under which assumptions.
8. **Fix root cause:** enforce authorization at the resource access boundary; do not hide the bug with UI checks or hard-coded IDs.
9. **Regression test:** prove the attack fails and legitimate same-owner behavior still works.
10. **Retest:** run the relevant tests and inspect the final diff.

## Evidence format
For each finding record: title, severity, CWE, file and line, attacker identity, entry point, data/control path, missing guard, PoC request, observed result, expected result, and minimal remediation.

## Rules
- Never use real data, credentials, or external targets.
- Do not expose the lab ports to a public interface.
- A 404 is not automatically proof of authorization; distinguish missing resources from denied access.
- Parameterized SQL prevents injection but does not establish object authorization.
- A patch is incomplete if it blocks the PoC but also breaks valid access.
