[Handbook](../README.md) · [All starters](README.md)

# AI & Data Science

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## Groq

<!-- entry: groq -->

**Setup** · Use a Python virtual environment. A mock transport serves a fixed Groq response. No live API key or model request is required.

```sh
python -m pip install groq httpx
python classify.py
```

**File** · `classify.py`

```python
import httpx
from groq import Groq

def reply(request):
    return httpx.Response(200, json={
        "id": "fixture", "created": 1, "model": "fixture", "object": "chat.completion",
        "choices": [{"index": 0, "finish_reason": "stop",
                     "message": {"role": "assistant", "content": "Billing"}}]})

transport = httpx.MockTransport(reply)
with httpx.Client(transport=transport) as http:
    client = Groq(api_key="local-fixture", http_client=http)
    result = client.chat.completions.create(model="fixture", messages=[
        {"role": "system", "content": "Return one label. Billing, Delivery or Other."},
        {"role": "user", "content": "Please explain my invoice."}
    ])
    label = result.choices[0].message.content
    print(label if label in {"Billing", "Delivery", "Other"} else "Manual review")
```

**Apply** · Keep credentials server-side, select an available model from project configuration and compare labelled fixtures against the baseline. The mock checks wiring only. Include unknown labels, rate limits and a review path.

## AI SDK

<!-- entry: ai-sdk -->

**Setup** · Use a server-side TypeScript project. Supply the existing provider’s language model or a test model. The example exports a function and makes no call on import.

```sh
npm install ai
npx tsc --noEmit
```

**File** · `suggest.ts`

```ts
import { streamText, type LanguageModel } from 'ai'

export async function suggest(
  model: LanguageModel, original: string, signal: AbortSignal,
  preview: (text: string) => void
) {
  const result = streamText({
    model, abortSignal: signal,
    system: 'Shorten this draft while preserving its facts.',
    prompt: original
  })
  let draft = ''
  for await (const part of result.textStream) {
    if (signal.aborted) return null
    draft += part
    preview(draft)
  }
  return signal.aborted || !draft.trim() ? null : draft
}
```

**Apply** · Bridge the preview to the client using the existing streaming transport. Handle stream errors and cancellation in the caller. Commit an accepted draft only when the request and original document version still match.

## LangChain

<!-- entry: langchain -->

**Setup** · Use Python and langchain-core. The runnable uses an in-memory index and an injected answer function. No model access is needed.

```sh
python -m pip install langchain-core
python manuals.py
```

**File** · `manuals.py`

```python
from langchain_core.documents import Document
from langchain_core.runnables import RunnableLambda

pages = [Document(page_content="The tray holds 50 sheets.", metadata={"page": 8}),
         Document(page_content="Reset the display.", metadata={"page": 12})]

def retrieve(term):
    return [p for p in pages if term.casefold() in p.page_content.casefold()]

def answer(docs):
    return [{"quote": d.page_content, "page": d.metadata["page"]} for d in docs]

chain = RunnableLambda(retrieve) | RunnableLambda(answer)
assert chain.invoke("tray") == [{"quote": "The tray holds 50 sheets.", "page": 8}]
assert chain.invoke("missing") == []
```

**Apply** · Filter pages by access before retrieval. Replace one stage at a time, keep page IDs through synthesis and collect latency, retrieved IDs and citation support on a fixed question set.

## Whisper speech transcription

<!-- entry: whisper-speech-transcription -->

**Setup** · Use Python in an isolated environment with FFmpeg on the system path. Supply a consented short local clip. The first run downloads model weights unless already cached.

```sh
ffmpeg -version
python -m pip install openai-whisper
python captions.py
```

**File** · `captions.py`

```python
from pathlib import Path
import whisper

clip = Path("approved-demo.wav")
if not clip.is_file():
    raise SystemExit("Provide a local clip you may transcribe.")
model = whisper.load_model("base", device="cpu")
result = model.transcribe(str(clip), fp16=False, verbose=None)
for segment in result["segments"]:
    start, end = segment["start"], segment["end"]
    print(f"{start:.1f}–{end:.1f}  {segment['text'].strip()}")
```

