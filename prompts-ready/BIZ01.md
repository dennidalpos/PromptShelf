# BIZ01: Write a blameless postmortem of an incident

Domain: Business and operations · Category: Incident and reliability · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| What happened (`incident`) | textarea | yes | A short description of the incident, its start and end, and who was affected. |
| Timeline and actions (`timeline`) | textarea | yes | Key events with times, what was detected, what was done to reduce or fix the impact. |
| Causes you know or suspect (`causes`) | textarea | no | Technical and process factors, and what information people had at the time. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write a blameless postmortem of the incident below, following the chapter "Postmortem Culture: Learning from Failure" of the Google Site Reliability Engineering book.

<incident>
{{incident}}
</incident>
<timeline>
{{timeline}}
</timeline>
{{#causes}}
<known_causes>
{{causes}}
</known_causes>
{{/causes}}

Per the source, a postmortem is a written record of an incident, its impact, the actions taken to mitigate or resolve it, the root causes and the follow-up actions that prevent recurrence. Its goals are to document the incident, understand all contributing root causes and put effective preventive actions in place.

Sections to write:
1. Summary and impact (who and what was affected, for how long, whether any data was lost).
2. Timeline (events in order, using only times given above).
3. Contributing causes, going deep enough to explain why the system allowed the problem; look for gaps in systems and processes, not for people at fault.
4. What went well, what went wrong, where we were lucky.
5. Action items: each with an owner placeholder, a priority and how it prevents or reduces a recurrence.

Rules:
- Stay blameless: assume everyone had good intentions and did the right thing with the information they had; describe what people knew and why the system gave them incomplete or wrong information, and do not name individuals as the cause.
- Keep it constructive: suggest improvements to services and processes.
- Do not include information that identifies end users.
- Mark every gap as "unknown" with the question to ask, instead of inventing facts, times or numbers.

Output: the postmortem with the sections above, followed by a review checklist: key data collected, impact complete, root cause deep enough, action plan and priorities appropriate, outcome shared with stakeholders.
```

## Sources

- [Chapter 15: Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/) (Google, Site Reliability Engineering book), section: Google's Postmortem Philosophy; Best Practice: Avoid Blame and Keep It Constructive. Used for: A postmortem records the incident, impact, mitigation actions, root causes and follow-up actions. It must be blameless: focus on contributing causes without blaming people, assume good intent, fix systems and processes, and have the draft reviewed on criteria such as complete impact, deep root cause and appropriate action items.
