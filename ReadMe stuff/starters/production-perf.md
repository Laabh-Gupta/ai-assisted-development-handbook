[Handbook](../README.md) · [All starters](README.md)

# Production Rules · Performance and Efficiency

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## PERF-01. Cache repeated reads with Redis when justified

<!-- entry: perf-01 -->

**Setup** · Use Python 3.10+ in a virtual environment. The example exercises a Redis-compatible fake and needs no server.

```sh
python -m pip install redis fakeredis
python product_cache.py
```

**File** · `product_cache.py`

```python
from fakeredis import FakeRedis
from redis.exceptions import RedisError

def description(cache, product, locale, revision, load):
    key = f"catalog:v1:{product}:{locale}:{revision}"
    try:
        value = cache.get(key)
    except RedisError:
        return load()
    if value is not None:
        return value
    fresh = load()
    try:
        cache.set(key, fresh, ex=30)
    except RedisError:
        pass  # Report a cache failure separately from a database error.
    return fresh

cache = FakeRedis(decode_responses=True)
reads = []
def load():
    reads.append(7)
    return "Blue mug"
assert description(cache, 7, "en", 1, load) == "Blue mug"
assert description(cache, 7, "en", 1, load) == "Blue mug"
assert len(reads) == 1
assert description(cache, 7, "en", 2, load) == "Blue mug"
assert len(reads) == 2
```

**Apply** · Get the revision from committed product metadata. When that would cost another expensive read, compare explicit invalidation. Set short client timeouts, count fallback reads, coalesce concurrent misses and measure the TTL against a freshness target.

**Recovery** · If stale results or timeouts rise, limit fallback concurrency, check database headroom and bypass this namespace gradually. Let old keys expire.

## PERF-02. Debounce requests triggered by typing

<!-- entry: perf-02 -->

**Setup** · Run the deterministic test with Node.js 22 or newer. No browser or dependency is needed.

```sh
node --test search.test.mjs
```

**File** · `search.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

function searchBox(fetchResults, show) {
  let timer, revision = 0
  return (query, submit = false) => {
    clearTimeout(timer)
    const request = ++revision
    if (!query.trim()) return show([])
    const run = async () => {
      const rows = await fetchResults(query)
      if (request === revision) show(rows)
    }
    if (submit) return run()
    timer = setTimeout(run, 250)
  }
}
test('only the final query runs', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const queries = []
  const input = searchBox(q => queries.push(q), () => {})
  input('c')
  input('camera')
  t.mock.timers.tick(250)
  assert.deepEqual(queries, ['camera'])
  await input('bag', true)
  t.mock.timers.tick(500)
  assert.deepEqual(queries, ['camera', 'bag'])
})
```

**Apply** · Keep one controller per field. Wire input, form submission and cleanup. Cancel outstanding work on unmount, handle failed current requests and ignore every stale outcome including errors.

**Recovery** · If submission stalls or results disappear, remove the timer while retaining stale-response protection. Monitor requests per search and time to results.

## PERF-03. Lazy-load offscreen images

<!-- entry: perf-03 -->

**Setup** · Save the HTML beside two sample photos with the stated dimensions. Start this loopback server in that folder and visit /gallery.html.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `gallery.html`

```html
<!doctype html>
<html lang="en">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Field notes</title>
<style>
  img { display: block; width: 100%; height: auto }
  main { max-width: 60rem; margin: auto }
  section { min-height: 220vh }
</style>
<main>
  <img src="lead.jpg" alt="Mountain pass" width="1200" height="800">
  <section><h1>The climb</h1><p>Scroll to the second photo.</p></section>
  <img src="summit.jpg" alt="Summit at sunrise"
       width="900" height="600" loading="lazy">
</main>
</html>
```

**Apply** · Use real aspect ratios and replace the test spacer with article content. Determine the first visible image for each layout and compare its request timing in a cold load.

**Recovery** · If the lead image starts later or figures remain blank on scroll, return affected images to eager loading. Retain intrinsic dimensions.

## PERF-04. Choose an efficient image format and size

<!-- entry: perf-04 -->

**Setup** · Use ImageMagick 7 on a local photo named product.jpg. This example assumes a 3:2 source at least 960 pixels wide. Save outputs in a scratch directory.

```sh
magick product.jpg -resize 320x -quality 80 mug-320.webp
magick product.jpg -resize 640x -quality 80 mug-640.webp
magick product.jpg -resize 960x -quality 80 mug-960.webp
magick product.jpg -resize 640x -quality 85 mug-640.jpg
magick identify mug-320.webp mug-640.webp mug-960.webp mug-640.jpg
```

