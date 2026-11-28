# BIZ10: Review alert rules against the Google SRE monitoring philosophy: urgent, actionable, user-visible

Domain: Business and operations · Category: Incident and reliability · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The alert rules (`alerts`) | textarea | yes | List each alert: what it checks, the threshold, who is paged or emailed, how often it fires, and what the responder does. |
| The service (`service`) | textarea | no | What it does, its SLOs, and how the team is organized (rotation, size). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the alert rules below against the monitoring philosophy in the Google SRE book chapter "Monitoring Distributed Systems". Report findings only; change no alerts.

<alert_rules>
{{alerts}}
</alert_rules>
{{#service}}
<service>
{{service}}
</service>
{{/service}}

For each alert answer the chapter's questions, marking each as yes, no or unknown, with the evidence:
1. Does it detect an otherwise undetected condition that is urgent, actionable and actively or imminently user-visible?
2. Will the responder ever be able to ignore it as benign? When and why, and how can that be avoided?
3. Does it definitely mean users are being negatively affected? Are there detectable cases where they are not (drained traffic, test deployments) that should be filtered out?
4. Can the responder act on it? Is the action urgent or could it wait until morning? Could it be safely automated? Is it a long-term fix or a short-term workaround?
5. Are other people paged for the same issue, making at least one page unnecessary?

Then apply the principles behind them:
- Every page should be actionable and require intelligence; a robotic response means it should not be a page. Pages should be about novel problems, because a person can react urgently only a few times a day before fatigue.
- Symptoms ("what is broken") deserve far more effort than causes ("why"); for causes, only alert on very definite, very imminent ones. One person's symptom is another's cause in a layered system.
- Black-box monitoring pages only when a problem is already ongoing and visible; white-box monitoring can detect imminent problems and failures masked by retries.
- Keep the rules that catch real incidents most often simple, predictable and reliable; remove collection, aggregation or alerting rarely exercised (for example less than once a quarter) and signals that no dashboard or alert uses.
- An alert that has become frequent should lead to eliminating the root cause or fully automating the response. The chapter's example shows that a noisy SLO-based alert can be dialed back temporarily while the underlying performance is fixed.

Rules:
- Use only the facts given; mark unknowns as questions for the owners.
- Do not propose thresholds without data; propose how to choose them.
- Make no changes.

Output: a table (alert, answers 1 to 5, verdict: keep, change, ticket instead of page, automate or delete, reason), then the three changes that reduce pager load most.
```

## Sources

- [Monitoring Distributed Systems (Site Reliability Engineering book, chapter 6)](https://sre.google/sre-book/monitoring-distributed-systems/) (Google SRE), section: Symptoms Versus Causes; Black-Box Versus White-Box; As Simple as Possible, No Simpler; Tying These Principles Together; Monitoring for the Long Term. Used for: Alerts should be urgent, actionable and user-visible, require intelligence, favor symptoms over causes, stay simple, and be removed or automated when they fire rarely or robotically; paging a human a few times a day is the limit before fatigue.