**Apply** · Keep audio and transcripts local unless permission covers a transfer. Preserve segment timing through edits, mark uncertain names and compare against a short human transcript before export. Specify cancellation and deletion behaviour.

## LLM integration

<!-- entry: llm-integration -->

**Setup** · Run with Node.js using an injected draft function. The fixture never writes back to a ticket.

```sh
node draft.mjs
```

**File** · `draft.mjs`

```js
import assert from 'node:assert/strict'

async function propose(text, generate) {
  if (!text.trim() || text.length > 2000) return { state: 'review' }
  try {
    const draft = await generate(text, AbortSignal.timeout(1500))
    if (!draft?.trim()) return { state: 'review' }
    return { state: 'draft', text: draft.trim() }
  } catch {
    return { state: 'unavailable' }
  }
}
const draft = await propose('Screen flickers.', async () => 'Display issue reported.')
assert.equal(draft.state, 'draft')
assert.equal((await propose('', async () => 'unused')).state, 'review')
```

**Apply** · Authorize the case before extracting text. Use a measured input limit and a provider adapter that honors cancellation. Keep source, candidate and human edits separate. Require explicit approval to save.

## Streaming AI

<!-- entry: streaming-ai -->

**Setup** · Use Node.js to test a small stream reducer. Each request has an ID and receives an explicit completion event.

```sh
node translation.mjs
```

**File** · `translation.mjs`

```js
import assert from 'node:assert/strict'

function update(state, event) {
  if (state.id !== event.id || state.status !== 'streaming') return state
  if (event.type === 'done') return { ...state, status: 'complete' }
  if (event.type === 'error') return { ...state, status: 'incomplete' }
  if (event.type === 'delta') return { ...state, text: state.text + event.text }
  return state
}
const initial = { id: 2, status: 'streaming', text: '' }
const final = [
  { id: 2, type: 'delta', text: 'Hola' },
  { id: 1, type: 'delta', text: 'stale' },
  { id: 2, type: 'error' },
  { id: 2, type: 'done' }
].reduce(update, initial)
assert.deepEqual(final, { id: 2, status: 'incomplete', text: 'Hola' })
```

**Apply** · Decode chunk boundaries correctly, bind each request to a fresh ID and stop the previous reader. Treat early disconnect as incomplete. Update status accessibly and keep retry separate from acceptance.

## Prompt and context personalisation

<!-- entry: prompt-and-context-personalisation -->

**Setup** · Run with Node.js. Only the two approved preferences may reach the returned object.

```sh
node preferences.mjs
```

**File** · `preferences.mjs`

```js
import assert from 'node:assert/strict'

function preferences(profile) {
  const safe = {}
  if (['metric', 'US'].includes(profile?.units)) safe.units = profile.units
  if (['en', 'es', 'hi'].includes(profile?.language)) safe.language = profile.language
  return safe
}
const a = { units: 'metric', language: 'hi', contact: 'fixture' }
assert.deepEqual(preferences(a), { units: 'metric', language: 'hi' })
assert.deepEqual(preferences({ language: 'es' }), { language: 'es' })
assert.deepEqual(preferences(null), {})
```

**Apply** · Load the current reader’s preferences only after the feature is enabled. Use an allowlist and clear derived context on profile change. Verify outgoing requests after consent is withdrawn.

## Structured AI workflows

<!-- entry: structured-ai-workflows -->

**Setup** · Run this deterministic check with Python on a parsed JSON fixture. Keep the provider response separate from the accounting record.

```sh
python invoice_check.py
```

**File** · `invoice_check.py`

```python
def classify(doc):
    if not isinstance(doc, dict) or doc.get("currency") not in ("USD", "EUR"):
        return "review"
    if not isinstance(doc.get("supplier"), str) or not doc["supplier"].strip():
        return "review"
    lines = doc.get("lines")
    if not isinstance(lines, list) or not lines or type(doc.get("total")) is not int:
        return "review"
    seen, total = set(), 0
    for row in lines:
        if not isinstance(row, dict) or not isinstance(row.get("id"), str):
            return "review"
        if not row["id"] or row["id"] in seen or type(row.get("cents")) is not int:
            return "review"
        seen.add(row["id"])
        total += row["cents"]
    return "matched" if total == doc["total"] else "review"

doc = {"currency": "EUR", "supplier": "Ink", "lines": [{"id": "a", "cents": 80}], "total": 80}
assert classify(doc) == "matched"
assert classify({**doc, "total": 90}) == "review"
assert classify({**doc, "lines": doc["lines"] * 2}) == "review"
```

