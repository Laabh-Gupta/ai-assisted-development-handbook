[Handbook](../README.md) · [All starters](README.md)

# Tools & Workflows

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## Anthropic Skills

<!-- entry: anthropic-skills -->

**Setup** · Review the webapp-testing skill and its bundled scripts before installation. The sample test uses an existing Playwright project with a local baseURL and a fixture catalogue.

```sh
npx skills add anthropics/skills --skill webapp-testing
npx playwright test basket.spec.ts
```

**File** · `basket.spec.ts`

```ts
import { expect, test } from '@playwright/test'

test('the last removal survives a reload', async ({ page }) => {
  await page.goto('/catalogue')
  await page.getByRole('button', { name: 'Add mug' }).click()
  await page.getByRole('button', { name: 'Add bowl' }).click()
  await page.getByRole('link', { name: 'Basket' }).click()
  await page.getByRole('button', { name: 'Remove mug' }).click()
  await page.getByRole('button', { name: 'Remove bowl' }).click()
  await expect(page.getByText('Your basket is empty')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Your basket is empty')).toBeVisible()
})
```

**Apply** · Give the skill the actual route, accessible labels and starting state. Use a unique disposable cart and demonstrate that a deliberate local persistence defect makes the test fail.

## pstack

<!-- entry: pstack -->

**Setup** · For Claude Code, inspect the Cursor marketplace and pstack plugin before installation. For Cursor, use the plugin’s own catalogue and poteto-mode workflow. The test runs independently with Node.js.

```sh
claude plugin marketplace add cursor/plugins
claude plugin install pstack@cursor-plugins
node --test follow.test.mjs
```

**File** · `follow.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

function followsTail({ scrollHeight, scrollTop, clientHeight }) {
  return scrollHeight - scrollTop - clientHeight <= 2
}
test('measure the reading position before appending rows', () => {
  const list = { scrollHeight: 900, clientHeight: 300 }
  assert.equal(followsTail({ ...list, scrollTop: 599 }), true)
  assert.equal(followsTail({ ...list, scrollTop: 200 }), false)
})
```

**Apply** · Start with a bug investigation. Recreate both reading positions, instrument the scroll owner and show the failure before changing it. Capture position before appending and confirm a reader stays on the same line.

## ECC

<!-- entry: ecc -->

**Setup** · Review the ECC repository and select only the API design guidance for this task. Inspect optional hooks separately. Use Node.js to check the fixture.

```sh
npx skills add affaan-m/ECC --skill api-design
node invoice-filter.mjs
```

**File** · `invoice-filter.mjs`

```js
import assert from 'node:assert/strict'
function filter(rows, status) {
  if (!['paid', 'open'].includes(status)) return { status: 400 }
  const data = rows.filter(row => row.status === status)
  return { status: 200, data, count: data.length }
}
const invoices = [{ id: 5, status: 'paid' }]
assert.deepEqual(filter(invoices, 'open'), { status: 200, data: [], count: 0 })
assert.equal(filter(invoices, 'invalid').status, 400)
```

**Apply** · Use the response shape as a discussion point for the API, database and browser reviews. Cover an authorized empty list, invalid filters and the denied path. Identify hooks that need additional scope before enabling any.

## Agile

<!-- entry: agile -->

**Setup** · Use Python to summarize a fictional usability session. Replace IDs with anonymous participant codes and avoid collecting identifying notes.

```sh
python calendar_review.py
```

**File** · `calendar_review.py`

```python
trials = [
    ("p1", True, "none"), ("p2", False, "filter"),
    ("p3", False, "filter"), ("p4", True, "none"),
    ("p5", False, "week view"),
]
completed = sum(success for _, success, _ in trials)
print("Found a slot unaided", completed, "of", len(trials))
for reason in ("filter", "week view"):
    print(reason, sum(not ok and issue == reason for _, ok, issue in trials))
```

