# BIZ11: Review an on-call rotation for balance in quantity and quality, following the Google SRE book

Domain: Business and operations · Category: Incident and reliability · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The rotation (`rotation`) | textarea | yes | Team size and sites, shift length, primary and secondary roles, paging response times, and how on-call is compensated. |
| The load (`load`) | textarea | no | Pages and incidents per shift, hours spent on each incident and follow-up, non-paging interruptions, and how engineers feel about it. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the on-call rotation below against the Google SRE book chapter "Being On-Call". Report findings and options; do not decide for the team.

<rotation>
{{rotation}}
</rotation>
{{#load}}
<load>
{{load}}
</load>
{{/load}}

Checks, each marked as met, not met or unknown, with the numbers:
1. Response times: paging response times agreed with the business owners and linked to the service level objective (the chapter's typical values are 5 minutes for user-facing or time-critical services and 30 minutes for less time-sensitive ones). With a 99.99% quarterly target the allowed downtime is about 13 minutes, so reaction time must be minutes.
2. Roles: primary and secondary rotations (the secondary may be a fall-through for missed pages or handle non-urgent work), or two related teams covering each other.
3. Balance in quantity: in the book's model at least 50% of time goes to engineering, with no more than 25% on-call and up to 25% on other operational work. With two people on call (primary and secondary) and week-long shifts, a single-site team needs a minimum of about eight engineers; a dual-site team about six per site. Compute the team's on-call share from the numbers given.
4. Balance in quality: dealing with an incident (root-cause analysis, remediation and follow-up such as the postmortem and bug fixes) takes about 6 hours on average, so no more than 2 incidents per 12-hour shift is sustainable. Paging events should be spread flat, with a median near 0; a component that pages every day (median above 1 per day) is a sign something will eventually break. If the limit is exceeded for a period such as a quarter, corrective measures are needed to return to a sustainable load.
5. Multi-site option: follow-the-sun rotations avoid night shifts, which harm health, and keep rotations small enough that engineers stay in touch with production; the cost is communication and coordination overhead, so the choice depends on the trade-offs.
6. Compensation: out-of-hours support is adequately compensated (time off in lieu or pay, with a cap that also limits excessive on-call work).
7. Safety and non-paging work: paging events take priority over almost everything else including project work, while non-paging events can be handled in business hours.

Rules:
- Use only the facts given; show your arithmetic and mark guesses as assumptions.
- Present the book's numbers as its model and reference points, not as universal rules.
- Make no changes.

Output: a table (check, status, numbers, gap), the options to fix each gap with trade-offs, and the questions for the team.
```

## Sources

- [Being On-Call (Site Reliability Engineering book, chapter 11)](https://sre.google/sre-book/being-on-call/) (Google SRE), section: Life of an On-Call Engineer; Balanced On-Call; Compensation. Used for: On-call should have agreed response times tied to the SLO, at most 25% of time on call and no more than about two incidents per 12-hour shift, with rotations sized accordingly, multi-site options to avoid night shifts, and adequate compensation.
