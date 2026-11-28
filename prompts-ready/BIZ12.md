# BIZ12: Plan the monitoring of a user-facing service using the four golden signals and tail latency

Domain: Business and operations · Category: Incident and reliability · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The service (`service`) | textarea | yes | What it does, its architecture (frontends, backends, databases), traffic and load patterns, and its availability and latency targets. |
| Current monitoring (`current`) | textarea | no | Metrics, dashboards and probes you have today and what has been missed in past incidents. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Plan the monitoring of the service below using the Google SRE book chapter "Monitoring Distributed Systems": the four golden signals, tail latency, measurement resolution and simplicity.

<service>
{{service}}
</service>
{{#current}}
<current_monitoring>
{{current}}
</current_monitoring>
{{/current}}

Steps:
1. Answer the two basic questions: what is broken (symptom) and why (cause); put the symptoms first and list likely causes separately.
2. Define the four golden signals for the service, using the most constrained resources where relevant: latency (separate successful and failed requests, and track the latency of errors too, since a slow error is worse than a fast one); traffic (a high-level measure of demand specific to the system, such as requests per second broken out by request type); errors (explicit failures such as HTTP 500, implicit ones such as a 200 with the wrong content, and failures by policy such as requests over the committed latency; some need end-to-end tests to detect); saturation (how full the service is, emphasizing the most constrained resource, with a utilization target and predictions of impending saturation, for example a database filling its disk in 4 hours).
3. Tail latency: avoid designing around means; record request counts bucketed by latency (roughly exponential bucket boundaries, for example factors of about 3) so a histogram shows the tail, and consider a 99th percentile over a short window as an early saturation signal.
4. Resolution: choose granularity per signal (for example a one-minute CPU average hides short spikes; probing a 99.9% service for success more than once or twice a minute is excessive) and use internal sampling with external aggregation when high resolution is costly.
5. Combine white-box monitoring (internal metrics, essential for debugging and for imminent problems) with a modest but critical amount of black-box monitoring (symptom-oriented probes that show what users see now).
6. Keep it simple: dashboards answer basic questions with the golden signals; drop signals that no dashboard or alert uses; keep the collection and alerting for rare events under review; and do not blend monitoring with profiling, debugging, crash tracking, load testing, logging or traffic inspection in one fragile system.
7. For each page you propose, apply the test: urgent, actionable, user-visible and needing intelligence.

Rules:
- Use only the facts given; mark thresholds and bucket boundaries as proposals to validate with data.
- Make no changes to the monitoring system.

Output: a table (signal, metric definition, resolution, source, alert or dashboard use), the black-box probes, what to leave out, and the open questions.
```

## Sources

- [Monitoring Distributed Systems (Site Reliability Engineering book, chapter 6)](https://sre.google/sre-book/monitoring-distributed-systems/) (Google SRE), section: Symptoms Versus Causes; The Four Golden Signals; Worrying About Your Tail; Choosing an Appropriate Resolution; As Simple as Possible. Used for: Monitor latency, traffic, errors and saturation, record latency in buckets to expose the tail, choose resolution per signal, combine white-box and black-box monitoring and keep the system simple.
