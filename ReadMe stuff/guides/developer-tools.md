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

**Programming language** · Use a short, readable program to repeat a task such as checking a spreadsheet every morning.

**How it works** · A script can read the rows one at a time and apply the same date rule to each. Send the good rows to one file and the mistakes to a separate report. Including the original row numbers helps someone fix just the entries that went wrong.

**Technical detail** · Python is a general-purpose language with libraries for automation, web services and data analysis. Its standard library can handle many small processing jobs without an extra framework.

**Example** · Write a command that reads a CSV export, validates dates and produces accepted rows plus a separate error report with row numbers.

**Verify** · Run fixtures with quoted commas, a blank line, an invalid date and non-ASCII text. Verify that rerunning the command produces the same output.

[Reference](https://docs.python.org/3/tutorial/) · [↑ Contents](#contents)

### Java

**Programming language and runtime ecosystem** · Build an application around clearly named pieces of information and the actions allowed on them.

**How it works** · Imagine a delivery moving from queued to dispatched to delivered. Put the rules for moving between those stages in one place. If someone tries to cancel a parcel that has already arrived, the same rule can explain the refusal whether they use the website or the mobile app.

**Technical detail** · Java provides static typing, managed memory and a large library ecosystem on the JVM. It is a practical choice for teams maintaining long-lived services and domain models.

**Example** · Represent a delivery workflow with states for queued, dispatched, delivered and cancelled. Keep permitted transitions in one domain method.

**Verify** · Test every permitted transition and a few forbidden ones. Reload a previously stored shipment after the next schema change.

[Reference](https://dev.java/learn/) · [↑ Contents](#contents)

### C

**Systems programming language** · Work directly with the small pieces of data that devices and operating systems exchange.

**How it works** · A temperature sensor can send two bytes, two small numbers that together represent one reading. Your program needs to know which arrives first and whether the unit means degrees or tenths of a degree. Check the length before reading anything so a cut-off message is handled safely.

**Technical detail** · C offers direct control over memory and a small runtime footprint. It suits existing native interfaces and devices with tight resource constraints. Buffer sizes and ownership need explicit contracts.

**Example** · A sensor adapter converts a fixed-length temperature record into a typed reading. Document the byte order and units at the function boundary.

**Verify** · Use known example records, an incomplete record and boundary readings. Run compiler warnings and memory checks on the test suite.

[Reference](https://en.cppreference.com/c) · [↑ Contents](#contents)

### C++ programming

**Systems programming language** · Build software that needs close control over speed and memory while keeping related work together.

**How it works** · A photo editor needs space for each thumbnail it creates. In C++ you can give an object responsibility for that space. When the object goes out of use, it releases the space, including when a damaged picture makes the job finish early.

**Technical detail** · C++ combines native execution with abstractions for containers, ownership and resource lifetime. Use it when profiling or integration with a native library justifies the additional build complexity.

**Example** · A desktop image editor uses a native thumbnail generator behind a small interface. Automatic resource management releases image buffers on early return.

**Verify** · Compare output with a reference image and measure the complete call including data transfer. Repeat with cancellation to check resource cleanup.

[Reference](https://en.cppreference.com/cpp) · [↑ Contents](#contents)

### JavaScript

**Programming language** · Make a page react to typing, clicks and answers arriving from a server.

**How it works** · A search box can wait for a short pause before asking for results. If you continue typing, the earlier answer may arrive after the new one. Keeping track of which question is current prevents an old reply from replacing the results you actually want.

**Technical detail** · JavaScript runs in browsers and server runtimes. Its event model handles user actions, asynchronous requests and the arrival of results at different times.

**Example** · A search field sends a request after a short pause. Cancel an older request where possible and check the active request ID before replacing results.

**Verify** · Return responses in reverse order, then clear the search field. The visible list must always correspond to the current input.

[Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) · [↑ Contents](#contents)

### TypeScript

**Typed language** · Catch mistakes about the shape of your data while you are writing JavaScript.

**How it works** · An upload that is still running has a progress value. A finished upload has a link, and a failed one has a reason to try again. Describing those choices lets the editor warn you if you try to show a link too early. Check data arriving from other systems when it reaches the app.

**Technical detail** · TypeScript adds static checks to JavaScript. A discriminated union can make valid UI states explicit. Incoming JSON still needs runtime validation at the application boundary.

**Example** · Model a file upload as idle, sending, complete or failed. Only the complete state carries a download URL, while the failed state carries a retry reason.

**Verify** · Add a new state and run the type checker against an exhaustive renderer. Feed invalid server data to the parser and check the recovery path.

[Reference](https://www.typescriptlang.org/docs/handbook/intro.html) · [↑ Contents](#contents)

## Version control and collaboration

### Git

**Version control system** · Save a history of your project in small, named steps so you can see what changed and why.

**How it works** · Think of each commit as a labelled snapshot. Put a bug fix and the test that proves it together, then save the formatting cleanup separately. Someone investigating a change later can read just the relevant step and keep the rest of the work intact.

**Technical detail** · Git records snapshots and the relationships between changes. Small commits make a decision easier to review, reproduce or reverse without losing unrelated work.

**Example** · Separate a formatting change from a bug fix and its regression test. Explain the user-visible problem in the fix commit.

**Verify** · Inspect the staged diff before committing. In a disposable clone, check that the fix can be reverted without changing formatting unrelated to the bug.

[Reference](https://git-scm.com/book/en/v2) · [↑ Contents](#contents)

### GitHub

**Collaboration platform** · Share a Git project and let teammates review changes before they become part of the main version.

**How it works** · A pull request puts the proposed changes, discussion and test results together. For a design change, include what the screen looked like before and after and how to try it. A reviewer can ask for a correction, then check the updated version in the same place.

**Technical detail** · GitHub hosts Git repositories, issues, pull requests and automated checks. A useful review connects the user’s problem to the change and the evidence supporting it.

**Example** · Open a pull request for a redesigned settings page. Include before and after screenshots with synthetic data, keyboard results and a link to the original issue.

**Verify** · Ask a reviewer to reproduce the original issue from the description and verify the change without relying on a private account or local path.

[Reference](https://docs.github.com/en/get-started) · [↑ Contents](#contents)

## Runtime and editors

### Bun

**JavaScript runtime and tooling** · Install the packages a JavaScript project needs and run common jobs such as tests and builds.

**How it works** · Read the project’s setup instructions first. The list of exact package versions helps teammates install the same set. Then run the tasks named by the project. If the finished service runs on a different engine, check the result there as well before publishing.

**Technical detail** · Bun includes a JavaScript runtime, package manager, script runner and test tools. A project can use selected parts while keeping its chosen production runtime explicit.

**Example** · Use Bun to install a workspace and run a frontend build. Keep a documented command for the server runtime the service actually deploys.

**Verify** · Install from the lockfile in a clean checkout and run tests in the target environment. Check native dependencies and runtime-specific APIs.

[Reference](https://bun.sh/docs) · [↑ Contents](#contents)

### VS Code

**Code editor** · Use one editor to change files, run tests and pause a program to see what went wrong.

**How it works** · Set a pause point beside a calculation, run a small example and look at the values going in. A shared task can give everyone the same way to run tests. Leave private keys and paths that only exist on your computer out of the shared settings.

**Technical detail** · Visual Studio Code combines workspace search, debugging, language support and Markdown preview. Shared project settings can reduce setup work when they avoid personal paths and secrets.

**Example** · Define a test task and a launch configuration for an API. Store machine-specific values outside version control.

**Verify** · Open a fresh checkout, run the task and stop at a breakpoint. Verify setup instructions identify every required extension or tool.

[Reference](https://code.visualstudio.com/docs) · [↑ Contents](#contents)

### IntelliJ IDEA

**Integrated development environment** · Follow how parts of a Java project connect and make changes across several files together.

**How it works** · Rename a method through the editor and preview where the references will change. Check the places that call it and the tests that use it. A name written as ordinary text in a settings file may need a separate search because the editor cannot always tell what it refers to.

**Technical detail** · IntelliJ IDEA provides project-aware navigation, refactoring, debugging and test support, especially for JVM projects. Use its references view to estimate the scope of a change.

**Example** · Rename a Java service method and inspect usages across controllers and tests. Search separately for names stored as strings in configuration.

**Verify** · Run the project’s command-line build as well as the IDE test runner. Look for generated or reflective references the refactoring could miss.

[Reference](https://www.jetbrains.com/help/idea/getting-started.html) · [↑ Contents](#contents)

## Before release

- [SEC-02 · Keep private API keys on the server](../checklists/production-readiness.md#sec-02-keep-private-api-keys-on-the-server)
- [OPS-05 · Test critical integrations](../checklists/production-readiness.md#ops-05-test-critical-integrations)

[Handbook](../README.md) · [AI Coding and Team Workflows](workflows.md) · [Frontend Engineering](frontend.md) · [Backend and APIs](backend.md)
