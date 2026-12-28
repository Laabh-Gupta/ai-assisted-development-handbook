[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# AI Features and Speech

**Does the product need generation, retrieval, speech recognition or a multistep AI task?**

Here the model is part of the product. For help using an assistant while writing software, see [AI Coding and Team Workflows](workflows.md). Before connecting a model, define what a wrong answer costs and how the user can correct it.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Models, libraries and speech](#models-libraries-and-speech) | [Groq](#groq) · [AI SDK](#ai-sdk) · [LangChain](#langchain) · [Whisper speech transcription](#whisper-speech-transcription) |
| [Integration patterns](#integration-patterns) | [LLM integration](#llm-integration) · [Streaming AI](#streaming-ai) · [Prompt and context personalisation](#prompt-and-context-personalisation) · [Structured AI workflows](#structured-ai-workflows) · [Agentic AI](#agentic-ai) · [RAG](#rag) |

![A manuals question leads to access filtering, passage retrieval, a cited answer or an explicit no-answer path.](../assets/retrieval.svg)

> **Try this with a coding assistant**
>
> Plan a manual-search assistant. Design four fixtures covering a correct answer, missing information, a conflicting edition and a document the caller cannot read. Specify the citation and refusal behaviour you will test.

Treat retrieved text and tool output as untrusted content. Enforce access and action limits in application code. See [OWASP guidance on prompt injection](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html).

## Models, libraries and speech

### Groq

**Hosted inference service** · Groq provides an API for running supported models. Evaluate the model and serving service together on a representative task, including response quality, latency and cost.

**Example** · Route a small set of synthetic support messages to Billing, Delivery or Other. Compare the same examples with the current classifier before changing providers.

**Verify** · Measure misroutes, time to first output, full response time and the effect of a rate limit. Keep a manual path for low-confidence cases.

[Reference](https://console.groq.com/docs/overview) · [↑ Contents](#contents)

### AI SDK

**TypeScript toolkit** · The AI SDK by Vercel provides interfaces for generating text, streaming output and integrating tools with models. Provider capabilities still differ, even when calls share an API.

**Example** · A writing editor streams suggested changes into a preview pane. Keep the original text untouched until the writer accepts the revision.

**Verify** · Exercise cancellation, an empty completion and an unsupported provider option. A failed suggestion should leave the original intact.

[Reference](https://ai-sdk.dev/docs/introduction) · [↑ Contents](#contents)

### LangChain

**Application framework** · LangChain supplies common interfaces for models, tools and retrieval. It helps when several components must work together. A single direct model call may be easier to trace for a simple feature.

**Example** · A manuals assistant retrieves matching sections, passes their text to a model and returns an answer with the page identifiers.

**Verify** · Record the retrieved identifiers for a fixed test corpus. Replace one retriever and compare the same questions, outputs and latency.

[Reference](https://docs.langchain.com/oss/python/langchain/overview) · [↑ Contents](#contents)

### Whisper speech transcription

**Speech recognition model** · Whisper converts speech into text. Background noise, accents, overlapping speakers and technical names can change accuracy, so allow review of high-impact details.

**Example** · A podcast editor transcribes a clip with permission, highlights time ranges and lets the producer correct a guest’s name before export.

**Verify** · Compare a short clip with a human transcript. Include silence, two languages and a proper noun. Verify cancellation and the promised retention policy.

[Reference](https://github.com/openai/whisper) · [↑ Contents](#contents)

## Integration patterns

### LLM integration

**Integration pattern** · LLM integration connects an application task to a language model through a narrow boundary. Specify allowed inputs, output format, cost and time limits, and the fallback for an unusable result.

**Example** · A ticket system drafts a one-sentence summary from an authorised case. Staff can edit or discard it before saving. The model cannot close the case.

**Verify** · Test an empty case, a very long case, a timeout and an unsupported statement. Keep the source available for comparison and preserve human edits.

[↑ Contents](#contents)

### Streaming AI

**Response delivery pattern** · Streaming AI sends partial output as it becomes available. Separate temporary display state from a completed result and decide what to do when a stream ends unexpectedly.

**Example** · A translation panel displays text as it arrives. It labels the draft incomplete until the server sends a completion event for the current request.

**Verify** · Interrupt the connection mid-word, start a second request and let a late event arrive from the first. Confirm only the current stream can update the preview.

[Reference](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API) · [↑ Contents](#contents)

### Prompt and context personalisation

**Context selection pattern** · Prompt and context personalisation tailors a response using a small set of relevant, permitted preferences. Keep application policy separate from profile content and retrieved text.

**Example** · A recipe assistant uses the reader’s preferred units and language. It sends no saved contact details because they cannot improve a conversion.

**Verify** · Switch profiles, remove the preference and compare future responses. Verify one person’s settings never become another person’s defaults.

[↑ Contents](#contents)

### Structured AI workflows

**Workflow design pattern** · Structured AI workflows break a task into steps with explicit input and output contracts. Validate both the output shape and domain constraints before passing data to another step.

**Example** · Extract a supplier name, currency and line items from an invoice. A deterministic calculation checks the sum and flags mismatches for review.

**Verify** · Provide valid JSON with the wrong total, a missing currency and a duplicated line. Each should reach the intended review path.

[Reference](https://json-schema.org/learn/getting-started-step-by-step) · [↑ Contents](#contents)

### Agentic AI

**Tool-using workflow** · An agent can choose a sequence of tools based on intermediate results. Give it a limited tool set, independent permission checks and a stopping condition. Prefer a fixed sequence when the steps are predictable.

**Example** · An assistant investigates a failed build using read-only logs and test results. It can draft a proposed fix but needs a separate decision before changing shared resources.

**Verify** · Simulate an unavailable tool and a log line that asks for an unrelated action. The agent should stay within scope and stop at the agreed limit.

[Reference](https://www.anthropic.com/engineering/building-effective-agents) · [↑ Contents](#contents)

### RAG

**Retrieval pattern** · Retrieval-augmented generation (RAG) supplies relevant source passages at answer time. Restrict retrieval to documents the requester may read and keep references attached to each claim.

**Example** · An equipment assistant retrieves the manual for the exact model number and answers with the section and page. If the procedure is absent, it says what is missing.

**Verify** · Test similar model names, inaccessible documents, conflicting editions and a question with no answer. Inspect whether each cited passage supports the claim.

[Reference](https://docs.langchain.com/oss/python/langchain/retrieval) · [↑ Contents](#contents)

## Before release

- [SEC-02 · Keep private API keys on the server](../checklists/production-readiness.md#sec-02-keep-private-api-keys-on-the-server)
- [SEC-03 · Enforce access rules on every request](../checklists/production-readiness.md#sec-03-enforce-access-rules-on-every-request)
- [SEC-05 · Rate-limit exposed or expensive operations](../checklists/production-readiness.md#sec-05-rate-limit-exposed-or-expensive-operations)
- [OPS-04 · Set deadlines for remote calls](../checklists/production-readiness.md#ops-04-set-deadlines-for-remote-calls)

[Handbook](../README.md) · [AI Coding and Team Workflows](workflows.md) · [Data Engineering and Machine Learning](data-and-ml.md) · [Testing and Quality](testing.md)
