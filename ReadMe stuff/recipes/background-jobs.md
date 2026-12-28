[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Run Background Jobs Safely

**Make a retry safe even if a worker stops after committing its result.**

A warehouse imports inventory adjustments. Its queue may deliver the same event more than once. Each intended adjustment should affect stock once, including when the worker finishes its database write and stops before acknowledging the message.

## Record intent before returning

1. Authorise the request and scope its operation ID to the workspace. The same ID with different input should raise a conflict.
2. Store the pending job durably. If publishing a queue message is separate from the database transaction, consider a [transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html). A relay publishes committed events and can safely retry them.
3. Return a job identifier with a status resource after acceptance. Check permissions again when someone reads the status or result.

## Process a message

Use a unique constraint on the workspace and event ID. Within one transaction, try to record the event and apply its inventory change. If a matching record already exists, return the existing outcome. Reject reuse of the ID for a different item or quantity. Roll back the event marker if updating inventory fails.

Acknowledge the message **after** commit. Retry temporary failures with a delay and a finite limit. Quarantine repeated or invalid failures for investigation. Keep the deduplication record long enough for the replay window.

| Worker interruption | Expected result |
| --- | --- |
| Before commit | Both the marker and the adjustment roll back. The next attempt may apply them. |
| After commit, before acknowledgement | A second delivery finds the same event. Stock remains unchanged. |
| Same ID, different quantity | Report a conflict. Do not apply a second adjustment. |
| Another workspace uses the same ID | Treat it as a separate operation after checking its permissions. |

## Try it locally

The [SQLite example](../examples/idempotent_job.py) limits the side effect to one database. Run the [test cases](../examples/test_examples.py) with a standard Python 3.10+ installation and default SQLite transaction handling.

```sh
python -m unittest discover -s "ReadMe stuff/examples" -v
```

A database transaction cannot undo an email, webhook or other external call. For external effects, use a provider-supported operation key or reconcile against an external receipt. If the provider cannot establish whether a call succeeded, route the ambiguous case to review before replaying it.

## Recover from a bad release

Pause affected consumers while retaining queued work. Compare completed jobs with recorded outcomes, deploy the compatible worker and resume a small batch. Monitor the age of the oldest job, failures and duplicates before increasing concurrency.

> **Prompt** · Draw the acceptance, commit and acknowledgement boundaries for this job. For each interruption, describe what is durable, what repeats and what evidence proves a single intended effect.

See [at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html) and [SQLite UPSERT](https://www.sqlite.org/lang_upsert.html).

## Related checks

- [SCALE-02 · Move slow work to a background queue](../checklists/production-readiness.md#scale-02-move-slow-work-to-a-background-queue)
- [SCALE-06 · Make retried writes idempotent](../checklists/production-readiness.md#scale-06-make-retried-writes-idempotent)
- [OPS-02 · Capture structured logs with safe fields](../checklists/production-readiness.md#ops-02-capture-structured-logs-with-safe-fields)
- [OPS-05 · Test critical integrations](../checklists/production-readiness.md#ops-05-test-critical-integrations)

[Handbook](../README.md) · [All recipes](../README.md#implementation-recipes)
