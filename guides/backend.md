[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Backend and APIs

**How should a service accept requests, organise its logic and return results?**

Define a request and its observable outcome before selecting a runtime or framework. Check what a repeated, delayed or unauthorised request can change.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Architecture and interfaces](#architecture-and-interfaces) | [MVC architecture](#mvc-architecture) · [REST APIs](#rest-apis) |
| [Runtimes, frameworks and servers](#runtimes-frameworks-and-servers) | [Node.js](#nodejs) · [Fastify](#fastify) · [Express.js](#expressjs) · [FastAPI](#fastapi) · [Uvicorn](#uvicorn) · [Spring Boot](#spring-boot) · [Gunicorn](#gunicorn) |

![A request passes through validation, an access check and a transaction before returning a result.](../assets/boundaries.svg)

> **Try this with a coding assistant**
>
> Draft the API contract for a paginated order history. Specify sorting, maximum page size, an invalid cursor response and a test for two customers with different access. Keep the existing stack.

## Architecture and interfaces

### MVC architecture

**Architecture pattern** · Model–view–controller separates domain rules, presentation and request coordination. Put a business rule where every entry point can reuse it.

**Example** · A library system checks renewal eligibility in its domain model. A controller handles the request and a view explains the new due date or refusal.

**Verify** · Exercise the renewal rule without a browser, then test the same refusal through the web flow. Both paths should agree on the reason.

[Reference](https://developer.mozilla.org/en-US/docs/Glossary/MVC) · [↑ Contents](#contents)

### REST APIs

**API design approach** · REST organises an interface around resources and standard HTTP semantics. Define identifiers, status codes, list ordering, pagination and error shapes as part of the contract.

**Example** · A ticket list accepts an opaque cursor and a bounded page size. The response includes a next cursor when more results exist. The detail endpoint returns one ticket.

**Verify** · Page through records with identical timestamps using a unique tie-breaker. Verify a malformed cursor produces a documented error and cannot expose another workspace’s data.

[Reference](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design) · [↑ Contents](#contents)

## Runtimes, frameworks and servers

### Node.js

**JavaScript runtime** · Node.js handles asynchronous I/O on an event loop. Long synchronous computation delays unrelated requests, so move heavy CPU work to a worker when measurement justifies it.

**Example** · A document service streams uploads to storage and returns a job ID for thumbnail generation. A separate worker performs the conversion.

**Verify** · Upload a large file while polling a lightweight status endpoint. Compare response times and confirm a cancelled upload releases its resources.

[Reference](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) · [↑ Contents](#contents)

### Fastify

**Node.js framework** · Fastify groups routes and plugins and supports schemas for validation and response serialisation. Explicit response schemas can narrow the fields an endpoint returns.

**Example** · A public author endpoint returns only a display name and biography. Validate the path parameter and provide a schema for missing authors.

**Verify** · Use a response fixture that also contains an internal note. Confirm the public response excludes it, and separately test access rules for unpublished authors.

[Reference](https://fastify.dev/docs/latest/) · [↑ Contents](#contents)

### Express.js

**Node.js framework** · Express.js connects requests to handlers through ordered middleware. Keep parsing, authentication, route-specific permissions and error handling explicit so their order is easy to review.

**Example** · A team workspace parses JSON with a size limit, identifies the caller, verifies membership and creates a note. A final error handler formats failures.

**Verify** · Send a malformed request, a request from a non-member and a valid request. Only the valid one should create a row, and each should produce one response.

[Reference](https://expressjs.com/) · [↑ Contents](#contents)

### FastAPI

**Python API framework** · FastAPI uses Python types and models to describe inputs, outputs and an OpenAPI contract. Validation handles structure, while business logic decides whether a valid operation is allowed.

**Example** · Accept a reservation with a start and end time. Validate their types, require the end to follow the start and check capacity inside the booking transaction.

**Verify** · Check malformed dates, reversed intervals and two requests for the last place. Document the different failure responses in the contract.

[Reference](https://fastapi.tiangolo.com/) · [↑ Contents](#contents)

### Uvicorn

**ASGI server** · Uvicorn connects network traffic to Python applications using the ASGI interface. It can serve asynchronous HTTP endpoints and WebSocket connections when the application supports them.

**Example** · Run an event dashboard with a normal status route and a live feed. Release each feed subscription when its client disconnects.

**Verify** · Reconnect repeatedly and watch the number of active subscriptions. Test a graceful restart with a slow request and a connected viewer.

[Reference](https://github.com/Kludex/uvicorn) · [↑ Contents](#contents)

### Spring Boot

**Java application framework** · Spring Boot combines Spring configuration, dependency management and application startup conventions. It suits services whose teams want established patterns for configuration, web handlers and persistence.

**Example** · A returns service maps an HTTP request to a service method that applies a return window and records the result in one transaction.

**Verify** · Test the boundary date using a controlled clock. Run an integration test with the target database to confirm a failed operation rolls back.

[Reference](https://docs.spring.io/spring-boot/) · [↑ Contents](#contents)

### Gunicorn

**Python application server** · Gunicorn runs Python web applications with a master process and workers. Worker type, memory use and timeouts influence how much concurrency the service can handle.

**Example** · Deploy a WSGI reporting application with a small worker pool. Queue unusually long report generation so it does not occupy every worker.

**Verify** · Measure memory and response latency while several reports run. Recycle a worker and check that requests recover without losing application state.

[Reference](https://github.com/benoitc/gunicorn) · [↑ Contents](#contents)

## Before release

- [PERF-05 · Paginate growing API results](../checklists/production-readiness.md#perf-05-paginate-growing-api-results)
- [PERF-06 · Remove N+1 database queries](../checklists/production-readiness.md#perf-06-remove-n1-database-queries)
- [SEC-05 · Rate-limit exposed or expensive operations](../checklists/production-readiness.md#sec-05-rate-limit-exposed-or-expensive-operations)
- [SCALE-06 · Make retried writes idempotent](../checklists/production-readiness.md#scale-06-make-retried-writes-idempotent)
- [OPS-04 · Set deadlines for remote calls](../checklists/production-readiness.md#ops-04-set-deadlines-for-remote-calls)

[Handbook](../README.md) · [Authentication and Access Control](identity.md) · [Databases and Caching](databases.md) · [Testing and Quality](testing.md)
