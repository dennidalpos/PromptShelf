# BIZ02: Set up the roles and communication for handling an incident

Domain: Business and operations · Category: Incident and reliability · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The situation (`situation`) | textarea | yes | What is happening, who is affected, how long it has gone on, and what has been tried. |
| People available (`people`) | textarea | yes | Names or roles who can help, and their time zones or constraints. |
| Who must be kept informed (`audience`) | text | no | Managers, customers, other teams, external contacts. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Organize the response to the incident below, following the chapter "Managing Incidents" of the Google Site Reliability Engineering book.

<situation>
{{situation}}
</situation>
<people>
{{people}}
</people>
{{#audience}}
<stakeholders>
{{audience}}
</stakeholders>
{{/audience}}

Steps:
1. Say whether this should be declared an incident. The source suggests declaring early, and offers as a guideline: a second team is needed, the outage is visible to customers, or the issue is unsolved after an hour of concentrated analysis.
2. Assign the roles from <people>: incident commander (holds the high-level state and delegates every role not assigned), operations lead (the only group changing the system during the incident), communications (periodic updates to the team and stakeholders, and keeps the incident document up to date) and planning (longer-term issues, bugs, handoffs, and tracking how the system differs from normal so it can be reverted). One person can hold several roles when the team is small; say which.
3. Set up a live incident state document, with the most important information at the top, and a place where responders can reach the commander.
4. Draft the first update to the stakeholders: what is known, what is not, what is being done, and when the next update comes.
5. Plan the handoff: the commander must be handed off explicitly, with the new commander acknowledging the role, before the outgoing commander leaves.
6. Apply the best practices: prioritize (stop the bleeding, restore service, preserve evidence for root-cause analysis), avoid freelancing (no one changes the system outside the operations role), and ask for more support if people feel overwhelmed.

Rules:
- Use only the facts in the tags; do not make technical diagnoses that the facts do not support.
- Keep the plan short enough to use under pressure.

Output: the incident decision, a role table (role, person, first task), the template of the live incident document, the first stakeholder update, and the handoff plan.
```

## Sources

- [Chapter 14: Managing Incidents](https://sre.google/sre-book/managing-incidents/) (Google, Site Reliability Engineering book), section: Elements of Incident Management Process; When to Declare an Incident; Best Practices for Incident Management. Used for: An incident process separates roles (command, operations, communication, planning), keeps a live incident document, hands off command explicitly, and declares incidents early; the best practices are to prioritize, prepare, trust role autonomy, introspect, consider alternatives, practice and rotate roles.
