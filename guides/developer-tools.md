[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Languages and Developer Tools

**What language, runtime, editor and collaboration tools fit the project?**

Match languages and tools to the codebase, build target and people maintaining it. A reproducible command-line build gives editors and automated checks a shared reference.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Languages](#languages) | [Python](#python) · [Java](#java) · [C](#c) · [C++ programming](#c-programming) · [JavaScript](#javascript) · [TypeScript](#typescript) |
| [Version control and collaboration](#version-control-and-collaboration) | [Git](#git) · [GitHub](#github) |
| [Runtime and editors](#runtime-and-editors) | [Bun](#bun) · [VS Code](#vs-code) · [IntelliJ IDEA](#intellij-idea) |

> **Try this with a coding assistant**
>
> Read the repository manifests and build files. List the actual runtime, package manager, test command and required local services with evidence. Flag missing documentation and avoid changing the lockfile.

## Languages

### Python

**Programming language** · Python is a general-purpose language with libraries for automation, web services and data analysis. Its standard library can handle many small processing jobs without an extra framework.

**Example** · Write a command that reads a CSV export, validates dates and produces accepted rows plus a separate error report with row numbers.

**Verify** · Run fixtures with quoted commas, a blank line, an invalid date and non-ASCII text. Verify that rerunning the command produces the same output.

[Reference](https://docs.python.org/3/tutorial/) · [↑ Contents](#contents)

### Java

**Programming language and runtime ecosystem** · Java provides static typing, managed memory and a large library ecosystem on the JVM. It is a practical choice for teams maintaining long-lived services and domain models.

**Example** · Represent a delivery workflow with states for queued, dispatched, delivered and cancelled. Keep permitted transitions in one domain method.

**Verify** · Test every permitted transition and a few forbidden ones. Reload a previously stored shipment after the next schema change.

[Reference](https://dev.java/learn/) · [↑ Contents](#contents)

### C

**Systems programming language** · C offers direct control over memory and a small runtime footprint. It suits existing native interfaces and devices with tight resource constraints. Buffer sizes and ownership need explicit contracts.

**Example** · A sensor adapter converts a fixed-length temperature record into a typed reading. Document the byte order and units at the function boundary.

**Verify** · Use known example records, an incomplete record and boundary readings. Run compiler warnings and memory checks on the test suite.

[Reference](https://en.cppreference.com/c) · [↑ Contents](#contents)

### C++ programming

**Systems programming language** · C++ combines native execution with abstractions for containers, ownership and resource lifetime. Use it when profiling or integration with a native library justifies the additional build complexity.

**Example** · A desktop image editor uses a native thumbnail generator behind a small interface. Automatic resource management releases image buffers on early return.

**Verify** · Compare output with a reference image and measure the complete call including data transfer. Repeat with cancellation to check resource cleanup.

[Reference](https://en.cppreference.com/cpp) · [↑ Contents](#contents)

### JavaScript

**Programming language** · JavaScript runs in browsers and server runtimes. Its event model handles user actions, asynchronous requests and the arrival of results at different times.

**Example** · A search field sends a request after a short pause. Cancel an older request where possible and check the active request ID before replacing results.

**Verify** · Return responses in reverse order, then clear the search field. The visible list must always correspond to the current input.

[Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) · [↑ Contents](#contents)

### TypeScript

**Typed language** · TypeScript adds static checks to JavaScript. A discriminated union can make valid UI states explicit. Incoming JSON still needs runtime validation at the application boundary.

**Example** · Model a file upload as idle, sending, complete or failed. Only the complete state carries a download URL, while the failed state carries a retry reason.

**Verify** · Add a new state and run the type checker against an exhaustive renderer. Feed invalid server data to the parser and check the recovery path.

[Reference](https://www.typescriptlang.org/docs/handbook/intro.html) · [↑ Contents](#contents)

## Version control and collaboration

### Git

**Version control system** · Git records snapshots and the relationships between changes. Small commits make a decision easier to review, reproduce or reverse without losing unrelated work.

**Example** · Separate a formatting change from a bug fix and its regression test. Explain the user-visible problem in the fix commit.

**Verify** · Inspect the staged diff before committing. In a disposable clone, check that the fix can be reverted without changing formatting unrelated to the bug.

[Reference](https://git-scm.com/book/en/v2) · [↑ Contents](#contents)

### GitHub

**Collaboration platform** · GitHub hosts Git repositories, issues, pull requests and automated checks. A useful review connects the user’s problem to the change and the evidence supporting it.

**Example** · Open a pull request for a redesigned settings page. Include before and after screenshots with synthetic data, keyboard results and a link to the original issue.

**Verify** · Ask a reviewer to reproduce the original issue from the description and verify the change without relying on a private account or local path.

[Reference](https://docs.github.com/en/get-started) · [↑ Contents](#contents)

## Runtime and editors

### Bun

**JavaScript runtime and tooling** · Bun includes a JavaScript runtime, package manager, script runner and test tools. A project can use selected parts while keeping its chosen production runtime explicit.

**Example** · Use Bun to install a workspace and run a frontend build. Keep a documented command for the server runtime the service actually deploys.

**Verify** · Install from the lockfile in a clean checkout and run tests in the target environment. Check native dependencies and runtime-specific APIs.

[Reference](https://bun.sh/docs) · [↑ Contents](#contents)

### VS Code

**Code editor** · Visual Studio Code combines workspace search, debugging, language support and Markdown preview. Shared project settings can reduce setup work when they avoid personal paths and secrets.

**Example** · Define a test task and a launch configuration for an API. Store machine-specific values outside version control.

**Verify** · Open a fresh checkout, run the task and stop at a breakpoint. Verify setup instructions identify every required extension or tool.

[Reference](https://code.visualstudio.com/docs) · [↑ Contents](#contents)

### IntelliJ IDEA

**Integrated development environment** · IntelliJ IDEA provides project-aware navigation, refactoring, debugging and test support, especially for JVM projects. Use its references view to estimate the scope of a change.

**Example** · Rename a Java service method and inspect usages across controllers and tests. Search separately for names stored as strings in configuration.

**Verify** · Run the project’s command-line build as well as the IDE test runner. Look for generated or reflective references the refactoring could miss.

[Reference](https://www.jetbrains.com/help/idea/getting-started.html) · [↑ Contents](#contents)

## Before release

- [SEC-02 · Keep private API keys on the server](../checklists/production-readiness.md#sec-02-keep-private-api-keys-on-the-server)
- [OPS-05 · Test critical integrations](../checklists/production-readiness.md#ops-05-test-critical-integrations)

[Handbook](../README.md) · [AI Coding and Team Workflows](workflows.md) · [Frontend Engineering](frontend.md) · [Backend and APIs](backend.md)