**Apply** · Validate the response against the agreed schema before running business checks. Model rounding, tax, credits and allowed currencies explicitly. Send disagreements to human review without automatically posting an invoice.

## Agentic AI

<!-- entry: agentic-ai -->

**Setup** · Use Python to rehearse a read-only build investigation. The fixture exposes no command runner, network access or write tools.

```sh
python inspect_build.py
```

**File** · `inspect_build.py`

```python
def investigate(plan, budget=2):
    sources = {"tests": "1 failing date assertion",
               "logs": "Timezone differs from the fixture"}
    evidence = []
    for name in plan[:budget]:
        if name not in sources:
            return "needs review", evidence
        evidence.append((name, sources[name]))
    return "draft only", evidence

status, evidence = investigate(["tests", "logs", "publish"])
assert status == "draft only" and len(evidence) == 2
assert investigate(["unavailable"])[0] == "needs review"
```

**Apply** · Declare the allowed tools and step budget on the host. Treat tool output as untrusted evidence. Stop when inputs are missing and present an evidence-backed patch proposal before any shared change.

## RAG

<!-- entry: rag -->

**Setup** · Use Python with a tiny synthetic manual. The retriever requires an exact model and approved edition before matching text.

```sh
python retrieval.py
```

**File** · `retrieval.py`

```python
pages = [
    ("X1", 2, 4, "Use tray A."),
    ("X10", 2, 7, "Use tray B."),
    ("X1", 1, 3, "Use tray C."),
]
def lookup(model, edition, term, allowed):
    return [(p, text) for m, v, p, text in pages
            if (m, v) in allowed and m == model and v == edition
            and term.casefold() in text.casefold()]

scope = {("X1", 2)}
assert lookup("X1", 2, "tray", scope) == [(4, "Use tray A.")]
assert not lookup("X10", 2, "tray", scope)
assert not lookup("X1", 2, "lamp", scope)
```

**Apply** · Apply access and version filters before ranking. Pass only approved snippets with page identifiers to synthesis. If evidence is missing or conflicts, return a clear limitation. Test citation fidelity separately from retrieval recall.

## OpenCV

<!-- entry: opencv -->

**Setup** · Use Python and headless OpenCV. The fixture draws an artificial page in memory and rectifies a known set of corners.

```sh
python -m pip install opencv-python-headless numpy
python scan.py
```

**File** · `scan.py`

```python
import cv2
import numpy as np

photo = np.zeros((320, 260), dtype=np.uint8)
corners = np.float32([[30, 30], [215, 48], [236, 280], [20, 292]])
cv2.fillConvexPoly(photo, corners.astype(np.int32), 255)
edges = cv2.Canny(photo, 50, 130)
contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
assert contours and cv2.contourArea(max(contours, key=cv2.contourArea)) > 20000
target = np.float32([[0, 0], [199, 0], [199, 259], [0, 259]])
mapping = cv2.getPerspectiveTransform(corners, target)
preview = cv2.warpPerspective(photo, mapping, (200, 260))
assert preview.shape == (260, 200) and preview[130, 100] == 255
```

**Apply** · For real inputs rank plausible quadrilaterals and order their corners consistently. Ask the user to adjust handles if confidence is low. Keep the source file unchanged.

## scikit-learn

<!-- entry: scikit-learn -->

**Setup** · Use Python in a virtual environment. The tiny fixture checks incident separation and pipeline order. It cannot establish real model quality.

```sh
python -m pip install scikit-learn
python trades.py
```

**File** · `trades.py`

```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.dummy import DummyClassifier

rows = [(1, "leaking tap", "plumber"), (1, "tap fault", "plumber"),
        (2, "light fault", "electrician"), (3, "dripping pipe", "plumber"),
        (4, "light switch", "electrician"), (5, "leaking pipe", "plumber"),
        (6, "broken switch", "electrician")]
train = [r for r in rows if r[0] < 5]
test = [r for r in rows if r[0] >= 5]
assert set(r[0] for r in train).isdisjoint(r[0] for r in test)
_, x, y = zip(*train)
_, xt, yt = zip(*test)
for model in (DummyClassifier(strategy="most_frequent"),
              make_pipeline(TfidfVectorizer(), LogisticRegression())):
    model.fit(x, y)
    print(type(model).__name__, model.score(xt, yt))
```

