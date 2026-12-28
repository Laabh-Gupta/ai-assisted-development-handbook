[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# Databases & Data · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [Postgres and query planning](#postgres-and-query-planning) | [PostgreSQL table design](#postgresql-table-design) · [Postgres connection planning](#postgres-connection-planning) · [SQL query plan review](#sql-query-plan-review) · [PostgreSQL change review](#postgresql-change-review) · [Supabase row policies](#supabase-row-policies) · [Upstash Redis over HTTP](#upstash-redis-over-http) |
| [Changes and dependencies](#changes-and-dependencies) | [SQL dependency analysis](#sql-dependency-analysis) · [Database migration planning](#database-migration-planning) |
| [Pipelines and data quality](#pipelines-and-data-quality) | [Airflow task dependencies](#airflow-task-dependencies) · [dbt data transformations](#dbt-data-transformations) · [Data quality checks](#data-quality-checks) · [Spark partition tuning](#spark-partition-tuning) |

## Postgres and query planning

### PostgreSQL table design

**GitHub agent skill** · Put the rules for a valid record where every writer has to follow them.

**Source skill** · `postgresql-table-design`

**How it works** · Start with one example row and ask which values must exist, which combinations must be unique and which records it depends on. Those answers shape the columns and constraints.

**Technical detail** · Use a primary key for identity and explicit foreign keys for references. Pair required fields with NOT NULL because a check constraint alone can allow a null value.

**Example** · An enrolment connects a student and a course. A student can join a second course but cannot join the same course twice.

**Verify** · Insert a valid enrolment, repeat it and try an unknown student. The last two operations should leave the table unchanged.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/database-design/skills/postgresql-table-design/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-databases.md#postgresql-table-design) · [↑ Contents](#contents)

### Postgres connection planning

**GitHub agent skill** · Fit a growing app within its database connection budget.

**Source skill** · `supabase-postgres-best-practices`

**How it works** · Each copy of an app may open several connections at once. Multiply the number of copies by the pool size and leave room for maintenance, background jobs and other clients before scaling out.

**Technical detail** · Measure active sessions and wait times. Distinguish a client-side pool from a service-side pooler and check transaction mode against the client features in use.

**Example** · A small database allows 100 connections. The team reserves 15 for maintenance and compares different app replica counts.

**Verify** · Load-test the proposed settings against a test database. Confirm that the peak stays within budget and that waiting clients have a bounded timeout.

[supabase/agent-skills · SKILL.md](https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/skills/supabase-postgres-best-practices/SKILL.md) · [MIT licence](https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/LICENSE) · [Commands and code](../starters/field-databases.md#postgres-connection-planning) · [↑ Contents](#contents)

### SQL query plan review

**GitHub agent skill** · Find out where a slow query spends its time before adding another index.

**Source skill** · `sql-optimization-patterns`

**How it works** · Look at how many rows the database visits and how many it returns. A big difference can point to a filter or join worth investigating. A full scan can still be reasonable for a small table.

**Technical detail** · Read the execution plan and compare estimates with measurements in a safe test environment. EXPLAIN ANALYZE executes the statement, so keep mutating statements out of the exercise.

**Example** · A catalogue search returns 25 items from a large table. Compare a full scan with a selective lookup on representative data.

**Verify** · Check that the result rows and their order stay the same. Measure duration and buffers on more than one filter value.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/sql-optimization-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-databases.md#sql-query-plan-review) · [↑ Contents](#contents)

### PostgreSQL change review

**GitHub agent skill** · Spot unexpected behaviour in a proposed SQL change before it reaches shared data.

**Source skill** · `postgresql-code-review`

**How it works** · Read the query as a promise about which records should change. Look for missing filters, surprising null values and joins that multiply a row before trusting the result.

**Technical detail** · Check the statement against small fixtures and the expected transaction boundary. Inspect locking and index implications on representative data separately.

**Example** · A cleanup should archive only inactive records from the selected project. A reviewer compares affected IDs before allowing a change.

**Verify** · Use a second project and one active record as controls. The preview should include neither and the source data should remain untouched.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/postgresql-code-review/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-databases.md#postgresql-change-review) · [↑ Contents](#contents)

### Supabase row policies

**GitHub agent skill** · Let each signed-in person read only the rows they are allowed to see.

**Source skill** · `supabase-rls-policies`

**How it works** · A page filter can hide records on screen, but the database also needs a rule. Start with two fictional accounts and confirm that each one sees only its own rows even when both request the same table.

**Technical detail** · Enable row-level security and test explicit policies using the real application role. Review USING for existing rows and WITH CHECK for new values. Privileged roles can bypass normal policy checks.

**Example** · Two writers keep private drafts. A visitor has no access and each writer can read or edit only their own draft.

**Verify** · Use two non-privileged test sessions. Check reads and writes separately and try changing the owner on an edit. The invalid change should be rejected.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/supabase-rls-policies/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-databases.md#supabase-row-policies) · [↑ Contents](#contents)

### Upstash Redis over HTTP

**GitHub agent skill** · Reuse a small answer across short-lived server functions without keeping a socket open.

**Source skill** · `upstash-redis`

**How it works** · An edge function can ask a stored key for the last result. If the value has expired, fetch a fresh one and save it for a limited time. Decide how to behave when the store is unavailable.

**Technical detail** · Use the server-side REST client with scoped credentials outside the browser. Scope keys to the right account and keep the source of truth available on a cache miss.

**Example** · A public event listing is refreshed every 60 seconds. A short Redis outage should still allow the app to request the current list.

**Verify** · Try a fresh key, an expired key and a failed read. Verify the right source is used and check that private credentials never reach the client.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/upstash-redis/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-databases.md#upstash-redis-over-http) · [↑ Contents](#contents)

## Changes and dependencies

### SQL dependency analysis

**GitHub agent skill** · Find which reports and jobs depend on a column before changing it.

**Source skill** · `sql-object-impact-analysis`

**How it works** · A field can feed a view, a scheduled export and an internal dashboard. Follow the chain from the table to the last consumer so a harmless-looking rename does not surprise another team.

**Technical detail** · Inspect database metadata and search application queries, generated SQL and external exports. Dependency catalogues may omit dynamically built statements.

**Example** · An orders table feeds a regional sales view, which in turn supplies a weekly report and a spreadsheet export.

**Verify** · Compare the dependency list with actual test queries. Rehearse the rename in a sandbox and rerun the downstream report.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/sql-object-impact-analysis/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-databases.md#sql-dependency-analysis) · [↑ Contents](#contents)

### Database migration planning

**GitHub agent skill** · Move to a new schema while people are still using the old version of the app.

**Source skill** · `database-migration`

**How it works** · Add a compatible field first. Fill it for existing records and keep the old and new readers working while you switch over. Retire the old field only after every consumer has moved.

**Technical detail** · Use an expand, migrate and contract sequence. Make backfills resumable and verify both row counts and data parity before a destructive cleanup.

**Example** · A shop replaces a single display name with a formatted label. Older clients still need the original field during the change.

**Verify** · Pause and resume the backfill on sample data. Verify old and new readers during the transition and rehearse a rollback before removing anything.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/framework-migration/skills/database-migration/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-databases.md#database-migration-planning) · [↑ Contents](#contents)

## Pipelines and data quality

### Airflow task dependencies

**GitHub agent skill** · Arrange scheduled data steps so a report starts only after its inputs are ready.

**Source skill** · `airflow-dag-patterns`

**How it works** · Draw each task once and add an arrow from every input to the task that needs it. Independent imports can run together, while the final report waits for both results.

**Technical detail** · An Airflow DAG defines tasks and their dependencies without cycles. Use the intended data interval and make retries safe for a previously processed partition.

**Example** · A morning report joins yesterday’s sales with the currency rates for that date. An incomplete feed should hold the report.

**Verify** · Fail one import, retry it and verify the report uses one consistent date and creates a single output for that date.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/airflow-dag-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-databases.md#airflow-task-dependencies) · [↑ Contents](#contents)

### dbt data transformations

**GitHub agent skill** · Turn raw warehouse tables into repeatable, tested reporting models.

**Source skill** · `dbt-transformation-patterns`

**How it works** · Clean each source in a staging step, combine it with other sources and build a reporting table with a clearly defined row meaning. Naming the steps lets others trace a number back to its source.

**Technical detail** · Use ref to declare model dependencies and source to identify raw inputs. Test uniqueness and relationships at the intended grain before aggregating.

**Example** · A shop joins orders and line items. Counting joined rows as orders overstates sales activity when an order has several items.

**Verify** · Load two orders with different line counts. Compare the number of orders in the report with the number of distinct order IDs.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/dbt-transformation-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-databases.md#dbt-data-transformations) · [↑ Contents](#contents)

### Data quality checks

**GitHub agent skill** · Keep broken input rows from quietly changing a report.

**Source skill** · `data-quality-frameworks`

**How it works** · Decide what makes a record usable. Check required fields, repeated identifiers and value ranges before publishing totals. Keep a reason for every record that needs review.

**Technical detail** · Validate a fixed batch against explicit expectations. Decide whether a failed check blocks the whole batch or sends specific records to a review queue.

**Example** · A daily delivery file contains blank tracking numbers and repeated shipment IDs. The sample counts non-overlapping problem groups.

**Verify** · Add a valid record, a duplicate and a blank identifier. The report should explain the two rejected rows without changing the original file.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/data-quality-frameworks/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-databases.md#data-quality-checks) · [↑ Contents](#contents)

### Spark partition tuning

**GitHub agent skill** · Find the oversized slice of a distributed data job that keeps everyone waiting.

**Source skill** · `spark-optimization`

**How it works** · A large batch runs in pieces. When one customer owns most of the records, a single worker may finish long after the others. Compare the largest slice with a typical one before changing the job.

**Technical detail** · Use stage metrics to check shuffle volume, task time and skew. Repartitioning also costs work, so retest end-to-end duration and output equality.

**Example** · A sales job has eight partitions. One very active account sends most rows to a single partition while the rest share the remaining data.

**Verify** · Run the same input twice. Verify totals are unchanged and compare the slowest task, total shuffle and elapsed time.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/spark-optimization/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-databases.md#spark-partition-tuning) · [↑ Contents](#contents)
