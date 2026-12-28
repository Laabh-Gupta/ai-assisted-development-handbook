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

**Container tooling** · Docker packages an application and its runtime dependencies into an image. Separate immutable image contents from configuration and persistent data supplied at runtime.

**Example** · Build a report worker once, then run the same image in a test environment and production with different queue endpoints.

**Verify** · Start a clean container with a non-privileged user where possible. Verify it can process a job without local source files or credentials embedded in the image.

[Reference](https://docs.docker.com/learn/) · [↑ Contents](#contents)

### Kubernetes

**Container orchestration platform** · Kubernetes reconciles the workloads running on a cluster with declared state. Consider it when scheduling, service discovery or coordinated rollouts justify maintaining a cluster.

**Example** · Run several API replicas behind a Service. Use readiness checks so a replacement receives traffic only when it can handle requests.

**Verify** · During a test rollout, make the candidate fail readiness. Observe available replicas, request errors and the procedure for returning to the prior version.

[Reference](https://kubernetes.io/docs/concepts/overview/) · [↑ Contents](#contents)

### CI/CD

**Delivery practice** · Continuous integration checks changes as they are combined. Continuous delivery keeps a tested build ready for release. Continuous deployment also promotes passing builds automatically.

**Example** · Build one versioned artefact after checks pass, deploy it to staging and promote that same artefact after a smoke test and any required review.

**Verify** · Break a test deliberately in a disposable branch. Check that promotion stops, the failure is easy to locate and the previous release remains usable.

[Reference](https://docs.github.com/en/actions/get-started/continuous-integration) · [↑ Contents](#contents)

### GitHub Actions

**Workflow automation service** · GitHub Actions runs repository workflows in response to events. Declare minimal permissions for each job and isolate work that needs trusted credentials from untrusted contributions.

**Example** · On a documentation change, run a local link check in a read-only pull request job. Reserve publishing for an approved release from a trusted branch.

**Verify** · Open a test change with a broken link. Confirm the job fails with a file and target, and that the preview job has no publishing credentials.

[Reference](https://docs.github.com/en/actions) · [↑ Contents](#contents)

## Compute, storage and networking

### AWS EC2

**Virtual machines** · Amazon EC2 provides virtual machines with configurable compute, storage and networking. The team takes responsibility for the operating system, runtime and replacement process.

**Example** · Run a conversion service that needs a particular native library. Build a repeatable machine image and keep input files in separate storage.

**Verify** · Launch a replacement from the image and process a sample job. Record patching responsibilities, startup time and the cost of idle capacity.

[Reference](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html) · [↑ Contents](#contents)

### AWS S3

**Object storage** · Amazon S3 stores objects under keys in buckets. It fits durable files, exports and media. Store relational queries and shared state in a suitable database.

**Example** · A reporting job writes a private export using a job-specific key. After checking ownership, the app issues a short-lived download link.

**Verify** · Test an expired link and access from a different account through the app. Confirm that an incomplete job never exposes a partial file.

[Reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) · [↑ Contents](#contents)

### VPC

**Network architecture** · A virtual private cloud defines a network boundary for resources. Subnets, routes and access rules determine which components can communicate. A network boundary alone cannot authorise a user.

**Example** · A public load balancer forwards traffic to application instances. The database accepts the required connection only from the application tier.

**Verify** · Review the intended traffic paths against the network configuration. Test expected connectivity and expected denials in an isolated environment.

[Reference](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html) · [↑ Contents](#contents)

### Load balancers

**Traffic distribution** · Load balancers route requests to available backends. Health checks, draining and timeouts determine how traffic behaves as an instance joins or leaves.

**Example** · During a release, stop new traffic to an old instance while allowing its existing downloads to finish. Add the replacement after readiness succeeds.

**Verify** · Run a steady test workload and remove one backend. Observe failed requests, active connections and the time until traffic returns to normal.

[Reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html) · [↑ Contents](#contents)

### NGINX

**Web server and reverse proxy** · NGINX can serve static files and forward application requests to upstream services. Routing, buffering and cache rules should reflect the needs of each route.

**Example** · Serve versioned assets directly, forward API requests to the application and configure the live feed so chunks arrive incrementally.

**Verify** · Request a missing API route, a nested browser route and a live feed. Check status codes, content types and time to the first visible event.

[Reference](https://nginx.org/en/docs/) · [↑ Contents](#contents)

## Managed hosting

### Netlify

**Hosting platform** · Netlify builds and deploys web projects and can create previews for proposed changes. It is useful for reviewing content or layout with the target build pipeline.

**Example** · Publish a documentation preview for a pull request with sample data. Keep the preview’s configuration separate from production credentials.

**Verify** · Open a deep link directly, refresh the page and test asset paths. Confirm preview actions cannot alter production records.

[Reference](https://docs.netlify.com/) · [↑ Contents](#contents)

### Render

**Application hosting platform** · Render hosts web services, background workers and other managed resources. Define the start command, network port, health check and persistent storage requirements explicitly.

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