**Apply** · Split by incident before learning any vocabulary or transformation. Repeat with enough examples per trade, report per-class failures and compare with the simple baseline.

## PyTorch

<!-- entry: pytorch -->

**Setup** · Use a virtual environment with a supported PyTorch build for your device. This small CPU example checks a classifier head on synthetic feature vectors.

```sh
python -m pip install torch
python head_check.py
```

**File** · `head_check.py`

```python
import io
import torch
from torch import nn

torch.manual_seed(7)
head = nn.Linear(4, 2)
features = torch.tensor([[1., 0., 0., 1.], [0., 1., 1., 0.]])
labels = torch.tensor([0, 1])
optimizer = torch.optim.SGD(head.parameters(), lr=0.05)
optimizer.zero_grad()
loss = nn.CrossEntropyLoss()(head(features), labels)
loss.backward()
optimizer.step()

buffer = io.BytesIO()
torch.save(head.state_dict(), buffer)
buffer.seek(0)
restored = nn.Linear(4, 2)
restored.load_state_dict(torch.load(buffer, weights_only=True))
head.eval()
restored.eval()
with torch.inference_mode():
    torch.testing.assert_close(head(features), restored(features))
```

**Apply** · Use features from an approved image encoder, split by physical object and preserve the preprocessing and class order. Check a saved model in a fresh process and compare latency and class-level performance.

## TensorFlow

<!-- entry: tensorflow -->

**Setup** · Use a supported Python virtual environment. This smoke test uses synthetic weather and calendar values, then checks a Keras round trip in a temporary directory.

```sh
python -m pip install tensorflow
python hires.py
```

**File** · `hires.py`

```python
from tempfile import TemporaryDirectory
from pathlib import Path
import numpy as np
import tensorflow as tf

tf.keras.utils.set_random_seed(7)
days = np.arange(28, dtype=np.float32)
x = np.column_stack([days / 28, days % 7 == 0]).astype("float32")
y = 20 + 3 * x[:, 0] + 5 * x[:, 1]
model = tf.keras.Sequential([tf.keras.Input(shape=(2,)), tf.keras.layers.Dense(1)])
model.compile(optimizer="adam", loss="mae")
model.fit(x[:21], y[:21], epochs=2, shuffle=False, verbose=0)
pred = model(x[21:], training=False).numpy().ravel()
with TemporaryDirectory() as tmp:
    path = Path(tmp) / "hires.keras"
    model.save(path)
    restored = tf.keras.models.load_model(path, compile=False)
    np.testing.assert_allclose(pred, restored(x[21:]).numpy().ravel(), atol=1e-5)
print("Model MAE", np.mean(abs(pred-y[21:])), "Weekly MAE", np.mean(abs(y[14:21]-y[21:])))
```

**Apply** · Use only information available at prediction time. Keep a chronological holdout, compare against same-day-last-week demand and reject deployment if the model adds no measured benefit.

## MLflow

<!-- entry: mlflow -->

**Setup** · Use a Python virtual environment and the full MLflow package. The example starts a local tracking database inside a new scratch directory.

```sh
python -m pip install mlflow
python compare_runs.py
```

**File** · `compare_runs.py`

```python
from pathlib import Path
from tempfile import mkdtemp
import mlflow

folder = Path(mkdtemp())
mlflow.set_tracking_uri("sqlite:///" + (folder / "tracking.db").as_posix())
experiment = mlflow.create_experiment("fixture", artifact_location=folder.as_uri())
truth = [12, 20, 17]
for name, predictions in {"weekly": [10, 20, 15], "linear": [12, 19, 18]}.items():
    with mlflow.start_run(experiment_id=experiment, run_name=name):
        mlflow.log_params({"snapshot": "fixture-v1", "window": "2026-02-01/03",
                           "features": "weekday,holiday", "method": name})
        error = sum(abs(a-b) for a,b in zip(truth, predictions)) / len(truth)
        mlflow.log_metric("mae", error)
        mlflow.log_dict({"actual": truth, "predicted": predictions}, "fixture.json")
print("Local run directory", folder)
```

