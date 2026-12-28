[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Cloud Infrastructure and Deployment

**Where should the service run, and how will changes reach users?**

Describe the workload, data lifetime, recovery needs and operating budget before selecting infrastructure. Distinguish the build artefact, running process and durable data.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Containers and delivery](#containers-and-delivery) | [Docker](#docker) · [Kubernetes](#kubernetes) · [CI/CD](#cicd) · [GitHub Actions](#github-actions) |
| [Compute, storage and networking](#compute-storage-and-networking) | [AWS EC2](#aws-ec2) · [AWS S3](#aws-s3) · [VPC](#vpc) · [Load balancers](#load-balancers) · [NGINX](#nginx) |
| [Managed hosting](#managed-hosting) | [Netlify](#netlify) · [Render](#render) |

> **Try this with a coding assistant**
>
> Plan a deployment for a small API and one background worker. List persistent data, health checks, configuration and a rollback exercise. Compare a managed service with self-hosting. Do not provision anything.

## Containers and delivery

### Docker

**Container tooling** · Package a program with the files and tools it needs so it can run the same way in different places.

**How it works** · An image is the packaged version. A container is a running copy of it. A team can test the same package it plans to release and give each copy its own settings when it starts. Keep passwords and files that must survive a restart outside the package.

**Technical detail** · Docker packages an application and its runtime dependencies into an image. Separate immutable image contents from configuration and persistent data supplied at runtime.

**Example** · Build a report worker once, then run the same image in a test environment and production with different queue endpoints.

**Verify** · Start a clean container with a non-privileged user where possible. Verify it can process a job without local source files or credentials embedded in the image.

[Reference](https://docs.docker.com/learn/) · [↑ Contents](#contents)

### Kubernetes

**Container orchestration platform** · Keep several copies of a service running and replace them when they fail or need an update.

**How it works** · Suppose a shop needs three copies of its checkout service. One can start a new version while the others keep serving customers. A readiness check tells the system when that new copy can take traffic. Watch how many copies are actually available while the update is happening.

**Technical detail** · Kubernetes reconciles the workloads running on a cluster with declared state. Consider it when scheduling, service discovery or coordinated rollouts justify maintaining a cluster.

**Example** · Run several API replicas behind a Service. Use readiness checks so a replacement receives traffic only when it can handle requests.

**Verify** · During a test rollout, make the candidate fail readiness. Observe available replicas, request errors and the procedure for returning to the prior version.

[Reference](https://kubernetes.io/docs/concepts/overview/) · [↑ Contents](#contents)

### CI/CD

**Delivery practice** · Run checks after code changes and prepare a tested version that can be released reliably.

**How it works** · A change can move through tests, packaging and a practice environment before it reaches customers. Stop at the first failed check and keep the working version online. Once the team is satisfied, release the same package that passed those checks.

**Technical detail** · Continuous integration checks changes as they are combined. Continuous delivery keeps a tested build ready for release. Continuous deployment also promotes passing builds automatically.

**Example** · Build one versioned artefact after checks pass, deploy it to staging and promote that same artefact after a smoke test and any required review.

**Verify** · Break a test deliberately in a disposable branch. Check that promotion stops, the failure is easy to locate and the previous release remains usable.

[Reference](https://docs.github.com/en/actions/get-started/continuous-integration) · [↑ Contents](#contents)

### GitHub Actions

**Workflow automation service** · Tell GitHub which jobs to run when something happens in a repository.

**How it works** · Opening a pull request can start a link check. Updating the main branch can start a separate job that publishes the site. Each step produces a result you can inspect. Give a checking job only what it needs to read the files and keep publishing permissions with the release job.

**Technical detail** · GitHub Actions runs repository workflows in response to events. Declare minimal permissions for each job and isolate work that needs trusted credentials from untrusted contributions.

**Example** · On a documentation change, run a local link check in a read-only pull request job. Reserve publishing for an approved release from a trusted branch.

**Verify** · Open a test change with a broken link. Confirm the job fails with a file and target, and that the preview job has no publishing credentials.

[Reference](https://docs.github.com/en/actions) · [↑ Contents](#contents)

## Compute, storage and networking

### AWS EC2

**Virtual machines** · Rent a computer in the cloud when you need to control its operating system and installed software.

**How it works** · A file converter may need a particular system library. Prepare a repeatable setup so a replacement machine can do the same work. Keep files you need later in separate storage and decide who will apply updates, watch capacity and retire machines you no longer need.

**Technical detail** · Amazon EC2 provides virtual machines with configurable compute, storage and networking. The team takes responsibility for the operating system, runtime and replacement process.

**Example** · Run a conversion service that needs a particular native library. Build a repeatable machine image and keep input files in separate storage.

**Verify** · Launch a replacement from the image and process a sample job. Record patching responsibilities, startup time and the cost of idle capacity.

[Reference](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html) · [↑ Contents](#contents)

### AWS S3

**Object storage** · Store files online so different parts of your app can save and retrieve them by name.

**How it works** · A background job can save a report in a private container called a bucket. Each report has its own name, called a key. After checking the person has access, the app can give them a temporary download link. Treat that link like a key to the file while it works.

**Technical detail** · Amazon S3 stores objects under keys in buckets. It fits durable files, exports and media. Store relational queries and shared state in a suitable database.

**Example** · A reporting job writes a private export using a job-specific key. After checking ownership, the app issues a short-lived download link.

**Verify** · Test an expired link and access from a different account through the app. Confirm that an incomplete job never exposes a partial file.

[Reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) · [↑ Contents](#contents)

### VPC

**Network architecture** · Give your cloud resources a private network and decide which parts can talk to one another.

**How it works** · An online shop may need a public entrance, a group of app servers and a private database. Draw the path a visitor’s request should take. Set the routes and access rules so the app can reach the database while a visitor cannot connect to it directly.

**Technical detail** · A virtual private cloud defines a network boundary for resources. Subnets, routes and access rules determine which components can communicate. A network boundary alone cannot authorise a user.

**Example** · A public load balancer forwards traffic to application instances. The database accepts the required connection only from the application tier.

**Verify** · Review the intended traffic paths against the network configuration. Test expected connectivity and expected denials in an isolated environment.

[Reference](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html) · [↑ Contents](#contents)

### Load balancers

**Traffic distribution** · Share incoming requests among working copies of a service.

**How it works** · A busy website can have several copies handling orders. When one needs an update, stop sending new work to it and let current downloads finish. Once its replacement has passed a readiness check, it can take a share of the new requests.

**Technical detail** · Load balancers route requests to available backends. Health checks, draining and timeouts determine how traffic behaves as an instance joins or leaves.

**Example** · During a release, stop new traffic to an old instance while allowing its existing downloads to finish. Add the replacement after readiness succeeds.

**Verify** · Run a steady test workload and remove one backend. Observe failed requests, active connections and the time until traffic returns to normal.

[Reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html) · [↑ Contents](#contents)

### NGINX

**Web server and reverse proxy** · Put one entrance in front of a website and direct each request to the right place.

**How it works** · A request for a logo can be answered from a file. A request for a customer’s latest order needs the application. A live feed needs each update passed through promptly. Try one address of each kind and follow the different paths behind the same domain.

**Technical detail** · NGINX can serve static files and forward application requests to upstream services. Routing, buffering and cache rules should reflect the needs of each route.

**Example** · Serve versioned assets directly, forward API requests to the application and configure the live feed so chunks arrive incrementally.

**Verify** · Request a missing API route, a nested browser route and a live feed. Check status codes, content types and time to the first visible event.

[Reference](https://nginx.org/en/docs/) · [↑ Contents](#contents)

## Managed hosting

### Netlify

**Hosting platform** · Publish a website from a Git repository and preview proposed changes at their own addresses.

**How it works** · When you push a change, Netlify can check out the code, run your build command and serve the folder it produces. A preview lets you see work in progress without replacing the public site. Check which branch is allowed to publish the version everyone sees.

**Technical detail** · Netlify builds and deploys web projects and can create previews for proposed changes. It is useful for reviewing content or layout with the target build pipeline.

**Example** · Publish a documentation preview for a pull request with sample data. Keep the preview’s configuration separate from production credentials.

**Verify** · Open a deep link directly, refresh the page and test asset paths. Confirm preview actions cannot alter production records.

[Reference](https://docs.netlify.com/) · [↑ Contents](#contents)

### Render

**Application hosting platform** · Run the part of an app that answers web requests or works through jobs in the background.

**How it works** · A report can take several minutes. The web service can accept the request and give the visitor a job number immediately. A worker prepares the file separately and saves it somewhere that survives restarts. The visitor can use the number to check when the report is ready.

**Technical detail** · Render hosts web services, background workers and other managed resources. Define the start command, network port, health check and persistent storage requirements explicitly.

**Example** · Deploy a web endpoint that accepts a report request and a worker that processes the associated job. Put the finished file in durable storage.

**Verify** · Restart both processes in a test environment. Verify the pending job resumes or retries safely and the completed report remains available.

[Reference](https://render.com/docs) · [↑ Contents](#contents)

## Before release

- [SCALE-01 · Scale horizontally after measuring the bottleneck](../checklists/production-readiness.md#scale-01-scale-horizontally-after-measuring-the-bottleneck)
- [SCALE-03 · Keep replicated request handlers stateless](../checklists/production-readiness.md#scale-03-keep-replicated-request-handlers-stateless)
- [SCALE-04 · Route traffic to ready instances](../checklists/production-readiness.md#scale-04-route-traffic-to-ready-instances)
- [OPS-01 · Automate backups and prove recovery](../checklists/production-readiness.md#ops-01-automate-backups-and-prove-recovery)
- [OPS-06 · Prepare rollback and automate it where safe](../checklists/production-readiness.md#ops-06-prepare-rollback-and-automate-it-where-safe)

[Handbook](../README.md) · [Backend and APIs](backend.md) · [Testing and Quality](testing.md)
