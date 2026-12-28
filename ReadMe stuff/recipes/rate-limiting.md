[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Rate-Limit an Expensive Endpoint

**Protect a shared resource while giving legitimate users a clear retry path.**

A shared reporting service generates large exports. One workspace should not be able to monopolise every worker. Use a trusted workspace identifier for fairness, and limit overall queue capacity separately.

## Define a policy

Assume a **sample** budget of five starts per workspace per minute. This example permits bursts near a fixed window boundary. If that would overwhelm the workers, compare a token bucket or sliding window. Choose a real budget from capacity measurements.

| Decision | Example policy |
| --- | --- |
| Subject | An authenticated workspace that has permission to export |
| Action | Start a new export. Polling existing jobs has a separate budget. |
| Shared counter | Use one authoritative limiter across all API replicas. |
| Recovery | Return HTTP 429 when this budget runs out. Supply Retry-After when a useful delay is known. |
| Limiter unavailable | Temporarily pause expensive submissions with a service-unavailable response. Keep read-only status checks available when possible. |

## Apply the limit

1. Put inexpensive traffic controls at the edge. Authenticate and authorise the application operation before allocating its workspace budget.
2. Scope the key to the workspace and operation. For this fixed-window example, include the current window. Keep raw personal data out of counter keys.
3. Make checking, consuming and expiring the budget atomic in the shared store. A separate read followed by a write can admit too many simultaneous requests. See the [Redis rate limiter patterns](https://redis.io/docs/latest/develop/use-cases/rate-limiter/).
4. Ensure a retry of an accepted operation can find the existing job. Coordinate idempotency and admission so duplicate requests cannot create duplicate work.
5. Show the retry delay, keep the user’s selections and avoid unbounded automatic retries.

## Test the boundary

With new keys in one sample window, send six simultaneous authorised requests for one workspace. Expect at most five admissions and exactly five if every other dependency succeeds. Verify the next workspace retains its budget. Repeat across two instances and around a window boundary. Check behaviour with the limiter unavailable.

## Adjust or roll back

Observe counts for admitted and delayed requests by action. Tune a versioned policy against saturation and legitimate user impact. If a policy is too strict, restore the previous safe limits while keeping the independent capacity guard.

> **Prompt** · Estimate the cost of one operation, describe the existing controls, and design tests for concurrent callers, two workspaces and a store outage. Identify which values depend on real traffic.

See [HTTP 429 in RFC 6585](https://www.rfc-editor.org/rfc/rfc6585.html#section-4) and [OWASP REST security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html).

## Related checks

- [SEC-05 · Rate-limit exposed or expensive operations](../checklists/production-readiness.md#sec-05-rate-limit-exposed-or-expensive-operations)
- [SEC-03 · Enforce access rules on every request](../checklists/production-readiness.md#sec-03-enforce-access-rules-on-every-request)
- [OPS-04 · Set deadlines for remote calls](../checklists/production-readiness.md#ops-04-set-deadlines-for-remote-calls)

[Handbook](../README.md) · [All recipes](../README.md#implementation-recipes)
