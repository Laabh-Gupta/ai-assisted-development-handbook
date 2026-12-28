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

**Hosted inference service** · Send a task to an AI model hosted by Groq and get a response for your app.

**How it works** · Imagine sorting support messages into Billing, Delivery and Other. Try the same set of made-up questions with each model and compare the right answers, mistakes, cost and wait time. A faster reply helps only if it also sends the customer to the right team.

**Technical detail** · Groq provides an API for running supported models. Evaluate the model and serving service together on a representative task, including response quality, latency and cost.

**Example** · Route a small set of synthetic support messages to Billing, Delivery or Other. Compare the same examples with the current classifier before changing providers.

**Verify** · Measure misroutes, time to first output, full response time and the effect of a rate limit. Keep a manual path for low-confidence cases.

[Reference](https://console.groq.com/docs/overview) · [↑ Contents](#contents)

### AI SDK

**TypeScript toolkit** · Connect an AI model to your app and show what it is doing as a reply arrives.

**How it works** · In a writing app, keep the original paragraph on one side and let a suggested rewrite appear on the other. The SDK handles common tasks such as receiving the text in pieces. You decide when the person can accept the suggestion, discard it or stop a slow reply.

**Technical detail** · The AI SDK by Vercel provides interfaces for generating text, streaming output and integrating tools with models. Provider capabilities still differ, even when calls share an API.

**Example** · A writing editor streams suggested changes into a preview pane. Keep the original text untouched until the writer accepts the revision.

**Verify** · Exercise cancellation, an empty completion and an unsupported provider option. A failed suggestion should leave the original intact.

[Reference](https://ai-sdk.dev/docs/introduction) · [↑ Contents](#contents)

### LangChain

**Application framework** · Connect several steps around an AI model so each step has a clear job.

**How it works** · To answer a question about a machine, first find the right manual, then select a few passages and ask the model to answer using them. Keep the page numbers. If the answer is wrong, you can check whether the wrong passage was chosen or the right passage was misunderstood.

**Technical detail** · LangChain supplies common interfaces for models, tools and retrieval. It helps when several components must work together. A single direct model call may be easier to trace for a simple feature.

**Example** · A manuals assistant retrieves matching sections, passes their text to a model and returns an answer with the page identifiers.

**Verify** · Record the retrieved identifiers for a fixed test corpus. Replace one retriever and compare the same questions, outputs and latency.

[Reference](https://docs.langchain.com/oss/python/langchain/overview) · [↑ Contents](#contents)

### Whisper speech transcription

**Speech recognition model** · Turn a recording into a draft transcript that someone can read and correct.

**How it works** · A podcast producer can jump from a line of text to the matching section of a recording. Names, accents and background sounds can lead to mistakes. Get permission to process the recording, then review the spellings and timing before sharing the transcript.

**Technical detail** · Whisper converts speech into text. Background noise, accents, overlapping speakers and technical names can change accuracy, so allow review of high-impact details.

**Example** · A podcast editor transcribes a clip with permission, highlights time ranges and lets the producer correct a guest’s name before export.

**Verify** · Compare a short clip with a human transcript. Include silence, two languages and a proper noun. Verify cancellation and the promised retention policy.

[Reference](https://github.com/openai/whisper) · [↑ Contents](#contents)

## Integration patterns

### LLM integration

**Integration pattern** · Add a language model to an app for a specific job, such as drafting a short summary.

**How it works** · A support desk might send the model only the part of a ticket needed to prepare a summary. The agent reads the draft next to the original, corrects mistakes and chooses whether to save it. Keep closing a case as a separate action under the agent’s control.

**Technical detail** · LLM integration connects an application task to a language model through a narrow boundary. Specify allowed inputs, output format, cost and time limits, and the fallback for an unusable result.

**Example** · A ticket system drafts a one-sentence summary from an authorised case. Staff can edit or discard it before saving. The model cannot close the case.

**Verify** · Test an empty case, a very long case, a timeout and an unsupported statement. Keep the source available for comparison and preserve human edits.

[↑ Contents](#contents)

### Streaming AI

**Response delivery pattern** · Show a long AI response a little at a time so people can start reading sooner.

**How it works** · The first few words of a translation may appear well before the last sentence. Keep a clear sign that the reply is still arriving. Stop it halfway and the partial text should stay labelled as unfinished. Starting again should keep the old reply out of the new one.

**Technical detail** · Streaming AI sends partial output as it becomes available. Separate temporary display state from a completed result and decide what to do when a stream ends unexpectedly.

**Example** · A translation panel displays text as it arrives. It labels the draft incomplete until the server sends a completion event for the current request.

**Verify** · Interrupt the connection mid-word, start a second request and let a late event arrive from the first. Confirm only the current stream can update the preview.

[Reference](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API) · [↑ Contents](#contents)

### Prompt and context personalisation

**Context selection pattern** · Give an assistant just the preferences that make its answer more useful to this person.

**How it works** · A recipe assistant can use a preferred language and measuring system to write the same recipe in a useful format. An email address adds nothing to a cup-to-millilitre conversion. Let the person see which preferences are used and try the same request with them turned off.

**Technical detail** · Prompt and context personalisation tailors a response using a small set of relevant, permitted preferences. Keep application policy separate from profile content and retrieved text.

**Example** · A recipe assistant uses the reader’s preferred units and language. It sends no saved contact details because they cannot improve a conversion.

**Verify** · Switch profiles, remove the preference and compare future responses. Verify one person’s settings never become another person’s defaults.

[↑ Contents](#contents)

### Structured AI workflows

**Workflow design pattern** · Ask AI for a set of labelled answers so your app can check them one by one.

**How it works** · An invoice needs a supplier name, a currency and item amounts. Ask for those fields in a fixed format. Ordinary code can add up the items and compare the result with the amount due. A difference sends the invoice to a person for review before anything is recorded.

**Technical detail** · Structured AI workflows break a task into steps with explicit input and output contracts. Validate both the output shape and domain constraints before passing data to another step.

**Example** · Extract a supplier name, currency and line items from an invoice. A deterministic calculation checks the sum and flags mismatches for review.

**Verify** · Provide valid JSON with the wrong total, a missing currency and a duplicated line. Each should reach the intended review path.

[Reference](https://json-schema.org/learn/getting-started-step-by-step) · [↑ Contents](#contents)

### Agentic AI

**Tool-using workflow** · Give an assistant a limited set of tools and let it choose the next step towards a goal.

**How it works** · A coding assistant can read a failed test, inspect the matching log and suggest a fix. Set a limit on how much it can do and show what it learned at each step. The person in charge can review the suggestion before any shared file or running service changes.

**Technical detail** · An agent can choose a sequence of tools based on intermediate results. Give it a limited tool set, independent permission checks and a stopping condition. Prefer a fixed sequence when the steps are predictable.

**Example** · An assistant investigates a failed build using read-only logs and test results. It can draft a proposed fix but needs a separate decision before changing shared resources.

**Verify** · Simulate an unavailable tool and a log line that asks for an unrelated action. The agent should stay within scope and stop at the agreed limit.

[Reference](https://www.anthropic.com/engineering/building-effective-agents) · [↑ Contents](#contents)

### RAG

**Retrieval pattern** · Let an AI assistant look up relevant pages before it answers a question.

**How it works** · Imagine asking which battery fits a camera. First narrow the search to the exact model, then find the right manual page. The assistant can quote the relevant fact and link you to its source. If the page says nothing about batteries, the answer should tell you that information is missing.

**Technical detail** · Retrieval-augmented generation (RAG) supplies relevant source passages at answer time. Restrict retrieval to documents the requester may read and keep references attached to each claim.

**Example** · An equipment assistant retrieves the manual for the exact model number and answers with the section and page. If the procedure is absent, it says what is missing.

**Verify** · Test similar model names, inaccessible documents, conflicting editions and a question with no answer. Inspect whether each cited passage supports the claim.

[Reference](https://docs.langchain.com/oss/python/langchain/retrieval) · [↑ Contents](#contents)

## Before release

- [SEC-02 · Keep private API keys on the server](../checklists/production-readiness.md#sec-02-keep-private-api-keys-on-the-server)
- [SEC-03 · Enforce access rules on every request](../checklists/production-readiness.md#sec-03-enforce-access-rules-on-every-request)
- [SEC-05 · Rate-limit exposed or expensive operations](../checklists/production-readiness.md#sec-05-rate-limit-exposed-or-expensive-operations)
- [OPS-04 · Set deadlines for remote calls](../checklists/production-readiness.md#ops-04-set-deadlines-for-remote-calls)

[Handbook](../README.md) · [AI Coding and Team Workflows](workflows.md) · [Data Engineering and Machine Learning](data-and-ml.md) · [Testing and Quality](testing.md)
