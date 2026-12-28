[Handbook](../README.md) · [All starters](README.md)

# Testing & Release

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## Unit testing

<!-- entry: unit-testing -->

**Setup** · Use Python’s built-in test runner. This fixture checks integer cents on each side of the free-shipping threshold.

```sh
python -m unittest -v test_shipping.py
```

**File** · `test_shipping.py`

```python
import unittest

def shipping(cents):
    if cents < 0:
        raise ValueError("Negative subtotal")
    return 0 if cents >= 5000 else 450

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        for cents, charge in [(4999, 450), (5000, 0), (5001, 0)]:
            with self.subTest(cents=cents):
                self.assertEqual(shipping(cents), charge)

    def test_negative(self):
        with self.assertRaises(ValueError):
            shipping(-1)
```

**Apply** · Replace the sample function with the real module. Test the documented currency and rounding rules, demonstrate that an incorrect strict comparison fails locally and restore the correct comparison.

## Integration testing

<!-- entry: integration-testing -->

**Setup** · Use FastAPI and its local test client in a virtual environment. SQLite is in memory, with a fresh connection for each test.

```sh
python -m pip install fastapi httpx
python -m unittest -v test_booking.py
```

**File** · `test_booking.py`

```python
import sqlite3
import unittest
from fastapi import FastAPI
from fastapi.testclient import TestClient

class BookingTest(unittest.TestCase):
    def test_retry(self):
        db = sqlite3.connect(":memory:", check_same_thread=False)
        self.addCleanup(db.close)
        db.execute("CREATE TABLE bookings(id INTEGER PRIMARY KEY, op TEXT UNIQUE)")
        app = FastAPI()

        @app.post("/book/{op}")
        def book(op: str):
            with db:
                db.execute("INSERT INTO bookings(op) VALUES(?) ON CONFLICT DO NOTHING", (op,))
                row = db.execute("SELECT id FROM bookings WHERE op=?", (op,)).fetchone()
            return {"id": row[0]}

        with TestClient(app) as client:
            for _ in range(2):
                result = client.post("/book/local-1")
                self.assertEqual(result.status_code, 200)
                self.assertEqual(result.json(), {"id": 1})
        self.assertEqual(db.execute("SELECT COUNT(*) FROM bookings").fetchone(), (1,))
```

**Apply** · Inject a scoped repository and an authenticated caller into the real test app. This sequential fixture checks replay only. Use separate connections to test concurrency, conflicts and transaction rollback with the target database.

## Playwright

<!-- entry: playwright -->

**Setup** · Use a local Playwright project with a baseURL, disposable signed-in fixture and a test record named Export 7. Replace the accessible labels with those in your app.

```sh
npm install -D @playwright/test
npx playwright install chromium
npx playwright test records.spec.ts
```

**File** · `records.spec.ts`

```ts
import { expect, test } from '@playwright/test'

for (const width of [375, 1280]) {
  test('preserve filter at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/records')
    const filter = page.getByRole('combobox', { name: 'Status' })
    await filter.selectOption('open')
    await page.getByRole('button', { name: 'Next page' }).click()
    await page.getByRole('link', { name: 'Export 7' }).click()
    await expect(page.getByRole('heading', { name: 'Export 7' })).toBeVisible()
    await page.goBack()
    await expect(filter).toHaveValue('open')
    await expect(page.getByText('Page 2', { exact: true })).toBeVisible()
  })
}
```

**Apply** · Keep credentials outside the fixture source. Seed enough rows to reach the second page, introduce a delayed mock response and assert visible outcomes using accessible locators.

## Docker

<!-- entry: docker -->

**Setup** · Use Docker in a scratch directory with a Python worker.py that accepts --check to run a local job without queue access. The container command disables networking.

```sh
docker build -t handbook-worker:local .
docker run --rm --network none handbook-worker:local --check
```

**File** · `Dockerfile`

```dockerfile
FROM python:3.13-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1
COPY --chown=10001:10001 worker.py ./worker.py
USER 10001:10001
ENTRYPOINT ["python", "/app/worker.py"]
```

**Apply** · Pin the approved base digest and install locked dependencies before copying source. Inject the queue address at runtime. Verify the same image digest can run with an empty writable directory and no baked-in secrets.

## Kubernetes

<!-- entry: kubernetes -->