**Apply** · Turn one repeated obstacle into a small change. Write a prediction and repeat the task with comparable users. Distinguish observations from conclusions about the entire customer base.

## Scrum

<!-- entry: scrum -->

**Setup** · Use Python to inspect a sample sprint review checklist. The team still decides its goal, acceptance criteria and definition of done.

```sh
python sprint_review.py
```

**File** · `sprint_review.py`

```python
goal = "A customer can reschedule without losing the original booking."
checks = {
    "choose another open slot": True,
    "confirm the new time": True,
    "preserve original if the slot is taken": False,
    "verify confirmation with the customer": True,
}
print(goal)
remaining = [name for name, passed in checks.items() if not passed]
print("Open evidence", remaining)
assert remaining == ["preserve original if the slot is taken"]
```

**Apply** · Map each task to the shared outcome. Demonstrate a successful move and a competing booking. Identify what is unfinished against the team’s criteria and record one process improvement.

## Waterfall

<!-- entry: waterfall -->

**Setup** · Use a Python fixture to verify the signed-off export contract. The sample contract measures ASCII bytes, including leading zeros.

```sh
python export_contract.py
```

**File** · `export_contract.py`

```python
def encode(order, cents):
    if type(order) is not int or not 0 <= order < 10**6:
        raise ValueError("Order exceeds six digits")
    if type(cents) is not int or not 0 <= cents < 10**8:
        raise ValueError("Amount exceeds eight digits")
    return f"{order:06d}{cents:08d}".encode("ascii")

record = encode(73, 1250)
assert len(record) == 14
assert record == b"00007300001250"
```

**Apply** · Link each field to a requirement, an approved sample and a test. Confirm encoding, separators and overflow behaviour with the recipient before implementing any revision.

## Python

<!-- entry: python -->

**Setup** · Python 3.10+ is sufficient. This example reads an embedded CSV, including a quoted comma, international text and an invalid date.

```sh
python validate_csv.py
```

**File** · `validate_csv.py`

```python
import csv
from datetime import date
from io import StringIO

source = StringIO('name,date\n"Rai, Ana",2026-01-20\n\nZoë,2026-02-30\n')
reader = csv.DictReader(source)
good, bad = [], []
for row in reader:
    try:
        day = date.fromisoformat(row["date"])
    except (TypeError, ValueError):
        bad.append((reader.line_num, "Invalid date"))
    else:
        good.append((row["name"], day.isoformat()))
assert good == [("Rai, Ana", "2026-01-20")]
assert bad == [(4, "Invalid date")]
```

**Apply** · Move the parser behind a CLI with explicit input and output paths. Use UTF-8, validate headers and write row numbers with error categories. Check the second run produces the same results.

## Java

<!-- entry: java -->

**Setup** · Use JDK 17 or newer. Compile the file and run with assertions enabled.

```sh
javac Shipment.java
java -ea Shipment
```

**File** · `Shipment.java`

```java
public class Shipment {
    enum State { QUEUED, DISPATCHED, DELIVERED, CANCELLED }
    static boolean allowed(State from, State to) {
        return switch (from) {
            case QUEUED -> to == State.DISPATCHED || to == State.CANCELLED;
            case DISPATCHED -> to == State.DELIVERED;
            case CANCELLED, DELIVERED -> false;
        };
    }
    public static void main(String[] args) {
        assert allowed(State.QUEUED, State.CANCELLED);
        assert allowed(State.QUEUED, State.DISPATCHED);
        assert allowed(State.DISPATCHED, State.DELIVERED);
        assert !allowed(State.DELIVERED, State.QUEUED);
    }
}
```

**Apply** · Put the rule behind the entity’s transition method and keep stable stored names. Cover forbidden transitions and concurrent updates, including stored records from a previous release.

## C

<!-- entry: c -->

**Setup** · Use a C17 compiler. This fixture decodes two unsigned big-endian bytes into tenths of a degree. Compile in a scratch directory.

```sh
cc -std=c17 -Wall -Wextra -Werror reading.c -o reading
./reading
```

