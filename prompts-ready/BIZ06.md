# BIZ06: Draft service level indicators and objectives (SLIs, SLOs) for a service

Domain: Business and operations · Category: Incident and reliability · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The service (`service`) | textarea | yes | What it does, who uses it (users, internal teams, other systems) and what they care about when it works well. |
| What you can measure today (`data`) | textarea | no | Metrics, logs and monitoring you already have, and current performance if known. |
| Existing agreements (`sla`) | text | no | Any SLA, contract or promise already made to users. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft the service level indicators (SLIs) and objectives (SLOs) for the service below, following the Google SRE book chapter "Service Level Objectives".

<service>
{{service}}
</service>
{{#data}}
<available_measurements>
{{data}}
</available_measurements>
{{/data}}
{{#sla}}
Existing agreements: {{sla}}
{{/sla}}

Steps:
1. Start from what the users care about, not from what is easy to measure; if what they care about cannot be measured, say how it will be approximated.
2. Choose a handful of SLIs, not every metric. Typical groups: for user-facing serving systems availability, latency and throughput; for storage systems latency, availability and durability. Define each SLI precisely (what is measured, over which window, aggregated how) and say where only a proxy is available.
3. Write each SLO as a target or range for an SLI, saying how it is measured and the conditions in which it holds (for example "99% of requests complete in under 100 ms"). Use several targets if the shape of the curve matters, and separate objectives for different kinds of users.
4. Apply the guidance for choosing targets: do not choose a target just because it is the current performance, keep it simple, avoid absolutes, have as few SLOs as possible, and start loose and tighten later.
5. Define an error budget: the rate at which the SLO may be missed, tracked daily or weekly, and say how the gap between the budget and the real rate will feed decisions such as when to release.
6. Describe the control loop: measure the SLIs, compare them with the SLOs, decide whether action is needed, then act.
7. Set expectations: consider a tighter internal SLO than the one published (a safety margin), and avoid delivering far more than the SLO, because users come to rely on actual behavior.
8. If agreements exist, separate SLO from SLA: an SLA has explicit consequences when missed and needs business and legal input.

Rules:
- Use only the facts given; mark numbers you propose as proposals to validate with data, not as findings.
- Do not claim 100% targets are achievable.
- Make no edits.

Output: a table (SLI definition, SLO target and window, how measured, reason), the error budget policy in a few lines, and the open questions to settle with users and the business.
```

## Sources

- [Service Level Objectives (Site Reliability Engineering book, chapter 4)](https://sre.google/sre-book/service-level-objectives/) (Google SRE), section: Service Level Terminology; Indicators in Practice; Objectives in Practice; Control Measures; SLOs Set Expectations. Used for: Choose a few SLIs based on what users care about, express SLOs as measured targets with conditions, allow an error budget instead of 100%, avoid targets based only on current performance, and distinguish SLOs from SLAs that carry consequences.
