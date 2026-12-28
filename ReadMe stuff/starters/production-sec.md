[Handbook](../README.md) · [All starters](README.md)

# Production Rules · Security and Access Control

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## SEC-01. Protect locally managed passwords with Argon2id

<!-- entry: sec-01 -->

**Setup** · Use a disposable Python virtual environment. This checks the library with one generated test password in memory. Skip it for accounts owned by an identity provider.

```sh
python -m pip install argon2-cffi
python local_hash.py
```

**File** · `local_hash.py`

```python
import secrets
from argon2 import PasswordHasher, Type
from argon2.exceptions import VerifyMismatchError

hasher = PasswordHasher(type=Type.ID)
sample = secrets.token_urlsafe(24)
stored = hasher.hash(sample)
assert hasher.verify(stored, sample)
if hasher.check_needs_rehash(stored):
    stored = hasher.hash(sample)
try:
    hasher.verify(stored, "deliberately different fixture")
except VerifyMismatchError:
    pass
else:
    raise AssertionError("Expected the fixture to be rejected")
```

**Apply** · Check the installed library defaults against OWASP and the available memory per concurrent sign-in. Upgrade only after successful verification with an atomic conditional write. Use generic sign-in failures and handle invalid stored records safely.

**Recovery** · If resource limits are exceeded, pause upgrades and retain the ability to verify every previously issued format. Never downgrade stored hashes or request plaintext exports.

## SEC-02. Keep private API keys on the server

<!-- entry: sec-02 -->

**Setup** · Run this isolated Node.js server-module test with a fake provider. No provider credentials, network calls or environment files are needed.

```sh
node --test summary.test.mjs
```

**File** · `summary.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

async function summary({ authorized, allowed, provider, env }) {
  if (!authorized) return { status: 403 }
  if (!allowed) return { status: 429 }
  if (!env.PROVIDER_KEY) return { status: 503 }
  try {
    const text = await provider(env.PROVIDER_KEY)
    return { status: 200, text }
  } catch {
    return { status: 502 }
  }
}
test('provider failure has a bounded public response', async () => {
  const params = {
    authorized: true, allowed: true, env: { PROVIDER_KEY: 'fixture-only' },
    provider: async () => { throw Error('private detail') }
  }
  assert.deepEqual(await summary(params), { status: 502 })
  assert.equal((await summary({ ...params, authorized: false })).status, 403)
})
```

**Apply** · Resolve authorization and usage limits on the server. Inject a narrowly scoped secret at runtime and return an allowlisted result only. Verify a harmless marker never reaches client assets, traces or errors.

**Recovery** · If a real key is exposed, revoke or rotate it through the owner’s incident process, remove affected builds and verify the replacement without displaying its value.

## SEC-03. Enforce access rules on every request

<!-- entry: sec-03 -->

**Setup** · Use Node.js to exercise a server policy against synthetic workspace memberships. Treat absent or incomplete principals as denied.

```sh
node --test access.test.mjs
```

**File** · `access.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

function mayRename(user, document) {
  if (!user?.id || !document?.team) return false
  return user.memberships.some(m =>
    m.team === document.team && ['editor', 'owner'].includes(m.role))
}
test('the role must belong to the document workspace', () => {
  const doc = { team: 'ink' }
  const user = (team, role) => ({ id: 1, memberships: [{ team, role }] })
  assert.equal(mayRename(user('ink', 'editor'), doc), true)
  assert.equal(mayRename(user('ink', 'owner'), doc), true)
  assert.equal(mayRename(user('ink', 'viewer'), doc), false)
  assert.equal(mayRename(user('paper', 'owner'), doc), false)
  assert.equal(mayRename(null, doc), false)
})
```

**Apply** · Derive identity and memberships from trusted server state. Scope the write to the same authorized record in one operation. Cover detail, bulk and background paths and assert unchanged rows after a denial.

**Recovery** · On an unexpected allow, disable the affected action or revert to the last verified restrictive policy. Preserve audit evidence without exposing private records.