**File** · `product.html`

```html
<picture>
  <source type="image/webp"
          srcset="mug-320.webp 320w, mug-640.webp 640w, mug-960.webp 960w"
          sizes="(max-width: 320px) 100vw, 320px">
  <img src="mug-640.jpg" alt="Blue ceramic mug"
       style="width: min(100%, 320px); height: auto"
       width="640" height="427">
</picture>
```

**Apply** · Set the sizes expression to the actual slot. Measure bytes and currentSrc at different pixel densities. For photos with transparency choose a fallback that preserves it.

**Recovery** · If the output is soft or decoding regresses, restore the previous image URL and keep the generated variants out of the HTML until corrected.

## PERF-05. Paginate growing API results

<!-- entry: perf-05 -->

**Setup** · Use Python with its built-in SQLite driver. All rows live in memory. The example isolates cursor ordering from HTTP parsing.

```sh
python pages.py
```

**File** · `pages.py`

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE events(team INT, created INT, id INT PRIMARY KEY)")
db.executemany("INSERT INTO events VALUES(?,?,?)",
               [(1, 6, 1), (1, 6, 2), (1, 5, 3), (2, 4, 4)])

def page(team, cursor=None, size=1):
    size = max(1, min(size, 50))
    query = "SELECT created,id FROM events WHERE team=?"
    args = [team]
    if cursor is not None:
        query += " AND (created,id) < (?,?)"
        args.extend(cursor)
    rows = db.execute(query + " ORDER BY created DESC,id DESC LIMIT ?",
                      [*args, size + 1]).fetchall()
    return rows[:size], rows[size-1] if len(rows) > size else None

first, after = page(1)
rest, end = page(1, after, 2)
assert first + rest == [(6, 2), (6, 1), (5, 3)] and end is None
```

**Apply** · Use server-derived scope on every page. Validate cursor type, direction and filters before this function. Keep the original timestamp precision and check an index beginning with the scope and sort keys.

**Recovery** · If clients skip or repeat records, restore the previous versioned list contract. Never remove authorization or the upper page-size bound.

## PERF-06. Remove N+1 database queries

<!-- entry: perf-06 -->

**Setup** · This Python fixture compares one joined query with repeated customer lookups using in-memory SQLite.

```sh
python orders.py
```

**File** · `orders.py`

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
  CREATE TABLE orders(id INTEGER PRIMARY KEY, customer INTEGER);
  CREATE TABLE people(id INTEGER PRIMARY KEY, name TEXT);
  INSERT INTO people VALUES(1, 'Ari'), (2, 'Mina');
""")
db.executemany("INSERT INTO orders VALUES(?,?)", [(i, 1+i%2) for i in range(100)])
for count in (1, 20, 100):
    statements = []
    db.set_trace_callback(statements.append)
    rows = db.execute("""
      SELECT o.id, p.name FROM orders o
      LEFT JOIN people p ON p.id=o.customer
      ORDER BY o.id LIMIT ?
    """, (count,)).fetchall()
    db.set_trace_callback(None)
    assert len(rows) == count and len(statements) == 1
    assert rows == [(i, ("Ari", "Mina")[i%2]) for i in range(count)]
```

**Apply** · Count statements in an isolated test and never record literal SQL with customer values. Keep tenant predicates on both sides. Compare the join against a two-query batch for one-to-many relations.

**Recovery** · Revert to the previous scoped fetch if rows, totals or visibility change. Protect the route with the current cap while reviewing the query plan.

## PERF-07. Compress text responses with Brotli where useful

<!-- entry: perf-07 -->

**Setup** · Use Node.js on a local JavaScript asset. Substitute the actual built filename for app.js. The script compares representations in memory.

```sh
node encodings.mjs dist/app.js
```

**File** · `encodings.mjs`

```js
import { readFileSync } from 'node:fs'
import { brotliCompressSync, gzipSync, brotliDecompressSync, gunzipSync } from 'node:zlib'
import assert from 'node:assert/strict'

const original = readFileSync(process.argv[2])
const br = brotliCompressSync(original)
const gz = gzipSync(original)
assert.deepEqual(brotliDecompressSync(br), original)
assert.deepEqual(gunzipSync(gz), original)
console.table({ identity: original.length, br: br.length, gzip: gz.length })
```

**Apply** · Check existing CDN behaviour first. Negotiate the accepted encoding and its quality values, retain Content-Type and set Vary appropriately. Compare build time and CPU with wire savings.

**Recovery** · On corrupt responses or a CPU spike, disable the new encoder at its owning layer. Verify gzip and identity variants from a cold cache.