**Apply** · Log a reproducible environment, source revision and model artifacts for an approved dataset. Use a single evaluation window and compare run IDs, metrics and error slices before choosing a model.

## DVC

<!-- entry: dvc -->

**Setup** · Use a disposable Git and DVC checkout with a synthetic labels.csv containing a header and sample rows. Save this stage as dvc.yaml. No remote is required.

```sh
python -m pip install dvc
dvc init
dvc add labels.csv
dvc repro
dvc status
```

**File** · `dvc.yaml`

```yaml
stages:
  count_labels:
    cmd: >-
      python -c "import csv, pathlib;
      rows=list(csv.DictReader(open('labels.csv', encoding='utf-8')));
      pathlib.Path('rows.txt').write_text(str(len(rows)))"
    deps:
      - labels.csv
    outs:
      - rows.txt
```

**Apply** · For an existing DVC project skip initialization and merge this stage. Check Git’s staged list for metadata only. Document the approved data remote and verify a clean checkout reproduces the exact snapshot.

## KServe

<!-- entry: kserve -->

**Setup** · Use Python and the local Kubernetes CLI. Inspect the sample V2 inference request and your installed client version without changing a cluster. The model must accept this input signature.

```sh
kubectl version --client
python -m json.tool request.json
```

**File** · `request.json`

```json
{
  "id": "fixture-7",
  "inputs": [
    {
      "name": "pixels",
      "shape": [1, 1, 2, 2],
      "datatype": "FP32",
      "data": [0.0, 0.25, 0.75, 1.0]
    }
  ]
}
```

**Apply** · Check the deployed runtime’s supported protocol and actual tensor names. Compare the same fixture with both versions in an isolated test. Record cold starts and failures and verify routing support before considering a canary.

## Model deployment and monitoring

<!-- entry: model-deployment-and-monitoring -->

**Setup** · Use Python on delayed synthetic arrival data. A missing delivery time must remain visible in coverage even when an error cannot be calculated.

```sh
python monitor.py
```

**File** · `monitor.py`

```python
from collections import defaultdict
rows = [("v1", "N", "A1", 30, 35), ("v2", "N", None, 20, None),
        ("v2", "S", "B2", 25, 31)]
groups = defaultdict(list)
for version, route, postal, estimate, actual in rows:
    groups[version, route].append((postal, estimate, actual))
for key, batch in groups.items():
    missing = sum(not postal for postal, _, _ in batch)
    errors = [abs(p-a) for _, p, a in batch if a is not None]
    print(key, {"missing_postcodes": missing, "labelled": len(errors),
                "total": len(batch), "mae": sum(errors)/len(errors) if errors else None})
```

**Apply** · Monitor missing inputs immediately and compute prediction error only for mature outcomes. Use versioned joins and bounded route labels. Alert separately on late truth data, quality drops and low sample counts.

## AWS SageMaker

<!-- entry: aws-sagemaker -->

**Setup** · Use AWS CLI v2 to inspect the local batch transform request skeleton. The commands generate a template and check the fixture JSON locally. Neither submits a job.

```sh
aws sagemaker create-transform-job --generate-cli-skeleton input
python -m json.tool batch.json
```

**File** · `batch.json`

```json
{
  "TransformJobName": "inventory-20260412-v3",
  "ModelName": "inventory-v3",
  "TransformInput": {
    "DataSource": { "S3DataSource": {
      "S3DataType": "S3Prefix",
      "S3Uri": "s3://example-input/inventory/2026-04-12/"
    }},
    "ContentType": "text/csv",
    "SplitType": "Line"
  },
  "TransformOutput": { "S3OutputPath": "s3://example-output/staging/2026-04-12-v3/" },
  "TransformResources": { "InstanceType": "ml.m5.large", "InstanceCount": 1 }
}
```

**Apply** · Use approved model and storage identifiers only in a reviewed plan. Require one forecast per product, a completion deadline and an atomic promotion step. Keep the previous complete run available. Estimate cost without provisioning.