**Setup** · Use an existing Deployment in a local fixture. Merge the fragment into its pod template. Inspect the resulting manifest using a local YAML parser before any cluster action.

```sh
python -m pip install PyYAML
python -c "import yaml; print(yaml.safe_load(open('readiness.yaml'))['spec']['containers'][0]['readinessProbe'])"
```

**File** · `readiness.yaml`

```yaml
spec:
  containers:
    - name: api
      image: handbook-api:local
      ports:
        - name: http
          containerPort: 8080
      readinessProbe:
        httpGet:
          path: /ready
          port: http
        periodSeconds: 5
        failureThreshold: 2
  terminationGracePeriodSeconds: 30
```

**Apply** · Retain existing image and container settings when merging. Match Service selectors and targetPort to the pods. Implement a low-cost /ready endpoint and verify readiness failures and draining in a disposable test cluster.

## CI/CD

<!-- entry: cicd -->

**Setup** · Run this POSIX shell script in a clean Node.js checkout with a package lock, tests and a build script producing dist. The output stays local.

```sh
sh verify-build.sh
```

**File** · `verify-build.sh`

```sh
set -eu
revision=$(git rev-parse --verify HEAD)
test -z "$(git status --porcelain)"
npm ci --ignore-scripts
npm test
npm run build
test -s dist/index.html
artifact="reader-$revision.tar.gz"
tar -czf "$artifact" -C dist .
printf '%s\n' "$artifact"
```

**Apply** · Check the build environment and required dependency scripts. Publish one immutable artifact to the pipeline, smoke-test that exact build in staging and gate its promotion. Stop if any test fails and retain the last healthy artifact.

## GitHub Actions

<!-- entry: github-actions -->

**Setup** · Use a Node repository with the link checks included in its test script. Run these commands locally before proposing the workflow.

```sh
npm ci --ignore-scripts
npm test
```

**File** · `.github/workflows/docs.yml`

```yaml
name: Check handbook links
on:
  pull_request:
    paths:
      - '**/*.md'
      - 'tests/**'
permissions:
  contents: read
jobs:
  links:
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1
        with:
          persist-credentials: false
      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce
        with:
          node-version: 22
      - run: npm ci --ignore-scripts
      - run: npm test
```

**Apply** · Map the test command to a real link checker. Include changed docs assets in the path filter where applicable. Avoid secrets for untrusted PR code. Confirm a broken internal link fails with the source file and destination.

## AWS EC2

<!-- entry: aws-ec2 -->

**Setup** · Use Python for a guest readiness check on an isolated Linux test machine. It writes a small temporary file and checks for a conversion tool. It creates no cloud resources.

```sh
python guest_check.py
```

**File** · `guest_check.py`

```python
from pathlib import Path
from shutil import which
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    probe = Path(folder) / "probe.txt"
    probe.write_text("fixture", encoding="utf-8")
    assert probe.read_text(encoding="utf-8") == "fixture"
print("Temporary storage OK")
print("Image conversion tool available", which("magick") is not None)
```

**Apply** · Specify the image version, patch owner, startup service, least-privilege storage access and expected native binaries. Test replacing a disposable instance against a fixed conversion input. Compare output and cost before choosing instance size.

## AWS S3

<!-- entry: aws-s3 -->

**Setup** · Use Python’s built-in mock. The fixture checks the parameters for a short-lived object download without contacting AWS or generating real signed links.

```sh
python export_url.py
```

**File** · `export_url.py`

```python
from unittest.mock import Mock

def download(client, viewer, export):
    if not viewer or export["owner"] != viewer or export["state"] != "ready":
        return None
    return client.generate_presigned_url(
        "get_object",
        Params={"Bucket": "example-private", "Key": f"exports/{export['job']}.csv"},
        ExpiresIn=120)

client = Mock()
record = {"owner": "a", "job": 7, "state": "ready"}
assert download(client, "b", record) is None
assert download(client, "a", {**record, "state": "pending"}) is None
client.generate_presigned_url.assert_not_called()
download(client, "a", record)
client.generate_presigned_url.assert_called_once()
```

**Apply** · Fetch ownership, object key and completion state from trusted records. Use the application’s scoped S3 client. Treat signed URLs as temporary bearer access, exclude them from logs and test expiry with isolated data.

## VPC

<!-- entry: vpc -->