**File** · `reading.c`

```c
#include <assert.h>
#include <stddef.h>
#include <stdint.h>

static int read_tenths(const uint8_t *bytes, size_t length, uint16_t *out) {
    if (!bytes || length != 2 || !out) return 0;
    *out = (uint16_t)(((uint16_t)bytes[0] << 8) | bytes[1]);
    return 1;
}

int main(void) {
    uint8_t record[] = {0, 215};
    uint16_t value = 0;
    assert(read_tenths(record, 2, &value) && value == 215);
    assert(!read_tenths(record, 1, &value));
    uint8_t high[] = {255, 255};
    assert(read_tenths(high, 2, &value) && value == UINT16_MAX);
    return 0;
}
```

**Apply** · Confirm the actual sensor protocol, signedness and sentinel values before adopting this decoder. Keep buffer lengths explicit and add memory instrumentation supported by the toolchain.

## C++ programming

<!-- entry: cplusplus-programming -->

**Setup** · Use a C++17 compiler. The fixture reduces one 2 × 2 grayscale image to a single pixel and checks cancellation.

```sh
c++ -std=c++17 -Wall -Wextra -Werror thumbnail.cpp -o thumbnail
./thumbnail
```

**File** · `thumbnail.cpp`

```cpp
#include <cassert>
#include <optional>
#include <vector>

std::optional<unsigned> thumbnail(const std::vector<unsigned char>& pixels,
                                  bool cancelled) {
    if (pixels.size() != 4) return std::nullopt;
    std::vector<unsigned char> scratch(pixels);
    if (cancelled) return std::nullopt;
    unsigned sum = 0;
    for (auto value : scratch) sum += value;
    return sum / 4;
}

int main() {
    assert(thumbnail({0, 10, 20, 30}, false) == 15);
    assert(!thumbnail({0, 10, 20, 30}, true));
    assert(!thumbnail({}, false));
}
```

**Apply** · Specify image dimensions and row stride in the real boundary. Use RAII for native handles as well as buffers. Check cancellation on every exit and benchmark transfers plus processing.

## JavaScript

<!-- entry: javascript -->

**Setup** · Use Node.js to test out-of-order results. The fake search deliberately ignores cancellation so the request ID check is exercised.

```sh
node latest.mjs
```

**File** · `latest.mjs`

```js
import assert from 'node:assert/strict'
let version = 0, current, results = []
async function run(term, search) {
  const request = ++version
  current?.abort()
  current = new AbortController()
  if (!term) { results = []; return }
  try {
    const rows = await search(term, current.signal)
    if (request === version) results = rows
  } catch (error) {
    if (request === version && error.name !== 'AbortError') throw error
  }
}
let release
const old = run('a', () => new Promise(done => { release = done }))
await run('ab', async () => ['ab'])
release(['a'])
await old
assert.deepEqual(results, ['ab'])
await run('')
assert.deepEqual(results, [])
```

**Apply** · Scope this state to each live input. Invalidate the active request immediately on edits and debounce only the replacement fetch. Clear timers on navigation and handle the most recent request’s failure.

## TypeScript

<!-- entry: typescript -->

**Setup** · Use a TypeScript project. Save the file and check the discriminated union with strict mode.

```sh
npm install -D typescript
npx tsc --ignoreConfig --strict --noEmit --skipLibCheck upload.ts
```

**File** · `upload.ts`

```ts
type Upload =
  | { state: 'idle' }
  | { state: 'sending'; percent: number }
  | { state: 'complete'; url: string }
  | { state: 'failed'; reason: string }

function unreachable(value: never): never {
  throw new Error('Unhandled state')
}
export function label(upload: Upload): string {
  switch (upload.state) {
    case 'idle': return 'Choose a file'
    case 'sending': return upload.percent + '%'
    case 'complete': return 'Ready to download'
    case 'failed': return upload.reason
    default: return unreachable(upload)
  }
}
```

