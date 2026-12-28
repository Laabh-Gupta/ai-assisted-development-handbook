[Handbook](../README.md) · [All starters](README.md)

# Databases & Data

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## SQL

<!-- entry: sql -->

**Setup** · Use the SQLite CLI with an in-memory database. The fixture includes one order, three lines, two payments and a refund. Amounts are integer cents.

```sh
sqlite3 :memory: ".read report.sql"
```

**File** · `report.sql`

```sql
WITH
lines(order_id, cents) AS (VALUES (7, 150), (7, 250), (7, 100)),
payments(order_id, cents) AS (VALUES (7, 300), (7, 200), (7, -50)),
billed AS (
  SELECT order_id, SUM(cents) AS total FROM lines GROUP BY order_id
),
paid AS (
  SELECT order_id, SUM(cents) AS received FROM payments GROUP BY order_id
)
SELECT billed.order_id, total, COALESCE(received, 0) AS net_paid,
       total - COALESCE(received, 0) AS outstanding
FROM billed LEFT JOIN paid USING (order_id);
```

**Apply** · Expect 500 billed, 450 paid and 50 outstanding. In the real report bind the inclusive start and exclusive end of the accounting day, define treatment of later refunds and include unpaid orders.

## PostgreSQL

<!-- entry: postgresql -->

**Setup** · Use psql against a disposable local PostgreSQL database named handbook. The temporary table vanishes when the connection closes.

```sh
psql -X -h 127.0.0.1 -d handbook -v ON_ERROR_STOP=1 -f seats.sql
```

**File** · `seats.sql`

```sql
CREATE TEMP TABLE seats (
  show_id integer NOT NULL,
  seat text NOT NULL,
  buyer integer NOT NULL,
  UNIQUE (show_id, seat)
);

INSERT INTO seats VALUES (1, 'A7', 101);
INSERT INTO seats VALUES (1, 'A7', 102), (2, 'A7', 102)
ON CONFLICT (show_id, seat) DO NOTHING
RETURNING show_id, seat, buyer;

SELECT show_id, seat, count(*) FROM seats GROUP BY show_id, seat;
```

**Apply** · Treat an empty RETURNING result for a single requested seat as a conflict. Repeat with two connections using a shared isolated test table. Do not rely on an availability check performed before the write.

## Supabase

<!-- entry: supabase -->

**Setup** · Use an existing local Supabase project with expenses and memberships tables. Save expenses.sql next to your shell and adjust port 54322 if the local port differs. psql will prompt for local authentication.

```sh
psql -X -h 127.0.0.1 -p 54322 -U postgres -d postgres -v ON_ERROR_STOP=1 -f expenses.sql
```

**File** · `expenses.sql`

```sql
BEGIN;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
CREATE POLICY member_read ON public.expenses
FOR SELECT TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.memberships m
  WHERE m.household_id = expenses.household_id
    AND m.user_id = (SELECT auth.uid())
));
CREATE POLICY member_insert ON public.expenses
FOR INSERT TO authenticated
WITH CHECK (
  created_by = (SELECT auth.uid()) AND EXISTS (
    SELECT 1 FROM public.memberships m
    WHERE m.household_id = expenses.household_id
      AND m.user_id = (SELECT auth.uid())
  )
);
ROLLBACK;
```

**Apply** · Review existing grants, other policies and membership visibility. Place the policy setup and assertions in a local pgTAP test before the rollback. Cover two authenticated households and an anonymous client. Add explicit policies for allowed updates and deletes.

## MySQL

<!-- entry: mysql -->

**Setup** · Use a local MySQL 8 test database named handbook. The table and index exist only for this client session.

```sh
mysql --host=127.0.0.1 --database=handbook --execute="source orders.sql"
```

**File** · `orders.sql`