**Setup** · Use Python to validate the intended traffic matrix offline. These illustrative paths do not inspect any actual network.

```sh
python paths.py
```

**File** · `paths.py`

```python
allowed = {
    ("internet", "balancer", 443),
    ("balancer", "app", 8080),
    ("app", "database", 5432),
}
required = {("app", "database", 5432), ("balancer", "app", 8080)}
forbidden = {("internet", "database", 5432), ("internet", "app", 8080),
             ("balancer", "database", 5432)}
assert required <= allowed
assert allowed.isdisjoint(forbidden)
```

**Apply** · Map the logical paths to approved subnets, routes and security-group references, including egress and IPv6. Compare the intended matrix with configuration and propose isolated connectivity checks for permitted and denied paths.

## Load balancers

<!-- entry: load-balancers -->

**Setup** · Run Node.js with a simulated target registry. No network or routing settings are changed.

```sh
node drain.mjs
```

**File** · `drain.mjs`

```js
import assert from 'node:assert/strict'

const old = { name: 'old', ready: true, draining: false, active: 1 }
const next = { name: 'next', ready: false, draining: false, active: 0 }
const targets = [old, next]
const eligible = () => targets.filter(t => t.ready && !t.draining)
assert.deepEqual(eligible(), [old])
next.ready = true
old.draining = true
assert.deepEqual(eligible(), [next])
assert.equal(old.active, 1)
old.active -= 1
assert.equal(old.active, 0)
```

**Apply** · Keep the old target active until a replacement passes checks. Route new traffic only to ready instances, drain existing transfers up to a defined deadline and rehearse a failed candidate in an isolated rollout.

## NGINX

<!-- entry: nginx -->

**Setup** · For a local POSIX or WSL installation, save this standalone configuration in a writable scratch directory. Validate it without reloading any running service.

```sh
nginx -t -p "$PWD/" -c nginx.conf
```

**File** · `nginx.conf`

```nginx
error_log stderr;
pid nginx-fixture.pid;
events {}
http {
  access_log off;
  types { text/html html; text/css css; application/javascript js; }
  server {
    listen 127.0.0.1:8080;
    root dist;
    location /assets/ { try_files $uri =404; }
    location /api/ { proxy_pass http://127.0.0.1:9000; }
    location /api/feed {
      proxy_pass http://127.0.0.1:9000;
      proxy_http_version 1.1;
      proxy_buffering off;
    }
    location / { try_files $uri $uri/ /index.html; }
  }
}
```

**Apply** · Use the standard MIME table in a full deployment, configure trusted proxy headers and bound upstream waits. Validate that missing API routes keep their status, missing assets return 404 and the feed sends its first chunk promptly.

## Netlify

<!-- entry: netlify -->

**Setup** · Use a Vite project with npm test and npm run build scripts. Place netlify.toml in its root. These commands verify the build locally before enabling Git integration.

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

**File** · `netlify.toml`

```toml
[build]
  command = "npm test && npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"

[context.deploy-preview.environment]
  VITE_DATA_MODE = "sample"
```

**Apply** · Link the intended repository and select the production branch. If previews are enabled, make the client consume sample mode and isolate it from production data. Treat every VITE variable as public. Check a direct link and refresh on the preview.

## Render

<!-- entry: render -->

**Setup** · Use a Python web project with pinned requirements, a WSGI app, a worker entry point and a shared queue. Parse this blueprint locally before considering a deployment.

```sh
python -m pip install PyYAML
python -c "import yaml; print([s['name'] for s in yaml.safe_load(open('render.yaml'))['services']])"
```

**File** · `render.yaml`

```yaml
services:
  - type: web
    name: handbook-report-api
    runtime: python
    buildCommand: pip install -r requirements.txt
    startCommand: gunicorn app:app --bind 0.0.0.0:$PORT
    healthCheckPath: /ready
    envVars:
      - key: QUEUE_URL
        sync: false
  - type: worker
    name: handbook-report-worker
    runtime: python
    buildCommand: pip install -r requirements.txt
    startCommand: python worker.py
    envVars:
      - key: QUEUE_URL
        sync: false
```

**Apply** · Review pricing and required service types before provisioning. Supply the same approved queue configuration to both processes through host settings. Persist job state and outputs outside the filesystem. Verify retries after an isolated restart.