**Apply** · Validate untrusted responses at runtime before mapping them to the union. Restrict downloads to allowed URLs. Add a temporary cancelled state and confirm the checker requires a new branch.

## Git

<!-- entry: git -->

**Setup** · Run these review commands in the repository root. Inspect the focused change first, then stage only its related hunks interactively with git add -p.

```sh
git status --short
git diff
git diff --cached --check
git diff --cached --stat
```

**File** · `fix-message.txt`

```text
Keep the reader’s position when new log entries arrive

Record whether the reader was following the tail before inserting a row.
Only scroll automatically when they were already at the bottom.

Checks
- A reader viewing earlier entries stays on the same line.
- A reader following the tail sees the newly appended line.
```

**Apply** · Group the fix and its regression test, and isolate formatting in a separate commit. Use a narrow staged diff to review the intended scope before committing. Keep unrelated work untouched.

## GitHub

<!-- entry: github -->

**Setup** · Use a local feature branch. Substitute the correct base branch if your repository uses another name. This block only reviews the change.

```sh
git status --short
git diff --stat origin/main...HEAD
git diff --check origin/main...HEAD
```

**File** · `.github/pull_request_template.md`

```markdown
### Why
Describe the reported settings issue and link the original discussion.

### What changed
List the affected controls and any migration or compatibility impact.

### Evidence
- [ ] Before and after images use synthetic data
- [ ] Described keyboard path and expected focus
- [ ] Reproduced the original issue and verified the fix
- [ ] Recorded commands, results and gaps
- [ ] Documented how to revert the change
```

**Apply** · Use the template for a reviewable PR description. Refer to files and test fixtures available to the reviewer. Keep secrets, private URLs and personal data out of screenshots.

## Bun

<!-- entry: bun -->

**Setup** · Use an existing Bun workspace with a committed bun.lock and a build script. Run from a clean test checkout after reviewing dependency scripts.

```sh
bun --version
bun install --frozen-lockfile
bun test total.test.ts
bun run build
```

**File** · `total.test.ts`

```ts
import { expect, test } from 'bun:test'

function total(cents: number[]) {
  return cents.reduce((sum, next) => sum + next, 0)
}

test('no lines and a refund', () => {
  expect(total([])).toBe(0)
  expect(total([150, 225, -50])).toBe(325)
})
```

**Apply** · Record the Bun version and isolate any Bun-specific test API. Verify the built output under the production runtime and check that no other package manager silently updates the lockfile.

## VS Code

<!-- entry: vs-code -->

**Setup** · Use a project with an npm test script. Save the configuration in the workspace, then choose Run Test Task from the command palette. The CLI command opens the current folder.

```sh
npm test
code .
```

**File** · `.vscode/tasks.json`

```json
{
  "version": "2.0.0",
  "tasks": [{
    "label": "Run API tests",
    "type": "npm",
    "script": "test",
    "group": { "kind": "test", "isDefault": true },
    "problemMatcher": []
  }]
}
```

**Apply** · Merge the task with existing workspace settings. Pair it with an appropriate debugger configuration for the real API entry point, using workspace-relative paths. Confirm the same suite runs in a terminal.

## IntelliJ IDEA

<!-- entry: intellij-idea -->

**Setup** · In a Maven project, find uses before and after the IDE’s Rename refactoring. Replace findBooking with the original method name.

```sh
git grep -n findBooking
./mvnw test
git diff --check
```

**File** · `BookingLookup.java`

```java
import java.util.Optional;

interface BookingLookup {
    Optional<String> lookupBooking(long id);
}

final class BookingTitle {
    private final BookingLookup queries;
    BookingTitle(BookingLookup queries) { this.queries = queries; }
    String title(long id) {
        return queries.lookupBooking(id).orElse("Unknown booking");
    }
}
```

**Apply** · Check callers, overrides, configuration strings and generated bindings. Use the refactoring preview to distinguish method references from unrelated matches, then compare IDE and command-line results.