```sql
CREATE TEMPORARY TABLE sample_orders (
  id BIGINT PRIMARY KEY,
  customer_id BIGINT NOT NULL,
  placed_at DATETIME NOT NULL,
  INDEX by_customer (customer_id, placed_at DESC, id DESC)
);
INSERT INTO sample_orders VALUES
  (7, 1, '2026-04-01 10:00:00'),
  (8, 1, '2026-04-01 10:00:00'),
  (9, 2, '2026-04-02 11:00:00');
EXPLAIN SELECT id, placed_at FROM sample_orders
  WHERE customer_id = 1
  ORDER BY placed_at DESC, id DESC LIMIT 20;
```

**Apply** · Bind the real customer ID through the database driver. A tiny table may be scanned. Compare query plans and write cost on representative data before adding an index to a live schema.

## MongoDB

<!-- entry: mongodb -->

**Setup** · Use a local MongoDB instance with a test database. This mongosh script prepares an order snapshot and inspects an event query plan without inserting any records.

```sh
mongosh "mongodb://127.0.0.1:27017/handbook_test" --file order.js
```

**File** · `order.js`

```js
const customer = { id: 8, address: { city: 'Bath', postal: 'BA1' } }
const order = {
  id: 12, customerId: customer.id, delivery: { ...customer.address }
}
customer.address.city = 'York'
if (order.delivery.city !== 'Bath') throw Error('Snapshot changed')
printjson(order)
printjson(db.delivery_events.find({ orderId: order.id })
  .sort({ recordedAt: -1, _id: -1 })
  .limit(20).explain('queryPlanner'))
```

**Apply** · Persist only the required address fields at checkout. Keep events separately, evaluate an index on orderId, recordedAt and _id, and use an authorized cursor for older events. Define retention for personal details.

## NumPy

<!-- entry: numpy -->

**Setup** · Use Python in a virtual environment. The rows below stand for days and the columns for sample hours.

```sh
python -m pip install numpy
python means.py
```

**File** · `means.py`

```python
import numpy as np

values = np.array([[1, 3, 5], [2, np.nan, 6], [np.nan] * 3])
if values.ndim != 2 or values.shape[1] != 3:
    raise ValueError("Expected three samples per day")
valid = np.isfinite(values)
counts = valid.sum(axis=1)
sums = np.where(valid, values, 0).sum(axis=1)
daily = np.divide(sums, counts, out=np.full(len(values), np.nan), where=counts > 0)
np.testing.assert_allclose(daily, [3, 4, np.nan], equal_nan=True)
print(daily)
```

**Apply** · Parameterize the expected number of observations and identify the time zone for a day. Keep missing values explicit and report coverage alongside each mean.

## pandas

<!-- entry: pandas -->

**Setup** · Use a Python virtual environment. The fixture intentionally contains one order without a customer match.

```sh
python -m pip install pandas
python revenue.py
```

**File** · `revenue.py`

```python
import pandas as pd

orders = pd.DataFrame({"customer": [1, 1, 2], "cents": [120, 80, 20],
                       "date": pd.to_datetime(["2026-03-02"] * 3)})
people = pd.DataFrame({"customer": [1], "region": ["West"]})
joined = orders.merge(people, on="customer", how="left", validate="many_to_one",
                      indicator=True)
assert (joined["_merge"] == "left_only").sum() == 1
joined["region"] = joined["region"].fillna("Unknown")
week = joined["date"].dt.to_period("W-SUN")
report = joined.groupby([week, "region"])["cents"].sum()
assert report.sum() == orders["cents"].sum() == 220
print(report)
```

**Apply** · Define the week boundary in reporting time. Reject duplicate lookup keys, retain unmatched revenue and reconcile totals before exporting the report.

## Jupyter

<!-- entry: jupyter -->

**Setup** · Create a local retention.ipynb notebook and paste the example into one cell. Run the final command from a separate terminal to verify a clean execution.

```sh
python -m pip install jupyterlab nbconvert pandas
jupyter lab --no-browser --ip=127.0.0.1
jupyter nbconvert --execute --to notebook retention.ipynb --output checked.ipynb
```

**File** · `retention.py`

