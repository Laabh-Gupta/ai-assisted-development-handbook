[Handbook](../README.md) · [All starters](README.md)

# Backend & APIs

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## MVC architecture

<!-- entry: mvc-architecture -->

**Setup** · Use Node.js for this test of a model, a controller and a plain text view. The model is independent of HTTP.

```sh
node --test renewal.test.mjs
```

**File** · `renewal.test.mjs`

```js
import assert from 'node:assert/strict'
import test from 'node:test'

function renew(loan) {
  if (loan.onHold) return { allowed: false, reason: 'Another reader is waiting.' }
  return { allowed: true, due: loan.due + 7 }
}
const view = result => result.allowed ? 'Due on day ' + result.due : result.reason
function controller(loan) {
  const result = renew(loan)
  return { status: result.allowed ? 200 : 409, body: view(result) }
}
test('the controller preserves the model refusal', () => {
  const loan = { due: 10, onHold: true }
  assert.equal(controller(loan).body, renew(loan).reason)
  assert.equal(controller(loan).status, 409)
  assert.equal(controller({ ...loan, onHold: false }).body, 'Due on day 17')
})
```

**Apply** · Keep renewal policy in the model. Map validated input in the controller and localize the view. Replace day numbers with the library calendar and protect concurrent holds in a transaction.

## REST APIs

<!-- entry: rest-apis -->

**Setup** · Use Node.js with the in-memory ticket list. Cursor strings here index fixtures only. Production cursors need server validation and a documented lifetime.

```sh
node tickets.mjs
```

**File** · `tickets.mjs`

```js
import assert from 'node:assert/strict'
const tickets = [
  { team: 'a', time: 2, id: 3 }, { team: 'a', time: 2, id: 2 },
  { team: 'b', time: 2, id: 1 }
]
function list(team, next, limit = 1) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) return { status: 400 }
  const rows = tickets.filter(row => row.team === team)
    .sort((a, b) => b.time - a.time || b.id - a.id)
  const start = next == null ? 0 : rows.findIndex(row => 't-' + row.id === next) + 1
  if (next != null && start === 0) return { status: 400 }
  const data = rows.slice(start, start + limit)
  return { status: 200, data, next: rows.length > start + limit ? 't-' + data.at(-1).id : null }
}
assert.equal(list('a', list('a').next).data[0].id, 2)
assert.equal(list('b', list('a').next).status, 400)
```

**Apply** · Define the list and detail contracts, including a 400 response for invalid cursors and a documented missing-ticket response. Use a server-scoped seek query on time and ID for large datasets.

## Node.js

<!-- entry: nodejs -->

**Setup** · Use Node.js 22. The local stream counts accepted bytes without saving any files.

```sh
node upload.mjs
```

**File** · `upload.mjs`

```js
import { Readable, Writable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import assert from 'node:assert/strict'

async function receive(source, limit, signal) {
  let bytes = 0
  const destination = new Writable({
    write(chunk, encoding, done) {
      bytes += chunk.length
      done(bytes > limit ? Error('Upload too large') : null)
    }
  })
  await pipeline(source, destination, { signal })
  return bytes
}
assert.equal(await receive(Readable.from([Buffer.alloc(128)]), 256), 128)
await assert.rejects(receive(Readable.from([Buffer.alloc(512)]), 256), /too large/i)
```

**Apply** · Use a bounded storage stream with backpressure. Propagate client cancellation, remove partial output and enqueue conversion only after storage succeeds. Return a job ID only once work is durably recorded.

## Fastify

<!-- entry: fastify -->

**Setup** · Use Node.js in a scratch package. Fastify injects requests locally without binding a port.

```sh
npm install fastify
node --test author.test.mjs
```

**File** · `author.test.mjs`

```js
import Fastify from 'fastify'
import test from 'node:test'
import assert from 'node:assert/strict'

test('public profile excludes internal notes', async t => {
  const app = Fastify()
  t.after(() => app.close())
  const schema = {
    params: { type: 'object', required: ['id'], properties: { id: { type: 'integer', minimum: 1 } } },
    response: {
      200: { type: 'object', properties: { name: { type: 'string' }, bio: { type: 'string' } } },
      404: { type: 'object', properties: { error: { type: 'string' } } }
    }
  }
  app.get('/authors/:id', { schema }, (req, reply) => {
    if (req.params.id !== 1) return reply.code(404).send({ error: 'Missing author' })
    return reply.send({ name: 'Ari', bio: 'Writer', internal: 'draft' })
  })
  assert.deepEqual((await app.inject('/authors/1')).json(), { name: 'Ari', bio: 'Writer' })
  assert.equal((await app.inject('/authors/2')).statusCode, 404)
  assert.equal((await app.inject('/authors/0')).statusCode, 400)
})
```

