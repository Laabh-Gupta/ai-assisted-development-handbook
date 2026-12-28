[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Testing and Quality

**What evidence would show that the change works and keeps existing behaviour intact?**

Choose the smallest test that can catch a particular failure. A fast calculation test, a database check and a real browser journey protect different parts of the same feature.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Testing methods](#testing-methods) | [Unit testing](#unit-testing) · [Integration testing](#integration-testing) |
| [Browser automation](#browser-automation) | [Playwright](#playwright) |

![Three levels of evidence for booking a seat, from a rule through a database constraint to a visible confirmation.](../assets/tests.svg)

> **Try this with a coding assistant**
>
> For a reservation form, assign each risk to a unit, integration or browser test. Include a concurrent booking, a lost response and a retry. Give the preconditions and observable result for each.

## Testing methods

### Unit testing

**Testing method** · Check one small rule with inputs whose answers you already know.

**How it works** · If shipping is free from 50 dollars, try one cent below the limit, exactly 50 dollars and one cent above. Changing “at least” to “more than” would break only the middle case. The failing example tells you precisely which part of the rule changed.

**Technical detail** · A unit test checks one small behaviour in isolation. Use it for deterministic rules with boundaries that are easy to miss in a manual review.

**Example** · A shipping calculator waives delivery charges at 5,000 cents. Test 4,999, 5,000 and 5,001 cents using integer amounts.

**Verify** · Temporarily change the comparison from inclusive to exclusive in a local experiment. The exact-threshold test should fail for the expected reason.

[↑ Contents](#contents)

### Integration testing

**Testing method** · Check that the parts of an app still do the right thing when they work together.

**How it works** · A booking screen might look correct even if a second click creates another reservation. Send the same request twice to a test service connected to a separate database. Look at both the replies and the saved rows. There should still be only one booking.

**Technical detail** · An integration test exercises the agreement between real components such as an API handler and a database. It can reveal constraints, transactions and serialisation issues hidden by mocks.

**Example** · Send a booking request to a test API backed by an isolated database. Repeat the request with the same operation key.

**Verify** · Assert the same booking ID is returned and exactly one reservation exists. Repeat from a clean database to catch hidden test dependencies.

[↑ Contents](#contents)

## Browser automation

### Playwright

**Browser automation toolkit** · Have a real browser repeat a visitor’s steps and check what they can see along the way.

**How it works** · Choose a filter, open a result and go back. The test can check whether the same filter and page are still selected. Find controls by the names people see and wait for the expected result so the test also works when the page takes a little longer.

**Technical detail** · Playwright drives a browser through user-visible interactions and supports assertions that wait for expected interface states. Prefer accessible names and roles over CSS tied to layout.

**Example** · Sign in with a disposable account, apply a filter, open a record and return. Confirm the filter and selected page survive navigation.

**Verify** · Run the scenario at desktop and phone widths. Delay the network response to see whether the assertions follow the visible result as response times change.

[Reference](https://playwright.dev/docs/best-practices) · [↑ Contents](#contents)

## Before release

- [SCALE-06 · Make retried writes idempotent](../checklists/production-readiness.md#scale-06-make-retried-writes-idempotent)
- [OPS-05 · Test critical integrations](../checklists/production-readiness.md#ops-05-test-critical-integrations)
- [OPS-06 · Prepare rollback and automate it where safe](../checklists/production-readiness.md#ops-06-prepare-rollback-and-automate-it-where-safe)

[Handbook](../README.md) · [AI Coding and Team Workflows](workflows.md) · [Backend and APIs](backend.md)