```python
import pandas as pd
snapshot = "fixture-v1"
cutoff = pd.Period("2026-04", freq="M")  # Last complete month
cohorts = pd.DataFrame({
    "signup": pd.PeriodIndex(["2026-02", "2026-03", "2026-04"], freq="M"),
    "joined": [40, 30, 28], "active_next_month": [18, 12, None],
})
mature = cohorts[cohorts.signup + 1 <= cutoff].copy()
mature["retained"] = mature.active_next_month / mature.joined
assert mature.retained.tolist() == [0.45, 0.40]
print(snapshot, cutoff, mature[["signup", "retained"]])
```

**Apply** · Pin the input snapshot and kernel dependencies. Distinguish incomplete months from churn, plot only eligible cohorts and compare the clean execution with the interactive output.

## Databricks

<!-- entry: databricks -->

**Setup** · Use the existing Databricks CLI for local bundle inspection. Run the PySpark cell only on an approved development compute session. No job is deployed by the commands.

```sh
databricks --version
databricks bundle validate --help
```

**File** · `daily_sales.py`

```python
from pyspark.sql import functions as F

business_day = "2026-02-04"
rows = [("s1", "t1", 400, business_day), ("s1", "t2", 250, business_day)]
source = spark.createDataFrame(rows, ["shop", "transaction", "cents", "day"])
batch = source.filter(F.col("day") == business_day)
duplicates = batch.groupBy("shop", "transaction").count().filter("count > 1")
if duplicates.take(1):
    raise ValueError("Duplicate transaction in daily batch")
daily = batch.groupBy("day", "shop").agg(F.sum("cents").alias("cents"))
assert daily.first().cents == 650
daily.createOrReplaceTempView("fixture_daily_sales")
```

**Apply** · Turn business_day into a job parameter. Reconcile source counts before replacing only that date in a governed test table. Rerun the same input and check access separately for raw and aggregated data.

## PySpark

<!-- entry: pyspark -->

**Setup** · Use a virtual environment and a JDK supported by your PySpark version. This example runs on two local threads.

```sh
python -m pip install pyspark
python parcels.py
```

**File** · `parcels.py`

```python
from pyspark.sql import SparkSession

spark = SparkSession.builder.master("local[2]").appName("parcel-check").getOrCreate()
try:
    events = spark.createDataFrame([(1, 8), (2, 8), (3, 9)], ["parcel", "zone"])
    zones = spark.createDataFrame([(8, "East"), (9, "West")], ["zone", "region"])
    selected = events.select("parcel", "zone").join(zones, "zone", "left")
    totals = selected.groupBy("region").count()
    totals.explain("formatted")
    assert {r.region: r["count"] for r in totals.collect()} == {"East": 2, "West": 1}
finally:
    spark.stop()
```

**Apply** · Collect only the tiny fixture. Validate unique zone mappings and unknown regions. Inspect the shuffle, skew and slowest tasks before selecting join strategies at scale.

## Delta tables

<!-- entry: delta-tables -->

**Setup** · Use a local Delta Lake development session configured for Spark SQL. Run the SQL only in an isolated, empty test namespace.

```sh
spark-sql --version
spark-sql -f shipments.sql
```

**File** · `shipments.sql`

```sql
CREATE TABLE handbook_shipments (
  event_id STRING, seq INT, state STRING
) USING DELTA;

CREATE TEMP VIEW corrections AS
SELECT * FROM VALUES ('e7', 2, 'delivered') AS t(event_id, seq, state);

MERGE INTO handbook_shipments AS dest
USING corrections AS src ON dest.event_id = src.event_id
WHEN MATCHED AND src.seq > dest.seq THEN
  UPDATE SET seq = src.seq, state = src.state
WHEN NOT MATCHED THEN INSERT (event_id, seq, state)
  VALUES (src.event_id, src.seq, src.state);

SELECT * FROM handbook_shipments;
DESCRIBE HISTORY handbook_shipments;
```

**Apply** · Replay just the MERGE statement. Deduplicate source keys and reject conflicting versions before merging. Record the version for downstream readers and check that history retention covers the required window.
