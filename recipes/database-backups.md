[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Test a Database Restore

**Measure recoverability using an isolated restore and a real application check.**

A service stores orders in a database and receipts in object storage. A green backup job says a copy was created. The team needs evidence it can rebuild a usable service, including receipts and the keys needed to read them.

## Set recovery objectives

| Question | Example target |
| --- | --- |
| How recent must the data be? | A recovery point objective (RPO) of 15 minutes allows up to 15 minutes of lost writes. |
| How soon must the service be usable? | A recovery time objective (RTO) of two hours covers the complete recovery, including verification. |
| What must be available? | Database state, attachments, compatible application build, configuration and authorised access to required keys. |

These figures are illustrative. Choose values with the service owner. A daily backup by itself cannot meet the sample recovery point objective. Evaluate your database’s supported point-in-time recovery and retention guarantees.

## Automate the backup

Schedule the required copies and recovery logs, monitor their age and alert on failures. Restrict access to backup storage and separate recovery permissions from routine application access. Document which service, region and version each backup covers.

## Rehearse in isolation

1. Use an approved test environment and the least sensitive dataset that exercises the recovery path. Confirm the destination is isolated from production and outgoing email, payments and webhooks are disabled.
2. Record the simulated incident time. Restore into a new destination, preserving the original backup and the live service.
3. Record the timestamp of the latest expected write that survived. Check totals, foreign keys, a sample of recent orders, attachments and the permissions of a low-privilege test account.
4. Start the matching application build. Read an order, retrieve its receipt and create a disposable test order if permitted.
5. Record the time the application became usable. Retain a redacted report, assign gaps and follow the approved disposal policy for temporary restore data.

## Read the result

If an incident occurs at 14:00 and the last recovered write was at 13:52, the observed loss window is eight minutes. If the service is usable at 15:35, recovery took 95 minutes. Both meet the sample time objectives. A missing receipt still fails the completeness check.

## If the drill fails

Keep production untouched. Record whether the gap was a missing backup, inaccessible key, incompatible build or incomplete data. Correct that gap and repeat the drill before treating recovery as verified.

> **Prompt** · Using the documented objectives, draft a read-only review of backup coverage. List the systems and permissions a restore depends on. Identify missing evidence and prepare an isolated drill plan. Do not execute a restore.

See [PostgreSQL backup and restore](https://www.postgresql.org/docs/current/backup.html) and [AWS recovery testing](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html).

## Related checks

- [OPS-01 · Automate backups and prove recovery](../checklists/production-readiness.md#ops-01-automate-backups-and-prove-recovery)
- [OPS-05 · Test critical integrations](../checklists/production-readiness.md#ops-05-test-critical-integrations)
- [OPS-06 · Prepare rollback and automate it where safe](../checklists/production-readiness.md#ops-06-prepare-rollback-and-automate-it-where-safe)

[Handbook](../README.md) · [All recipes](../README.md#implementation-recipes)