**Apply** · Move the lookup into your repository layer, enforce publication status before serialization and assert the response contains only public fields. Match schemas to your documented error format.

## Express.js

<!-- entry: expressjs -->

**Setup** · Use a scratch Node.js project. The membership flag is supplied by the fixture server, never by a request. Supertest runs the cases locally.

```sh
npm install express
npm install -D supertest
node --test notes.test.mjs
```

**File** · `notes.test.mjs`

```js
import express from 'express'
import request from 'supertest'
import test from 'node:test'
import assert from 'node:assert/strict'

function notes(member, rows) {
  const app = express()
  app.use(express.json({ limit: '4kb' }))
  app.post('/notes', (req, res) => {
    if (!member) return res.sendStatus(403)
    if (typeof req.body?.text !== 'string' || !req.body.text.trim()) return res.sendStatus(400)
    rows.push(req.body.text.trim())
    res.sendStatus(201)
  })
  app.use((error, req, res, next) => res.sendStatus(error.status || 500))
  return app
}
test('only one write', async () => {
  const rows = []
  await request(notes(true, rows)).post('/notes').type('json').send('{').expect(400)
  await request(notes(false, rows)).post('/notes').send({ text: 'Test' }).expect(403)
  await request(notes(true, rows)).post('/notes').send({ text: 'Test' }).expect(201)
  assert.deepEqual(rows, ['Test'])
})
```

**Apply** · Authenticate the caller in trusted middleware, check workspace membership and scope the insert. Map parser, size and domain errors to a stable contract. Keep error details out of public responses.

## FastAPI

<!-- entry: fastapi -->

**Setup** · Use a virtual environment with FastAPI, its test client and Pydantic v2. No database is contacted.

```sh
python -m pip install fastapi httpx
python reservations.py
```

**File** · `reservations.py`

```python
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from pydantic import AwareDatetime, BaseModel

class Interval(BaseModel):
    start: AwareDatetime
    end: AwareDatetime

app = FastAPI()
@app.post("/reservations", status_code=201)
def book(slot: Interval):
    if slot.end <= slot.start:
        raise HTTPException(422, "End must follow start")
    return {"duration_seconds": (slot.end - slot.start).total_seconds()}

client = TestClient(app)
slot = {"start": "2026-05-01T09:00Z", "end": "2026-05-01T10:00Z"}
assert client.post("/reservations", json=slot).status_code == 201
slot["end"] = slot["start"]
assert client.post("/reservations", json=slot).status_code == 422
```

**Apply** · This isolates validation. In the project, authorize before booking and enforce capacity in one transaction before returning success. Test simultaneous requests for the last place and document the conflict response.

## Uvicorn

<!-- entry: uvicorn -->

**Setup** · Save dashboard.py, activate a Python virtual environment and run locally. Open /status and /feed on port 8000 in separate clients.

```sh
python -m pip install fastapi uvicorn
python -m uvicorn dashboard:app --host 127.0.0.1 --port 8000 --timeout-graceful-shutdown 10
```

**File** · `dashboard.py`

```python
import asyncio
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
app = FastAPI()
active = set()

@app.get("/status")
async def status():
    return {"local_subscriptions": len(active)}

async def events():
    token = object()
    active.add(token)
    try:
        while True:
            yield "data: tick\n\n"
            await asyncio.sleep(1)
    finally:
        active.discard(token)

@app.get("/feed")
async def feed():
    return StreamingResponse(events(), media_type="text/event-stream")
```

**Apply** · Replace the timer with a bounded subscription and release it on disconnect. This counter is per worker. Use the service’s metrics pipeline to aggregate and verify across processes.

## Spring Boot

<!-- entry: spring-boot -->

**Setup** · Use Java 17+ and an existing Spring Boot Maven project with transaction support. Place this class under the application package. The sample assumes a Returns repository bean and an injected Clock.

```sh
./mvnw test
./mvnw verify
```

**File** · `ReturnService.java`

```java
import java.time.Clock;
import java.time.LocalDate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReturnService {
    private final Clock clock;
    private final Returns returns;
    public ReturnService(Clock clock, Returns returns) {
        this.clock = clock;
        this.returns = returns;
    }
    @Transactional
    public void accept(long orderId, LocalDate delivered) {
        LocalDate today = LocalDate.now(clock);
        if (today.isBefore(delivered) || today.isAfter(delivered.plusDays(30)))
            throw new IllegalArgumentException("Outside return window");
        returns.record(orderId);
    }
}
interface Returns { void record(long orderId); }
```

