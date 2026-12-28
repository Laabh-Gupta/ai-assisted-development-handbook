[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# Databases & Data · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [Postgres and query planning](#postgres-and-query-planning) | [PostgreSQL table design](#postgresql-table-design) · [Postgres connection planning](#postgres-connection-planning) · [SQL query plan review](#sql-query-plan-review) · [PostgreSQL change review](#postgresql-change-review) · [Supabase row policies](#supabase-row-policies) · [Upstash Redis over HTTP](#upstash-redis-over-http) |
| [Changes and dependencies](#changes-and-dependencies) | [SQL dependency analysis](#sql-dependency-analysis) · [Database migration planning](#database-migration-planning) |
| [Pipelines and data quality](#pipelines-and-data-quality) | [Airflow task dependencies](#airflow-task-dependencies) · [dbt data transformations](#dbt-data-transformations) · [Data quality checks](#data-quality-checks) · [Spark partition tuning](#spark-partition-tuning) |
| [Redis data and operations](#redis-data-and-operations) | [Choosing a Redis data type](#choosing-a-redis-data-type) · [Redis connection reuse and pipelining](#redis-connection-reuse-and-pipelining) · [Redis Cluster key placement](#redis-cluster-key-placement) · [Redis Search field types](#redis-search-field-types) · [Monitoring Redis health](#monitoring-redis-health) |
| [Neon branches and live data](#neon-branches-and-live-data) | [Neon database branches](#neon-database-branches) · [Branched object storage](#branched-object-storage) · [Live SQL query updates](#live-sql-query-updates) |
| [Working with Prisma](#working-with-prisma) | [Setting up Prisma ORM](#setting-up-prisma-orm) · [Connecting to Prisma Postgres](#connecting-to-prisma-postgres) · [Prisma CLI workflow](#prisma-cli-workflow) · [Filtering with Prisma Client](#filtering-with-prisma-client) |
| [Firebase data modelling](#firebase-data-modelling) | [Modelling Cloud Firestore documents](#modelling-cloud-firestore-documents) · [Cloud Firestore access rules](#cloud-firestore-access-rules) · [Firebase SQL Connect operations](#firebase-sql-connect-operations) |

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

## Redis data and operations

### Choosing a Redis data type

**GitHub agent skill** · Store information in a shape that makes the next question easy to answer.

**Source skill** · `redis-core`

**How it works** · A set remembers each name once. A list remembers each arrival in order. A sorted set gives a name a score, which makes it useful for a ranking.

**Technical detail** · Choose the structure by the operations you need and the expected number of members. Consider a hash for fields on one object, and define how old entries leave the collection.

**Example** · A running club records Ari, Cam and a second visit from Ari. The attendance list, unique members and personal scores tell different stories.

**Verify** · Enter the same runner twice. Check what is replaced, what is counted once and what stays in arrival order.

[redis/agent-skills · SKILL.md](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-core/SKILL.md) · [MIT licence](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/LICENSE) · [Redis data types](https://redis.io/docs/latest/develop/data-types/) · [Commands and code](../starters/field-databases.md#choosing-a-redis-data-type) · [↑ Contents](#contents)

### Redis connection reuse and pipelining

**GitHub agent skill** · Send a batch of independent requests without waiting for each reply to come back.

**Source skill** · `redis-connections`

**How it works** · A client can reuse a connection and send several commands together. Fewer trips across the network help when the trip costs more time than the work on the server.

**Technical detail** · Bound the batch size so queued replies fit in memory. Handle each command result separately. Pipelining alone provides no transaction guarantee for a group of updates.

**Example** · A profile page loads 24 independent counters. Grouping them into batches of eight cuts the network waits to three on one connection.

**Verify** · Compare the same values with and without batching. Test one failed command and measure the tail latency and memory of a realistic batch.

[redis/agent-skills · SKILL.md](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-connections/SKILL.md) · [MIT licence](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/LICENSE) · [Pipelining](https://redis.io/docs/latest/develop/using-commands/pipelining/) · [Commands and code](../starters/field-databases.md#redis-connection-reuse-and-pipelining) · [↑ Contents](#contents)

### Redis Cluster key placement

**GitHub agent skill** · Plan which keys should stay together when data spans several Redis servers.

**Source skill** · `redis-clustering`

**How it works** · A Redis cluster assigns keys to slots. Some operations need every key in the same slot. A short shared label inside braces can group keys that belong to the same small unit of work.

**Technical detail** · Use a hash tag only when the operation needs colocated keys. Avoid concentrating all traffic on one tag. Check the actual slots on a test cluster before relying on the grouping.

**Example** · A basket stores its items and its coupon separately. A tag for the basket keeps its keys together while unrelated baskets can spread across the cluster.

**Verify** · Check the pair with CLUSTER KEYSLOT and repeat with several basket IDs. Different tags can share a slot by coincidence, so inspect real distribution as well.

[redis/agent-skills · SKILL.md](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-clustering/SKILL.md) · [MIT licence](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/LICENSE) · [Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) · [Commands and code](../starters/field-databases.md#redis-cluster-key-placement) · [↑ Contents](#contents)

### Redis Search field types

**GitHub agent skill** · Match a search field to the kind of question shoppers ask about it.

**Source skill** · `redis-search`

**How it works** · A description needs word search, a category needs an exact label and a price needs a numeric range. The index needs to know which behaviour belongs to each field.

**Technical detail** · Model searchable text, tags and numeric values explicitly in the index schema. Check tokenization and case handling against the language used by your customers.

**Example** · A catalogue contains a linen shirt, a cotton shirt and a linen bag. A customer wants a linen product in one category under a specific price.

**Verify** · Try one filter at a time, then combine them. Confirm the boundary price is included and a word in the description cannot satisfy an unrelated category filter.

[redis/agent-skills · SKILL.md](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-search/SKILL.md) · [MIT licence](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/LICENSE) · [Redis Search](https://redis.io/docs/latest/develop/ai/search-and-query/) · [Commands and code](../starters/field-databases.md#redis-search-field-types) · [↑ Contents](#contents)

### Monitoring Redis health

**GitHub agent skill** · Spot an overloaded cache by reading several measurements together.

**Source skill** · `redis-observability`

**How it works** · A high hit rate tells you that many reads found their data. Memory pressure and evictions tell you whether the cache is struggling to hold on to it. Look at both before changing its size.

**Technical detail** · Compare counter changes over the same interval. Track evicted keys separately from expired keys, and check command latency and client connections alongside memory use.

**Example** · A cache serves 1,000 lookups a minute. Its hit rate stays steady, but evictions rise sharply when new products arrive.

**Verify** · Try a cold start, a quiet period and a period of memory pressure. Check that the dashboard shows missing traffic and repeated evictions clearly.

[redis/agent-skills · SKILL.md](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-observability/SKILL.md) · [MIT licence](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/LICENSE) · [Commands and code](../starters/field-databases.md#monitoring-redis-health) · [↑ Contents](#contents)

## Neon branches and live data

### Neon database branches

**GitHub agent skill** · Try a schema change on a separate version of a database before touching the shared one.

**Source skill** · `neon-postgres`

**How it works** · A branch starts with a view of its parent at a chosen point. Writes on a test branch can change its own rows while your shared environment continues to work with its existing data.

**Technical detail** · Choose a sanitized starting dataset and keep branch connection settings explicit. Check the active branch before a migration or reset and keep a separate record of the migration to review.

**Example** · A preview branch starts from 30 sample orders. New tests add records, then a reset returns the preview to its selected starting state.

**Verify** · Read row counts on both branches after the same fixture runs. Confirm the preview can be refreshed without changing the parent or exposing production data.

[neondatabase/agent-skills · SKILL.md](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-postgres/SKILL.md) · [Apache-2.0 licence](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/LICENSE) · [Branching](https://neon.com/docs/introduction/branching) · [Commands and code](../starters/field-databases.md#neon-database-branches) · [↑ Contents](#contents)

### Branched object storage

**GitHub agent skill** · Keep a preview app’s uploaded files and the database rows that point to them together.

**Source skill** · `neon-object-storage`

**How it works** · A database row often stores a path to an image. When you work on a preview, both the row and the file should belong to the intended environment. A shared filename can hide a wiring mistake.

**Technical detail** · Check whether the chosen Neon environment supports branched object storage. Resolve object paths in the correct branch and enforce permissions before serving files.

**Example** · A test page replaces a blue product photo with a green one. The catalogue kept the same filename, so the underlying storage selection decides which picture appears.

**Verify** · Check both versions by their contents after a preview upload. Confirm the original file is unchanged and that an unknown file gives a helpful response.

[neondatabase/agent-skills · SKILL.md](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-object-storage/SKILL.md) · [Apache-2.0 licence](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/LICENSE) · [Commands and code](../starters/field-databases.md#branched-object-storage) · [↑ Contents](#contents)

### Live SQL query updates

**GitHub agent skill** · Keep the total on a dashboard in step with the rows that feed it.

**Source skill** · `neon-realtime`

**How it works** · A subscription can deliver new results when matching records change. A filtered view should react only when its answer changes, and a disconnected view needs a way to catch up.

**Technical detail** · Use a supported realtime query on an authorized dataset. Subscribe once per view, release listeners on exit and reload a current snapshot after a gap in delivery.

**Example** · A dashboard displays the four open tasks in a team. Completing a task changes the count. Editing a comment leaves the count alone.

**Verify** · Try simultaneous updates, a reconnect and a move to another team. Confirm the current total matches a fresh query and old subscriptions are closed.

[neondatabase/agent-skills · SKILL.md](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-realtime/SKILL.md) · [Apache-2.0 licence](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/LICENSE) · [Commands and code](../starters/field-databases.md#live-sql-query-updates) · [↑ Contents](#contents)

## Working with Prisma

### Setting up Prisma ORM

**GitHub agent skill** · Connect your app’s models to the right database and make a first read predictable.

**Source skill** · `prisma-orm-setup`

**How it works** · Prisma maps database records to objects that application code can use. Identify the existing provider and schema, generate the matching client and try a small read with test data.

**Technical detail** · Check the ORM version, provider, connection configuration and generated output path together. Introspect an existing schema carefully before proposing migrations or writes.

**Example** · An event app expects a Venue model. The database already contains venue rows, but the app was built with an older client that predates the model.

**Verify** · Load one sample venue using a read-only test account. Verify that the code can see the required fields and that no schema changes occurred.

[prisma/skills · SKILL.md](https://github.com/prisma/skills/blob/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/prisma-orm-setup/SKILL.md) · [MIT licence](https://github.com/prisma/skills/blob/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/LICENSE) · [Commands and code](../starters/field-databases.md#setting-up-prisma-orm) · [↑ Contents](#contents)

### Connecting to Prisma Postgres

**GitHub agent skill** · Distinguish a new database setup from connecting to an existing database.

**Source skill** · `prisma-postgres-setup`

**How it works** · Look for an existing development database and the configuration the app already uses. Confirm the intended environment before creating any new resources or changing a connection.

**Technical detail** · Match the connection method to the selected client and provider. Store private settings on the server and check the resolved target with a harmless read before migrating.

**Example** · A starter app needs a preview database. An existing project has a development database, but the current environment points to the live one. The preview should stay disconnected until that is corrected.

**Verify** · Try an unset connection, a mismatched target and a confirmed development target. Check that no resources or schema changes are created during diagnosis.

[prisma/skills · SKILL.md](https://github.com/prisma/skills/blob/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/prisma-postgres-setup/SKILL.md) · [MIT licence](https://github.com/prisma/skills/blob/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/LICENSE) · [Connection pooling](https://www.prisma.io/docs/postgres/database/connection-pooling) · [Commands and code](../starters/field-databases.md#connecting-to-prisma-postgres) · [↑ Contents](#contents)

### Prisma CLI workflow

**GitHub agent skill** · Pick the Prisma command that fits the work in front of you.

**Source skill** · `prisma-cli`

**How it works** · Checking a schema, regenerating a client and applying a reviewed database change are separate operations. Identifying the goal first avoids creating a migration when you only need updated types.

**Technical detail** · This upstream reference targets Prisma ORM 7. Use the project’s installed CLI and check its version. Review new migrations in development and keep release application in a controlled pipeline.

**Example** · A developer changes the generated client output path. The application needs a refreshed client, while the database schema is unchanged.

**Verify** · Check command help for the installed version. Compare the migration directory and schema before and after a client refresh to confirm that no migration was added.

[prisma/skills · SKILL.md](https://github.com/prisma/skills/blob/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/prisma-cli/SKILL.md) · [MIT licence](https://github.com/prisma/skills/blob/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/LICENSE) · [Migration workflows](https://www.prisma.io/docs/orm/prisma-migrate/workflows/development-and-production) · [Commands and code](../starters/field-databases.md#prisma-cli-workflow) · [↑ Contents](#contents)

### Filtering with Prisma Client

**GitHub agent skill** · Ask the database for the records and fields the screen needs.

**Source skill** · `prisma-client-api`

**How it works** · A query can select which rows qualify, which fields to return and how to sort them. Keeping these choices explicit makes it easier to see why a particular row is missing.

**Technical detail** · Use a where clause for eligibility, select for the response and a deterministic orderBy with a unique tie-breaker. Enforce the caller’s access scope in the server query.

**Example** · A reading app lists an author’s five newest published posts. The public list needs only their titles and dates.

**Verify** · Test two records with the same date, one unpublished record and a record owned by a different user. Check both the ordering and the returned fields.

[prisma/skills · SKILL.md](https://github.com/prisma/skills/blob/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/prisma-client-api/SKILL.md) · [MIT licence](https://github.com/prisma/skills/blob/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/LICENSE) · [Filtering and sorting](https://www.prisma.io/docs/orm/prisma-client/queries/filtering-and-sorting) · [Commands and code](../starters/field-databases.md#filtering-with-prisma-client) · [↑ Contents](#contents)

## Firebase data modelling

### Modelling Cloud Firestore documents

**GitHub agent skill** · Organise records around the screens that need to read them.

**Source skill** · `firebase-firestore`

**How it works** · A document stores fields about one thing. A collection groups similar documents, and a subcollection can hold a growing history without making the parent record grow with every edit.

**Technical detail** · Plan common reads and writes before choosing the document shape. Consider required indexes, access rules and how related records will be maintained or removed over time.

**Example** · A notebook shows the title and the last ten comments. Loading a notebook summary should remain quick when a popular note has thousands of replies.

**Verify** · Add a large set of sample comments and reopen the summary. Confirm the first request transfers only the data the summary needs and older comments are still reachable.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-firestore/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Commands and code](../starters/field-databases.md#modelling-cloud-firestore-documents) · [↑ Contents](#contents)

### Cloud Firestore access rules

**GitHub agent skill** · Make a private note visible only to the signed-in person who owns it.

**Source skill** · `firestore-rules-creation`

**How it works** · Rules check the caller and the data involved in a request. Reading an existing note and writing a changed version need different checks. Ownership should stay protected during an edit.

**Technical detail** · Test creation, reading and updating separately in the Firestore emulator. Inspect both stored and proposed owner fields and enforce permitted field changes. Trusted server clients require separate authorization.

**Example** · A shared note app stores private drafts. A reader can edit a draft they own, but they cannot use that edit to transfer it to a different account.

**Verify** · Test a signed-out request, another user and an attempted owner change. Verify that valid edits still work and denied requests leave the original record untouched.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firestore-rules-creation/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Firebase rules](https://firebase.google.com/docs/firestore/security/rules-conditions) · [Commands and code](../starters/field-databases.md#cloud-firestore-access-rules) · [↑ Contents](#contents)

### Firebase SQL Connect operations

**GitHub agent skill** · Give a client a named database operation that returns the fields it needs.

**Source skill** · `firebase-data-connect`

**How it works** · Start with a screen and the data behind it. Define a query for reading and a separate operation for writing, then let the app use a generated client to call each one.

**Technical detail** · Define relationships and authorization in the connector. Check the generated SDK against the deployed schema and use a test environment for mutation and permission tests.

**Example** · A course catalogue shows course names and the number of seats. A signed-in learner can request a seat through a separate enrollment operation.

**Verify** · Try a public catalogue read, a signed-out enrollment attempt and a full class. Confirm each operation returns only its intended fields and no duplicate enrollment occurs.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-data-connect-basics/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Commands and code](../starters/field-databases.md#firebase-sql-connect-operations) · [↑ Contents](#contents)