## SEC-04. Prevent SQL injection with parameter binding

<!-- entry: sec-04 -->

**Setup** · Use SQLite in memory with Python. This query uses bound values and a fixed allowlist for the two orderings.

```sh
python directory.py
```

**File** · `directory.py`

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE people(team INT, name TEXT, created INT)")
db.executemany("INSERT INTO people VALUES(?,?,?)",
               [(1, "O'Neil", 2), (1, "李", 1), (2, "Other", 3)])

def search(team, term, sort):
    order = {"name": "name ASC", "recent": "created DESC"}.get(sort)
    if order is None:
        raise ValueError("Unsupported sort")
    query = "SELECT name FROM people WHERE team=? AND instr(name,?)>0"
    return db.execute(query + " ORDER BY " + order, (team, term)).fetchall()

assert search(1, "'", "name") == [("O'Neil",)]
assert search(1, "李", "recent") == [("李",)]
assert len(search(1, "", "recent")) == 2
```

**Apply** · Use the project driver’s parameter syntax. Keep the SQL expressions inside the code-owned mapping, derive workspace scope from the authenticated session and test rejection of an unknown sort.

**Recovery** · Disable the affected filter or serve the last verified bound query if the driver rejects the change. Do not fall back to interpolated user input.

## SEC-05. Rate-limit exposed or expensive operations

<!-- entry: sec-05 -->

**Setup** · Use an isolated SQLite database and Python 3.10+. This fixture models a fixed-window limit in one SQL statement. The sample budget of two is illustrative.

```sh
python admission.py
```

**File** · `admission.py`

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("""CREATE TABLE budget(
  team TEXT, action TEXT, slot INTEGER, used INTEGER,
  PRIMARY KEY(team, action, slot))""")

def admit(team, second):
    with db:
        result = db.execute("""
          INSERT INTO budget VALUES(?, 'export', ?, 1)
          ON CONFLICT(team,action,slot) DO UPDATE SET used=used+1
          WHERE used < 2
        """, (team, second // 60))
        return (202, None) if result.rowcount else (429, 60 - second % 60)

assert [admit("a", 10)[0] for _ in range(3)] == [202, 202, 429]
assert admit("b", 10)[0] == 202
assert admit("a", 60)[0] == 202
```

**Apply** · Use a trusted clock, authenticated scope, atomic shared store and cleanup of expired slots. Enqueue only after admission and confirm durability before returning 202. Translate the delay to Retry-After. Check adjacent-window bursts.

**Recovery** · If the limiter is unavailable, apply a documented bounded fallback or reject expensive work with a temporary failure. Restore the last measured policy if legitimate callers are blocked.

## SEC-06. Secure browser session cookies

<!-- entry: sec-06 -->

**Setup** · Use a Python virtual environment and Flask’s test client. This inspects cookie attributes over simulated HTTPS. It creates no listening server.

```sh
python -m pip install Flask
python cookie_policy.py
```

**File** · `cookie_policy.py`

```python
from flask import Flask, make_response
import secrets

app = Flask(__name__)

@app.get("/fixture")
def issue():
    response = make_response("", 204)
    response.set_cookie("__Host-session", secrets.token_urlsafe(32),
                        secure=True, httponly=True, samesite="Lax",
                        path="/", max_age=900)
    return response

with app.test_client() as client:
    response = client.get("/fixture", base_url="https://localhost")
    attrs = set(response.headers["Set-Cookie"].split("; ")[1:])
    assert {"Secure", "HttpOnly", "SameSite=Lax", "Path=/"} <= attrs
    assert not any(a.lower().startswith("domain=") for a in attrs)
```

**Apply** · This tests cookie policy only. Use the framework’s session store, rotate the identifier on sign-in, enforce server expiry and revocation, and protect writes with the framework’s CSRF controls. Check callback and same-site requirements.

**Recovery** · If login callbacks fail, revert to the previous secure policy and invalidate affected sessions as required. Keep HTTPS, HttpOnly and CSRF validation enforced.
