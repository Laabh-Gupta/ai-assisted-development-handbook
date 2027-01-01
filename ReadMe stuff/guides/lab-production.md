[Contents](../README.md) · [All examples](../starters/README.md)

# Production Rules · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [Capacity planning](#capacity-planning) | [Estimating requests in flight](#estimating-requests-in-flight) · [Sizing for a busy interval](#sizing-for-a-busy-interval) · [Calculating CPU demand per request](#calculating-cpu-demand-per-request) · [Estimating how long a backlog will take to drain](#estimating-how-long-a-backlog-will-take-to-drain) · [Estimating origin demand after a cache miss surge](#estimating-origin-demand-after-a-cache-miss-surge) · [Planning spare capacity for one unavailable instance](#planning-spare-capacity-for-one-unavailable-instance) · [Estimating the cost of scale-up delay](#estimating-the-cost-of-scale-up-delay) · [Forecasting storage growth with retention](#forecasting-storage-growth-with-retention) |
| [Service health indicators](#service-health-indicators) | [Defining eligible service requests](#defining-eligible-service-requests) · [Calculating an event-based error budget](#calculating-an-event-based-error-budget) · [Converting a time target into unavailable minutes](#converting-a-time-target-into-unavailable-minutes) · [Computing a budget burn rate](#computing-a-budget-burn-rate) · [Combining short and long alert windows](#combining-short-and-long-alert-windows) · [Measuring successful requests within a deadline](#measuring-successful-requests-within-a-deadline) · [Understanding a rolling reliability window](#understanding-a-rolling-reliability-window) · [Handling a period with no traffic](#handling-a-period-with-no-traffic) |
| [Reading monitoring data](#reading-monitoring-data) | [Distinguishing counters and gauges](#distinguishing-counters-and-gauges) · [Allowing for a counter reset](#allowing-for-a-counter-reset) · [Grouping metrics by the right labels](#grouping-metrics-by-the-right-labels) · [Avoiding an average of percentages](#avoiding-an-average-of-percentages) · [Reading cumulative histogram buckets](#reading-cumulative-histogram-buckets) · [Estimating label cardinality](#estimating-label-cardinality) · [Spotting gaps between metric samples](#spotting-gaps-between-metric-samples) · [Finding missing matches in metric arithmetic](#finding-missing-matches-in-metric-arithmetic) |
| [Recovery exercises](#recovery-exercises) | [Testing a recovery time objective](#testing-a-recovery-time-objective) · [Testing a recovery point objective](#testing-a-recovery-point-objective) · [Verifying restored data beyond row counts](#verifying-restored-data-beyond-row-counts) · [Separating a restore rehearsal from live integrations](#separating-a-restore-rehearsal-from-live-integrations) · [Estimating recovery transfer time](#estimating-recovery-transfer-time) · [Ordering recovery by dependencies](#ordering-recovery-by-dependencies) · [Checking replica freshness before a recovery decision](#checking-replica-freshness-before-a-recovery-decision) · [Proving a rollback with a user journey](#proving-a-rollback-with-a-user-journey) |
| [Responding to an outage](#responding-to-an-outage) | [Estimating the reach of an outage](#estimating-the-reach-of-an-outage) · [Classifying incident impact and urgency](#classifying-incident-impact-and-urgency) · [Separating observations from incident hypotheses](#separating-observations-from-incident-hypotheses) · [Choosing a reversible mitigation](#choosing-a-reversible-mitigation) · [Maintaining an incident timeline across time zones](#maintaining-an-incident-timeline-across-time-zones) · [Writing a status update with an explicit next checkpoint](#writing-a-status-update-with-an-explicit-next-checkpoint) · [Checking that a mitigation helped](#checking-that-a-mitigation-helped) · [Turning a post-incident idea into a verifiable action](#turning-a-post-incident-idea-into-a-verifiable-action) |

## Capacity planning

### Estimating requests in flight

**Handbook skill** · Translate traffic and average time in the system into an expected concurrency level.

**How it works** · If a service completes 80 requests every second and each request takes a quarter of a second, about 20 requests are present on average. Slower requests increase that number even at unchanged throughput.

**Technical detail** · Apply Little’s law to the same stable system boundary using average throughput and average time in seconds. Check the estimate against measured concurrency and leave room for variability.

**Example** · A library search service receives a steady stream of lookups.

**Verify** · At 80 requests per second and 250 ms the result should be 20. Doubling the time should double the estimate.

**Find it** · How many requests are running at the same time on my server?

**Workshop** · lab-production-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-requests-in-flight) · [Commands and code](../starters/lab-production-01.md#estimating-requests-in-flight) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-requests-in-flight/SKILL.md) · [Google SRE · Handling overload](https://sre.google/sre-book/handling-overload/) · [↑ Contents](#contents)

### Sizing for a busy interval

**Handbook skill** · Translate an uneven daily total into a more useful short-window traffic estimate.

**How it works** · A ticket desk may handle a large share of its daily requests in ten minutes. A daily average hides what the server must handle during that window.

**Technical detail** · Measure the fraction of daily traffic landing in the busiest comparable window. Convert both daily and window counts to the same rate and inspect shorter bursts too.

**Example** · A festival receives 86,400 page requests each day and a concentrated release window lasting ten minutes.

**Verify** · If 25 percent arrives in ten minutes, the busy average should be 36 requests per second against one for the day.

**Find it** · How do I work out peak requests from a daily visitor count?

**Workshop** · lab-production-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sizing-for-a-busy-interval) · [Commands and code](../starters/lab-production-01.md#sizing-for-a-busy-interval) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sizing-for-a-busy-interval/SKILL.md) · [Google SRE · Handling overload](https://sre.google/sre-book/handling-overload/) · [↑ Contents](#contents)

### Calculating CPU demand per request

**Handbook skill** · Use measured CPU time to estimate the processing capacity behind a request rate.

**How it works** · An operation can spend most of its elapsed time waiting on storage. CPU demand uses the time the processor actually spends on the operation, which can be much smaller.

**Technical detail** · Multiply measured CPU seconds per request by requests per second. Divide by the chosen target utilisation and round up for whole-core planning, then validate with measurements.

**Example** · A thumbnail API processes 200 requests per second and targets 70 percent average CPU use.

**Verify** · At 14 ms per request, demand is 2.8 CPU seconds per second and the planning estimate is four cores at 70 percent.

**Find it** · How many processor cores do I need for this many requests?

**Workshop** · lab-production-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/calculating-cpu-demand-per-request) · [Commands and code](../starters/lab-production-01.md#calculating-cpu-demand-per-request) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/calculating-cpu-demand-per-request/SKILL.md) · [Google SRE · Handling overload](https://sre.google/sre-book/handling-overload/) · [↑ Contents](#contents)

### Estimating how long a backlog will take to drain

**Handbook skill** · Calculate recovery time while new work continues arriving.

**How it works** · A worker pool completing 50 requests a minute cannot devote all 50 to a backlog if 40 new requests arrive each minute. The difference is the speed at which the old queue can shrink.

**Technical detail** · Use sustained measured completion and arrival rates in the same unit. Divide the outstanding work by positive spare throughput and recheck as the workload changes.

**Example** · A newsletter service starts with 600 queued messages and receives 40 more every minute.

**Verify** · At 50 completions per minute a backlog of 600 should take an hour to clear. At 40 there is no spare capacity.

**Find it** · When will my job queue catch up if messages keep arriving?

**Workshop** · lab-production-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-how-long-a-backlog-will-take-to-drain) · [Commands and code](../starters/lab-production-01.md#estimating-how-long-a-backlog-will-take-to-drain) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-how-long-a-backlog-will-take-to-drain/SKILL.md) · [Google SRE · Handling overload](https://sre.google/sre-book/handling-overload/) · [↑ Contents](#contents)

### Estimating origin demand after a cache miss surge

**Handbook skill** · Check how much extra work reaches the source when fewer requests hit the cache.

**How it works** · A change from 99 to 95 percent hits looks small. The miss share grows from one to five percent, so the original service can receive five times the work.

**Technical detail** · Track hits, misses and actual source requests separately. Include bypass traffic, concurrent miss coalescing and revalidation when measuring a real cache.

**Example** · An image service receives 2,000 reads per second and previously served 99 percent from cache.

**Verify** · At 95 percent hits the source should receive 100 reads per second, five times the previous 20.

**Find it** · Why did a tiny drop in cache hit rate overload the database?

**Workshop** · lab-production-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-origin-demand-after-a-cache-miss-surge) · [Commands and code](../starters/lab-production-01.md#estimating-origin-demand-after-a-cache-miss-surge) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-origin-demand-after-a-cache-miss-surge/SKILL.md) · [Google SRE · Handling overload](https://sre.google/sre-book/handling-overload/) · [↑ Contents](#contents)

### Planning spare capacity for one unavailable instance

**Handbook skill** · Check if the remaining servers can carry current traffic while one leaves service.

**How it works** · A healthy fleet can be busy enough that losing one instance pushes every remaining one past its tested limit. Spare capacity matters during maintenance as well as outages.

**Technical detail** · Use sustainable per-instance throughput at the service target. Subtract planned unavailable capacity and account for uneven distribution and shared dependencies.

**Example** · Each of a shop’s replicas sustains 120 requests per second and the busy period brings 420.

**Verify** · Four replicas can serve 480 normally but only 360 with one down. Five should retain 480 after one loss.

**Find it** · Can I take one server down for maintenance without overloading the others?

**Workshop** · lab-production-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/planning-spare-capacity-for-one-unavailable-instance) · [Commands and code](../starters/lab-production-01.md#planning-spare-capacity-for-one-unavailable-instance) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/planning-spare-capacity-for-one-unavailable-instance/SKILL.md) · [Google SRE · Handling overload](https://sre.google/sre-book/handling-overload/) · [↑ Contents](#contents)

### Estimating the cost of scale-up delay

**Handbook skill** · Measure how much work can accumulate while new capacity starts.

**How it works** · A scaling decision is only the beginning. Requests keep arriving during startup, and some may wait or fail before new workers are ready.

**Technical detail** · Measure detection, provisioning and readiness delays. Estimate excess arrivals during that interval, then check queue space, timeouts and fallback behaviour.

**Example** · A worker fleet handles 90 jobs per second when demand rises to 130 per second.

**Verify** · A ten-second detection delay and 40-second startup should produce 2,000 excess arrivals before extra capacity is ready.

**Find it** · Why do requests still fail while autoscaling is adding servers?

**Workshop** · lab-production-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-the-cost-of-scale-up-delay) · [Commands and code](../starters/lab-production-01.md#estimating-the-cost-of-scale-up-delay) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-the-cost-of-scale-up-delay/SKILL.md) · [Google SRE · Handling overload](https://sre.google/sre-book/handling-overload/) · [↑ Contents](#contents)

### Forecasting storage growth with retention

**Handbook skill** · Estimate when a daily stream of files will stop increasing stored space.

**How it works** · A collection grows each day until the oldest files reach their removal date. Keeping an additional copy multiplies the physical storage needed for that retained window.

**Technical detail** · Measure daily stored bytes after compression. Multiply the active retention window by the number of copies and track separate costs such as metadata or delayed cleanup.

**Example** · A design archive saves 12 GB of previews daily and keeps 14 days of files.

**Verify** · By day 20 the primary data should still total 168 GB. A second full copy should raise that to 336 GB.

**Find it** · How much disk space will I need if old files expire automatically?

**Workshop** · lab-production-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/forecasting-storage-growth-with-retention) · [Commands and code](../starters/lab-production-01.md#forecasting-storage-growth-with-retention) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/forecasting-storage-growth-with-retention/SKILL.md) · [Google SRE · Handling overload](https://sre.google/sre-book/handling-overload/) · [↑ Contents](#contents)

## Service health indicators

### Defining eligible service requests

**Handbook skill** · Choose which events belong in a reliability measurement before calculating a percentage.

**How it works** · A completed health probe is different from a visitor opening a page. Including a large volume of probes can make the measured experience look better than it is.

**Technical detail** · Write an explicit eligibility rule close to the user journey. Count successes and eligible attempts at the same measurement point and track excluded traffic separately.

**Example** · A catalogue receives 980 good visits, 20 failed visits and a stream of successful internal probes.

**Verify** · At 1,000 probes, the blended result should be 99 percent while actual visitor success remains 98 percent.

**Find it** · Why does our uptime look good when real visitors report failures?

**Workshop** · lab-production-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/defining-eligible-service-requests) · [Commands and code](../starters/lab-production-02.md#defining-eligible-service-requests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/defining-eligible-service-requests/SKILL.md) · [Google SRE - Defining slo: service level objective meaning](https://sre.google/sre-book/service-level-objectives/) · [↑ Contents](#contents)

### Calculating an event-based error budget

**Handbook skill** · Turn a service target into the number of missed attempts the window can absorb.

**How it works** · A percentage is hard to interpret during an incident. Converting it into a number of eligible events lets a team compare actual failures against its chosen target.

**Technical detail** · Multiply eligible attempts by the allowed failure fraction. Compare observed failures with that amount over the same time window and avoid rounding away a breach.

**Example** · A small service targets 99.9 percent successful requests across 100,000 attempts.

**Verify** · Exactly 100 failures should use the budget. At 120 failures the service must show an overrun of 20.

**Find it** · How many requests can fail before we miss our reliability target?

**Workshop** · lab-production-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/calculating-an-event-based-error-budget) · [Commands and code](../starters/lab-production-02.md#calculating-an-event-based-error-budget) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/calculating-an-event-based-error-budget/SKILL.md) · [Google SRE - Defining slo: service level objective meaning](https://sre.google/sre-book/service-level-objectives/) · [↑ Contents](#contents)

### Converting a time target into unavailable minutes

**Handbook skill** · Translate a time-based objective into a downtime allowance for the chosen period.

**How it works** · A service that is measured by minutes has a different allowance in a 28-day month and a 31-day month. A fixed number of minutes can therefore be misleading.

**Technical detail** · Use the exact observation window and stated availability target. Specify whether partial outages count and how unavailable intervals are measured.

**Example** · A reporting portal uses a fictional time-based objective of 99.9 percent availability.

**Verify** · Thirty days should allow 43.2 minutes. In a 28-day window a 42-minute outage exceeds the example target.

**Find it** · How many minutes of downtime does 99.9 percent allow this month?

**Workshop** · lab-production-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/converting-a-time-target-into-unavailable-minutes) · [Commands and code](../starters/lab-production-02.md#converting-a-time-target-into-unavailable-minutes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/converting-a-time-target-into-unavailable-minutes/SKILL.md) · [Google SRE - Defining slo: service level objective meaning](https://sre.google/sre-book/service-level-objectives/) · [↑ Contents](#contents)

### Computing a budget burn rate

**Handbook skill** · Compare the current error fraction with the rate a service can sustain over its target window.

**How it works** · An error burst of one percent means something different for a 99 percent target and a 99.9 percent target. Burn rate expresses the difference as a multiple.

**Technical detail** · Divide the measured bad-event fraction by the allowed bad-event fraction. Include traffic volume and window length before drawing alert conclusions.

**Example** · A search service measures 10,000 requests in a short observation window.

**Verify** · At 100 errors and a 99.9 percent target the burn rate is ten. At 99 percent it is one.

**Find it** · What does it mean when my error budget burns ten times faster?

**Workshop** · lab-production-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/computing-a-budget-burn-rate) · [Commands and code](../starters/lab-production-02.md#computing-a-budget-burn-rate) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/computing-a-budget-burn-rate/SKILL.md) · [Google SRE - Prometheus Alerting: Turn SLOs into Alerts](https://sre.google/workbook/alerting-on-slos/) · [↑ Contents](#contents)

### Combining short and long alert windows

**Handbook skill** · Avoid repeatedly reporting an old incident after the service has recovered.

**How it works** · A long window shows substantial impact but can stay elevated after recovery. A short window can confirm whether the problem is still happening.

**Technical detail** · Evaluate the same error-budget condition in paired short and long windows. Choose thresholds to suit service volume, impact and response time and test against past events.

**Example** · An example alert requires both the last five minutes and the last hour to exceed a sixfold burn rate.

**Verify** · Long at nine and short at two should suppress this alert. Both above six should meet its condition.

**Find it** · How do I stop an alert firing long after the problem is gone?

**Workshop** · lab-production-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/combining-short-and-long-alert-windows) · [Commands and code](../starters/lab-production-02.md#combining-short-and-long-alert-windows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/combining-short-and-long-alert-windows/SKILL.md) · [Google SRE - Prometheus Alerting: Turn SLOs into Alerts](https://sre.google/workbook/alerting-on-slos/) · [↑ Contents](#contents)

### Measuring successful requests within a deadline

**Handbook skill** · Count an operation as good only if it both works and finishes in time.

**How it works** · An operation can return a correct result after the customer has given up. A fast failure is also a poor outcome. A combined measure keeps both conditions visible.

**Technical detail** · Define the user-visible deadline, count eligible successes within that deadline and include failed attempts in the denominator. Use disjoint categories to avoid double counting.

**Example** · A map lookup has six observations including one rapid error and one slow error.

**Verify** · At 300 ms, three operations should qualify among six attempts. Each failed operation counts only once.

**Find it** · How do I measure requests that are both successful and fast enough?

**Workshop** · lab-production-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/measuring-successful-requests-within-a-deadline) · [Commands and code](../starters/lab-production-02.md#measuring-successful-requests-within-a-deadline) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/measuring-successful-requests-within-a-deadline/SKILL.md) · [Google SRE - Defining slo: service level objective meaning](https://sre.google/sre-book/service-level-objectives/) · [↑ Contents](#contents)

### Understanding a rolling reliability window

**Handbook skill** · Watch old incidents leave the measurement as new days enter the window.

**How it works** · A rolling measure can improve on a quiet day even without a repair that day. Earlier failures can simply pass beyond the start boundary.

**Technical detail** · Store good and total counts by time bucket and recompute the ratio of their window sums. Identify the contributions entering and leaving each update.

**Example** · A six-day sample contains a difficult second day and otherwise steady service.

**Verify** · The window ending on day four contains the 20 failures from day two. The next window excludes them.

**Find it** · Why did my seven day reliability number jump when nothing changed today?

**Workshop** · lab-production-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/understanding-a-rolling-reliability-window) · [Commands and code](../starters/lab-production-02.md#understanding-a-rolling-reliability-window) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/understanding-a-rolling-reliability-window/SKILL.md) · [Google SRE · Implementing SLOs](https://sre.google/workbook/implementing-slos/) · [↑ Contents](#contents)

### Handling a period with no traffic

**Handbook skill** · Keep missing evidence separate from a perfect success rate.

**How it works** · When no eligible request occurs, dividing successes by attempts gives no meaningful rate. A missing measurement stream is a second possibility that deserves its own check.

**Technical detail** · Record sample counts and collection health independently. Define how empty intervals appear in dashboards and how a telemetry gap will be investigated.

**Example** · A small club website goes quiet after midnight and sometimes loses its reporting connection.

**Verify** · Zero visits with a healthy collector must show no traffic. A failed collector should show an information gap instead of a percentage.

**Find it** · Is my site really 100 percent healthy if nobody used it?

**Workshop** · lab-production-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-a-period-with-no-traffic) · [Commands and code](../starters/lab-production-02.md#handling-a-period-with-no-traffic) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-a-period-with-no-traffic/SKILL.md) · [Google SRE: SRE Responsibilities and Management Frameworks](https://sre.google/sre-book/monitoring-distributed-systems/) · [↑ Contents](#contents)

## Reading monitoring data

### Distinguishing counters and gauges

**Handbook skill** · Choose a metric that can describe the quantity you want to chart.

**How it works** · A running total of completed work grows until restarted. A count of open work can rise and fall normally. Applying a counter calculation to the second signal misreads ordinary decreases.

**Technical detail** · Represent cumulative events with a counter and current state with a gauge. Use a rate for the counter and read or aggregate current gauge samples directly.

**Example** · A worker pool records completed jobs and the number still running at five checkpoints.

**Verify** · The running-job count should allow a fall from six to two. A falling completed total should trigger a reset investigation.

**Find it** · Should I use a counter or a gauge for active users and requests?

**Workshop** · lab-production-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-counters-and-gauges) · [Commands and code](../starters/lab-production-03.md#distinguishing-counters-and-gauges) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-counters-and-gauges/SKILL.md) · [Prometheus · Query functions](https://prometheus.io/docs/prometheus/latest/querying/functions/) · [↑ Contents](#contents)

### Allowing for a counter reset

**Handbook skill** · Explain why subtracting the first sample from the last can lose work after a restart.

**How it works** · A process that restarts may begin counting again from zero. A lower sample can represent a new sequence even though the system completed additional requests.

**Technical detail** · Apply reset-aware rate or increase functions to individual counter series before aggregation. Consider sampling and extrapolation when comparing charts with exact event logs.

**Example** · A worker starts at 90, completes ten jobs, restarts and then completes twelve more.

**Verify** · Both histories should represent 22 completions. After a restart the simple end-minus-start result is negative.

**Find it** · Why does my request counter drop to zero when I restart the service?

**Workshop** · lab-production-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/allowing-for-a-counter-reset) · [Commands and code](../starters/lab-production-03.md#allowing-for-a-counter-reset) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/allowing-for-a-counter-reset/SKILL.md) · [Prometheus · Query functions](https://prometheus.io/docs/prometheus/latest/querying/functions/) · [↑ Contents](#contents)

### Grouping metrics by the right labels

**Handbook skill** · Keep a useful breakdown while combining many underlying time series.

**How it works** · A total can hide which region is busy. Keeping every instance can clutter the chart. Aggregating by a selected label preserves the distinction the question needs.

**Technical detail** · Identify the unit of each series and aggregate compatible values. Use sum by for a deliberate set of grouping labels and verify the ungrouped total.

**Example** · An event app measures completed requests per second from four replicas in two regions.

**Verify** · The regions should show 50 and 30 requests per second. Removing all labels should give 80.

**Find it** · How do I combine Prometheus metrics by region without losing the total?

**Workshop** · lab-production-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grouping-metrics-by-the-right-labels) · [Commands and code](../starters/lab-production-03.md#grouping-metrics-by-the-right-labels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grouping-metrics-by-the-right-labels/SKILL.md) · [Prometheus · Operators](https://prometheus.io/docs/prometheus/latest/querying/operators/) · [↑ Contents](#contents)

### Avoiding an average of percentages

**Handbook skill** · Combine underlying counts so a quiet server and a busy server get the right weight.

**How it works** · An error on a tiny server can produce a high local percentage. Averaging percentages gives each server equal influence even when one handles hundreds more requests.

**Technical detail** · For a traffic-weighted service error rate, sum error counts and request counts over the same eligible window before dividing. Preserve local rates for diagnosis.

**Example** · A kiosk with ten visits has one error. A web channel has a one percent error rate on a much larger sample.

**Verify** · At 900 web requests the combined rate should be about 1.10 percent. The simple average stays at 5.5 percent.

**Find it** · Why is the average of two error rates different from my total error rate?

**Workshop** · lab-production-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/avoiding-an-average-of-percentages) · [Commands and code](../starters/lab-production-03.md#avoiding-an-average-of-percentages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/avoiding-an-average-of-percentages/SKILL.md) · [Prometheus · Query examples](https://prometheus.io/docs/prometheus/latest/querying/examples/) · [↑ Contents](#contents)

### Reading cumulative histogram buckets

**Handbook skill** · Find the count inside a latency band without counting fast requests again.

**How it works** · A cumulative bucket already includes everything in the smaller buckets. Subtracting neighbouring buckets reveals the number in the gap between the two boundaries.

**Technical detail** · For a classic histogram compare compatible cumulative counts over the same time window. Check that boundaries line up across instances before adding buckets.

**Example** · A request histogram records 40 calls at or below 100 ms, 75 at or below 300 ms and 100 in total.

**Verify** · The middle band should contain 35 calls and the final band 25. The three disjoint bands should total 100.

**Find it** · Why do the numbers in my histogram buckets add up to more than the total?

**Workshop** · lab-production-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-cumulative-histogram-buckets) · [Commands and code](../starters/lab-production-03.md#reading-cumulative-histogram-buckets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-cumulative-histogram-buckets/SKILL.md) · [Prometheus · Histograms and summaries](https://prometheus.io/docs/practices/histograms/) · [↑ Contents](#contents)

### Estimating label cardinality

**Handbook skill** · Predict how many time series a new monitoring label could create.

**How it works** · Every distinct combination of label values can create another series. An ever-changing ID can multiply storage and query work while adding little value to a dashboard.

**Technical detail** · Estimate the plausible combinations per metric before introducing a label. Prefer bounded route names and use appropriate logs for individual event details.

**Example** · A service tracks six route groups and four result codes across three regions.

**Verify** · With no extra dimension the full grid is 72 series. A client label with 100 values can increase it to 7,200.

**Find it** · Why did adding one label make my monitoring data so large?

**Workshop** · lab-production-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-label-cardinality) · [Commands and code](../starters/lab-production-03.md#estimating-label-cardinality) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-label-cardinality/SKILL.md) · [Prometheus · Querying basics](https://prometheus.io/docs/prometheus/latest/querying/basics/) · [↑ Contents](#contents)

### Spotting gaps between metric samples

**Handbook skill** · Tell a brief event that was never observed from a genuine flat line.

**How it works** · If a gauge rises and falls between two sample times, neither point will show the peak. A smooth graph can hide brief pressure even when the collector is healthy.

**Technical detail** · Compare the scrape interval with the duration of the event. Consider an event counter or histogram for short-lived activity and measure collection overhead.

**Example** · A worker queue peaks between seconds nine and thirteen and is otherwise empty.

**Verify** · With samples every 15 seconds the event should be missed. Every five seconds should record it at second ten.

**Find it** · Why can a chart miss a short spike that happened between scrapes?

**Workshop** · lab-production-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/spotting-gaps-between-metric-samples) · [Commands and code](../starters/lab-production-03.md#spotting-gaps-between-metric-samples) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/spotting-gaps-between-metric-samples/SKILL.md) · [Prometheus · Querying basics](https://prometheus.io/docs/prometheus/latest/querying/basics/) · [↑ Contents](#contents)

### Finding missing matches in metric arithmetic

**Handbook skill** · Diagnose a ratio that disappears when its two inputs have different labels.

**How it works** · An arithmetic query pairs time series according to their labels. An extra label on one side can leave two related values with no matching pair.

**Technical detail** · Inspect both sides separately and compare label sets. Match on an explicit shared key only when the pairing is valid and unique, or aggregate to a common level first.

**Example** · A console has one error series and one request series for the same route. Only the errors include an extra reason label.

**Verify** · Matching by route should recover a two percent result for identical routes. Two different routes should never be paired.

**Find it** · Why does a Prometheus division return no data when both queries have numbers?

**Workshop** · lab-production-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-missing-matches-in-metric-arithmetic) · [Commands and code](../starters/lab-production-03.md#finding-missing-matches-in-metric-arithmetic) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-missing-matches-in-metric-arithmetic/SKILL.md) · [Prometheus · Operators](https://prometheus.io/docs/prometheus/latest/querying/operators/) · [↑ Contents](#contents)

## Recovery exercises

### Testing a recovery time objective

**Handbook skill** · Measure the full time from an interruption until people can use the service again.

**How it works** · A database may be restored quickly while the application still needs reconnection and checks. The recovery target applies to the agreed service outcome, so include every required phase.

**Technical detail** · Define the starting event and the end-to-end success check before a controlled rehearsal. Record detection, restore, reconnection and validation intervals separately.

**Example** · A booking rehearsal allows 45 minutes from the outage until a test reservation succeeds.

**Verify** · With five minutes of detection, 25 of restore, five of reconnection and ten of validation, the result should be exactly 45 minutes.

**Find it** · How do I know whether a restore is fast enough for my recovery target?

**Workshop** · lab-production-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-a-recovery-time-objective) · [Commands and code](../starters/lab-production-04.md#testing-a-recovery-time-objective) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-a-recovery-time-objective/SKILL.md) · [AWS · Recovery time and recovery point objectives](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html) · [↑ Contents](#contents)

### Testing a recovery point objective

**Handbook skill** · Estimate the time span of changes that a restore could leave behind.

**How it works** · The newest usable copy may be older than the most recent backup attempt. The distance from its last recoverable write to the outage describes the potential loss window.

**Technical detail** · Confirm the latest consistent recoverable timestamp using a known test marker. Compare its age with the permitted recovery point and account for any replay logs.

**Example** · A sandbox stops at 12 noon. A scheduled copy at 11:55 may be unusable and the prior copy was at 11:30.

**Verify** · With the newest copy unavailable, the potential gap should be 30 minutes and exceed the ten-minute objective.

**Find it** · How much recent work might be missing if we recover from the last good backup?

**Workshop** · lab-production-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-a-recovery-point-objective) · [Commands and code](../starters/lab-production-04.md#testing-a-recovery-point-objective) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-a-recovery-point-objective/SKILL.md) · [AWS · Recovery time and recovery point objectives](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html) · [↑ Contents](#contents)

### Verifying restored data beyond row counts

**Handbook skill** · Check that recovered records contain the right values and references.

**How it works** · Two tables can have identical record counts even if one order points to the wrong customer. Count checks need representative values and relationship checks beside them.

**Technical detail** · Use a known isolated dataset with stable identifiers and expected totals. Verify relationships, read a sample through the application and compare meaningful aggregates.

**Example** · A restored library contains three loans. A copied row can have a wrong book link or a changed duration.

**Verify** · A broken link should fail the relationship check while a changed duration should fail the total. Row count stays three in both cases.

**Find it** · How can I verify a database restore if the number of rows looks correct?

**Workshop** · lab-production-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/verifying-restored-data-beyond-row-counts) · [Commands and code](../starters/lab-production-04.md#verifying-restored-data-beyond-row-counts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/verifying-restored-data-beyond-row-counts/SKILL.md) · [Google SRE - Data Integrity: Principles and Best Practices](https://sre.google/sre-book/data-integrity/) · [↑ Contents](#contents)

### Separating a restore rehearsal from live integrations

**Handbook skill** · Keep a recovered test copy from notifying customers during a drill.

**How it works** · A restored database can include pending reminders. If normal workers wake up with live destinations, a test may send those reminders again.

**Technical detail** · Use an isolated environment, substitute local capture tools, disable unneeded workers and verify outbound restrictions before opening the restored application.

**Example** · A training copy has twelve sample appointment reminders waiting for delivery.

**Verify** · A missing isolation check must block the exercise, even if workers start paused. An isolated sink should capture sample output only.

**Find it** · How do I rehearse a restore without sending real emails or notifications?

**Workshop** · lab-production-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-a-restore-rehearsal-from-live-integrations) · [Commands and code](../starters/lab-production-04.md#separating-a-restore-rehearsal-from-live-integrations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-a-restore-rehearsal-from-live-integrations/SKILL.md) · [Google SRE · Testing for reliability](https://sre.google/sre-book/testing-reliability/) · [↑ Contents](#contents)

### Estimating recovery transfer time

**Handbook skill** · Check whether a backup can physically move within the available recovery window.

**How it works** · A restore can be limited by the slower of storage reads, network transfer and destination writes. Using the fastest advertised speed can produce a very optimistic plan.

**Technical detail** · Use consistent units and measured sustained rates. Estimate transfer time from the slowest pipeline stage, then add measured startup and verification time.

**Example** · A sandbox needs to stream 60,000 MB from storage that reads at 200 MB per second to a destination that writes at 150.

**Verify** · At 100 MB per second the transfer takes ten minutes. Raising the network above 150 should leave the destination as the limit.

**Find it** · Why does restoring a large backup still take ages on a fast network?

**Workshop** · lab-production-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-recovery-transfer-time) · [Commands and code](../starters/lab-production-04.md#estimating-recovery-transfer-time) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-recovery-transfer-time/SKILL.md) · [Google SRE · Testing for reliability](https://sre.google/sre-book/testing-reliability/) · [↑ Contents](#contents)

### Ordering recovery by dependencies

**Handbook skill** · Identify which services must be available before a user journey can be tested.

**How it works** · Starting an application process does little if a required data service is still down. A dependency map helps the team restore the minimum path before optional features.

**Technical detail** · Draw the dependencies for a critical journey. Mark required and optional nodes and use a functional check at each stage before declaring recovery.

**Example** · An online archive needs its catalogue database and API for reading. Suggestions are optional.

**Verify** · With database and API ready, reading should be testable even if suggestions are unavailable. An unavailable database must block the path.

**Find it** · Which component should the team recover first after an outage?

**Workshop** · lab-production-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ordering-recovery-by-dependencies) · [Commands and code](../starters/lab-production-04.md#ordering-recovery-by-dependencies) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ordering-recovery-by-dependencies/SKILL.md) · [Google SRE · Testing for reliability](https://sre.google/sre-book/testing-reliability/) · [↑ Contents](#contents)

### Checking replica freshness before a recovery decision

**Handbook skill** · Compare the last known write with the latest write a recovery copy can prove it has.

**How it works** · A replica can answer reads while lagging behind the primary. A known marker gives the team evidence of which writes have arrived and where a gap may remain.

**Technical detail** · Use comparable replication positions from the same history and trusted service-specific health checks. Investigate any missing writes before considering a traffic change.

**Example** · A controlled test records 500 ordered events on the original system and checks a recovery copy’s last confirmed event.

**Verify** · At position 493 the toy sequence has seven unconfirmed events. A different history must prevent the subtraction entirely.

**Find it** · Is a responding database replica actually up to date?

**Workshop** · lab-production-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-replica-freshness-before-a-recovery-decision) · [Commands and code](../starters/lab-production-04.md#checking-replica-freshness-before-a-recovery-decision) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-replica-freshness-before-a-recovery-decision/SKILL.md) · [Google SRE - Data Integrity: Principles and Best Practices](https://sre.google/sre-book/data-integrity/) · [↑ Contents](#contents)

### Proving a rollback with a user journey

**Handbook skill** · Check the running version and a real user-visible result after a rehearsal rollback.

**How it works** · Deploying an earlier binary may leave incompatible data or a stale asset behind. A rollback drill is complete only when a representative action works on the intended version.

**Technical detail** · Rehearse in isolation with compatible sample data. Verify the running revision, its supported data format and the end-to-end result, and record a recovery alternative for incompatible changes.

**Example** · A previous reading app can open document format one while a newer build introduced format two.

**Verify** · An earlier version with format two must fail the user check even if the version marker looks correct.

**Find it** · How do I know a rollback really fixed the problem?

**Workshop** · lab-production-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/proving-a-rollback-with-a-user-journey) · [Commands and code](../starters/lab-production-04.md#proving-a-rollback-with-a-user-journey) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/proving-a-rollback-with-a-user-journey/SKILL.md) · [Google SRE - Canary Release: Deployment Safety and Efficiency](https://sre.google/workbook/canarying-releases/) · [↑ Contents](#contents)

## Responding to an outage

### Estimating the reach of an outage

**Handbook skill** · Describe how many people are affected without confusing requests with users.

**How it works** · One person may keep retrying a failed action. Counting failed requests as separate affected people can substantially overstate the reach of an outage.

**Technical detail** · Define the affected journey and time window. Use permitted, aggregated counts and label estimates clearly when unique reach is unavailable.

**Example** · A fictional workshop sees five attendees each retry a failed registration several times.

**Verify** · With two retries each, five attendees create fifteen failures. The affected-person count must remain five.

**Find it** · How many users are really affected if people keep trying again?

**Workshop** · lab-production-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-the-reach-of-an-outage) · [Commands and code](../starters/lab-production-05.md#estimating-the-reach-of-an-outage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-the-reach-of-an-outage/SKILL.md) · [Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [↑ Contents](#contents)

### Classifying incident impact and urgency

**Handbook skill** · Use visible customer impact and available workarounds to decide who should respond.

**How it works** · A broken optional view and an unavailable core task call for different levels of coordination. A working alternative can reduce urgency while the team investigates.

**Technical detail** · Create a local severity matrix with clear examples, a decision owner and a path to revise it. Consider impact and urgency separately from the suspected cause.

**Example** · A club site loses either registration or a profile decoration feature during an event.

**Verify** · Loss of registration with no alternative should trigger immediate coordination. Profile decoration alone should stay in the normal queue under this policy.

**Find it** · How do we decide if an app problem needs everyone right now?

**Workshop** · lab-production-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/classifying-incident-impact-and-urgency) · [Commands and code](../starters/lab-production-05.md#classifying-incident-impact-and-urgency) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/classifying-incident-impact-and-urgency/SKILL.md) · [Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [↑ Contents](#contents)

### Separating observations from incident hypotheses

**Handbook skill** · Keep a plausible explanation from becoming an unverified incident fact.

**How it works** · A slowdown after a release is an observation about timing. The release being responsible is a hypothesis until a comparison or other evidence supports it.

**Technical detail** · Maintain an evidence log with timestamps, alternative explanations, a proposed check and an owner. Record outcomes that weaken an idea as carefully as those that support it.

**Example** · An editor slows down after a new version appears. The team compares affected requests by version.

**Verify** · If both versions slow down equally, the new version alone is a weaker explanation. The cause must remain open.

**Find it** · Did the last release cause this outage or is it just a coincidence?

**Workshop** · lab-production-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-observations-from-incident-hypotheses) · [Commands and code](../starters/lab-production-05.md#separating-observations-from-incident-hypotheses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-observations-from-incident-hypotheses/SKILL.md) · [Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [↑ Contents](#contents)

### Choosing a reversible mitigation

**Handbook skill** · Compare proposed responses by their reach, evidence and ability to undo the change.

**How it works** · A fast change can solve one visible problem while harming an unrelated workflow. A bounded action with a clear exit condition is easier to evaluate.

**Technical detail** · Record the symptom, intended effect, decision owner, scope, observation period and stop signal. Check that a recovery path is available before using a live control.

**Example** · A slow optional recommendations panel blocks a fictional storefront while the catalogue still works.

**Verify** · Pausing only the optional panel should have the narrower reach. Any option without an agreed recovery path should wait for review.

**Find it** · How can I decide what to temporarily disable during an outage?

**Workshop** · lab-production-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-reversible-mitigation) · [Commands and code](../starters/lab-production-05.md#choosing-a-reversible-mitigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-reversible-mitigation/SKILL.md) · [Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [↑ Contents](#contents)

### Maintaining an incident timeline across time zones

**Handbook skill** · Put events from different locations into one reliable chronological order.

**How it works** · Two teams may report different local hours for the same moment. Sorting their local clock readings as plain text can put the response before the original alert.

**Technical detail** · Preserve original timestamps and offsets alongside a normalised UTC timestamp. Note any clock uncertainty and distinguish observation time from the time an entry was written.

**Example** · One team reports an alert at 10:20 UTC. A second reports an action at 12:30 with a positive local offset.

**Verify** · At UTC plus two the action is ten minutes after the alert. At UTC plus three it appears fifty minutes earlier and needs investigation.

**Find it** · How do I line up outage notes when teammates use different time zones?

**Workshop** · lab-production-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/maintaining-an-incident-timeline-across-time-zones) · [Commands and code](../starters/lab-production-05.md#maintaining-an-incident-timeline-across-time-zones) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/maintaining-an-incident-timeline-across-time-zones/SKILL.md) · [Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [↑ Contents](#contents)

### Writing a status update with an explicit next checkpoint

**Handbook skill** · Explain the impact, current response and next update without guessing a repair time.

**How it works** · People need to know which action is affected and whether an alternative exists. A time for the next update helps them plan even when a fix time is unknown.

**Technical detail** · Use confirmed facts, user-facing terms and an agreed next-update time with its time zone. Avoid unverified cause and recovery claims.

**Example** · A fictional photo service is investigating delayed exports at 14:00 UTC.

**Verify** · In the investigating phase the message should name the export delay and the next update without promising a repair time.

**Find it** · What can I tell users when we still do not know when the app will be fixed?

**Workshop** · lab-production-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-status-update-with-an-explicit-next-checkpoint) · [Commands and code](../starters/lab-production-05.md#writing-a-status-update-with-an-explicit-next-checkpoint) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-a-status-update-with-an-explicit-next-checkpoint/SKILL.md) · [Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [↑ Contents](#contents)

### Checking that a mitigation helped

**Handbook skill** · Compare the affected journey before and after a change using matching observation windows.

**How it works** · An error count can fall just because fewer people are using the service. Comparing error rates over equivalent windows gives a clearer first signal.

**Technical detail** · Define the success signal and accompanying guardrail before changing anything. Compare equivalent traffic, confirm the intended user action and note other concurrent changes.

**Example** · A checkout saw 40 failed attempts out of 400 before a mitigation. The next interval has 20 failures at a different traffic volume.

**Verify** · With 100 attempts after the change the error count halves but the failure rate doubles. At 400 the rate improves.

**Find it** · Did the fix work or did fewer people just try using the app?

**Workshop** · lab-production-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-that-a-mitigation-helped) · [Commands and code](../starters/lab-production-05.md#checking-that-a-mitigation-helped) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-that-a-mitigation-helped/SKILL.md) · [Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [↑ Contents](#contents)

### Turning a post-incident idea into a verifiable action

**Handbook skill** · Give a follow-up a clear owner, a finish condition and evidence that the problem is less likely to recur.

**How it works** · A note saying “improve alerts” is difficult to close honestly. A named test and an observable result make the follow-up useful at the next review.

**Technical detail** · Assign an accountable owner and review date, describe the change and link evidence from a controlled exercise. Keep unfinished verification visible even after code merges.

**Example** · A team wants to detect an export queue that stops making progress.

**Verify** · Merged code alone should leave verification open. An owner and a passing replay should make the item ready for closure review.

**Find it** · How do we make sure incident action items actually get finished?

**Workshop** · lab-production-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/turning-a-post-incident-idea-into-a-verifiable-action) · [Commands and code](../starters/lab-production-05.md#turning-a-post-incident-idea-into-a-verifiable-action) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/turning-a-post-incident-idea-into-a-verifiable-action/SKILL.md) · [Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [↑ Contents](#contents)