**Apply** · Read the delivery date from the authorized record. Clarify inclusive dates and the business time zone. Test days 30 and 31 with a fixed clock, then force an exception after the insert in an integration test.

## Gunicorn

<!-- entry: gunicorn -->

**Setup** · Use a Linux or WSL Python environment. Start one local WSGI app on loopback. The numbers are example limits, not sizing advice.

```sh
python -m pip install gunicorn
gunicorn --check-config report:application
gunicorn --bind 127.0.0.1:8000 --workers 2 --timeout 30 report:application
```

**File** · `report.py`

```python
def application(environ, start_response):
    if environ["PATH_INFO"] == "/status":
        body, code = b'{"ready":true}', "200 OK"
    else:
        body, code = b'{"error":"not found"}', "404 Not Found"
    start_response(code, [
        ("Content-Type", "application/json"),
        ("Content-Length", str(len(body))),
    ])
    return [body]
```

**Apply** · Benchmark worker counts against memory and latency. Queue heavy reports, keep progress in shared storage and coordinate timeouts with the proxy. Check a worker restart during a slow request.

## Better Auth

<!-- entry: better-auth -->

**Setup** · Use a server-side TypeScript project with a configured Better Auth instance exported by ./auth. Keep the database adapter, secret and trusted origins in server configuration.

```sh
npm install better-auth
npm run build
```

**File** · `notebook.ts`

```ts
import { auth } from './auth'

type Query = (userId: string, notebookId: string) => Promise<string[] | null>

export async function notes(request: Request, notebookId: string, findVisible: Query) {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session) return new Response(null, { status: 401 })
  const rows = await findVisible(session.user.id, notebookId)
  if (rows === null) return new Response(null, { status: 404 })
  return Response.json(rows, { headers: { 'Cache-Control': 'private, no-store' } })
}
```

**Apply** · Make findVisible join current membership and notebook scope in the same query. Return null for denied or missing records and an empty list for authorized empty notebooks. Test logout and a second workspace.

## Spring Security

<!-- entry: spring-security -->

**Setup** · Use a Spring Boot project with Spring Security and method security support. Register this configuration and a publicationPolicy bean backed by server-side membership checks.

```sh
./mvnw dependency:tree -Dincludes=org.springframework.security
./mvnw test
```

**File** · `EditingSecurity.java`

```java
import org.springframework.context.annotation.Configuration;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.stereotype.Service;

@Configuration
@EnableMethodSecurity
class EditingSecurity {}

@Service
class PostEditor {
    private final PostStore store;
    PostEditor(PostStore store) { this.store = store; }

    @PreAuthorize("hasAuthority('post:edit') and @publicationPolicy.mayEdit(authentication, #p0)")
    public void rename(long postId, String title) {
        store.rename(postId, title);
    }
}
interface PostStore { void rename(long id, String title); }
```

**Apply** · Resolve the publication by post ID inside the policy and scope the write to the authorized publication. Call through a proxied bean. Test anonymous, reader, wrong-publication and allowed editor paths, including unchanged records on denial.

## JWT

<!-- entry: jwt -->

**Setup** · Use PyJWT and a generated local test key in an isolated Python environment. The test signs and verifies its own fixture and never accepts a live token.

```sh
python -m pip install "PyJWT[crypto]"
python reports.py
```

**File** · `reports.py`

```python
import time
import jwt
from cryptography.hazmat.primitives.asymmetric import rsa

key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
def read(token, owner):
    claims = jwt.decode(token, key.public_key(), algorithms=["RS256"],
                        issuer="fixture", audience="reports",
                        options={"require": ["sub", "iss", "aud", "exp"]})
    return claims["sub"] == owner

data = {"sub": "user7", "iss": "fixture", "aud": "reports", "exp": int(time.time()) + 60}
token = jwt.encode(data, key, algorithm="RS256")
assert read(token, "user7") and not read(token, "user8")
for change in ({"aud": "other"}, {"exp": 1}):
    try:
        read(jwt.encode({**data, **change}, key, algorithm="RS256"), "user7")
    except jwt.InvalidTokenError:
        continue
    raise AssertionError("Invalid fixture was accepted")
```

**Apply** · In the API use the trusted issuer’s configured verification keys, accepted access-token type and supported algorithms. Verify claims first and then check scoped resource permissions from authoritative state. Never include tokens in logs.
