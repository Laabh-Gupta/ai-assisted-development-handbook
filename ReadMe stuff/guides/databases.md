[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Databases and Caching

**Where does the authoritative data live, and which reads are worth caching?**

Begin with the records that must stay correct when two writers act at the same time. Measure the expensive read path before introducing another store. See the [Redis walkthrough](../recipes/redis-cache-aside.md) for that decision.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Query language](#query-language) | [SQL](#sql) |
| [Databases and platforms](#databases-and-platforms) | [PostgreSQL](#postgresql) · [Supabase](#supabase) · [MySQL](#mysql) · [MongoDB](#mongodb) |

> **Try this with a coding assistant**
>
> Review a slow list endpoint. Show the query count and the relevant plan if available. Compare a projection, an index and a shared cache. State what evidence and freshness guarantees you still need.

## Query language

### SQL

**Database language** · SQL describes data selection and changes in relational databases. Define the grain of a result before joining tables so a one-to-many join does not silently multiply counts.

**Example** · For a daily sales report, total line items per order before joining them to payment records. Bind date-range values through the database driver.

**Verify** · Include an order with three lines, two payments and a refund. Compare totals with a hand-calculated example and check the date boundary.

[Reference](https://www.postgresql.org/docs/current/tutorial-sql.html) · [↑ Contents](#contents)

## Databases and platforms

### PostgreSQL

**Relational database** · PostgreSQL supports transactions, constraints and indexes. Put shared invariants in the database when multiple clients might write the same records concurrently.

**Example** · Reserve one numbered seat per performance using a unique constraint on performance and seat. Return a clear conflict if another buyer reserves it first.

**Verify** · Submit two concurrent reservations for the same seat. Only one should succeed, while that seat at another performance remains available.

[Reference](https://www.postgresql.org/docs/current/ddl-constraints.html) · [↑ Contents](#contents)

### Supabase

**Backend platform** · Supabase provides PostgreSQL alongside services such as authentication and storage. Row-level security policies can restrict the rows available through client-facing database access.

**Example** · A shared expenses app lets people read purchases for households they belong to. Derive access from membership and apply policies to reads and writes.

**Verify** · Exercise the policies with two ordinary test accounts and an anonymous client. Privileged service credentials can hide mistakes in these tests.

[Reference](https://supabase.com/docs/guides/database/postgres/row-level-security) · [↑ Contents](#contents)

### MySQL

**Relational database** · MySQL is a relational database commonly used for transactional web applications. Use indexes that match frequent filters and sort orders, then check them against realistic data.

**Example** · A shop lists one customer’s orders newest first. Evaluate an index that starts with customer ID and then the ordering columns.

**Verify** · Use the query plan on both a new account and a large account. Measure read gains alongside any extra write cost.

[Reference](https://dev.mysql.com/doc/) · [↑ Contents](#contents)

### MongoDB

**Document database** · MongoDB stores documents whose structure can follow the application’s access patterns. Embed small related values read together and consider references for unbounded collections or independently changing data.

**Example** · Store an order with a snapshot of its delivery address. Keep the growing delivery event history in a separate collection keyed by order ID.

**Verify** · Change the customer’s current address and confirm the historical order stays unchanged. Load an order with a long event history in bounded pages.

[Reference](https://www.mongodb.com/docs/manual/data-modeling/) · [↑ Contents](#contents)

## Before release

- [PERF-01 · Cache repeated reads with Redis when justified](../checklists/production-readiness.md#perf-01-cache-repeated-reads-with-redis-when-justified)
- [PERF-06 · Remove N+1 database queries](../checklists/production-readiness.md#perf-06-remove-n1-database-queries)
- [SEC-04 · Prevent SQL injection with parameter binding](../checklists/production-readiness.md#sec-04-prevent-sql-injection-with-parameter-binding)
- [OPS-01 · Automate backups and prove recovery](../checklists/production-readiness.md#ops-01-automate-backups-and-prove-recovery)

[Handbook](../README.md) · [Backend and APIs](backend.md) · [Cloud Infrastructure and Deployment](cloud-and-deployment.md)
