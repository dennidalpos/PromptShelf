# SUP02: Draft an internal handoff for a Zendesk support ticket

Domain: Support and sales · Category: Support operations · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Ticket facts (`ticket`) | textarea | yes | Summarize the issue and steps already taken. Redact personal data. |
| Help needed (`help`) | textarea | yes | State the open question and who can answer it, if known. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft a Zendesk side conversation for one unresolved part of the support ticket. Use the ticket facts and help request below.

<ticket>{{ticket}}</ticket>
<help>{{help}}</help>

Identify the team that can help, or mark the recipient as to be confirmed. Write a subject and a short message with the relevant facts, actions already taken, and the specific answer or decision needed. Omit personal data irrelevant to the request. Flag any missing detail the recipient needs to act. Keep the draft in the side conversation and do not send it.
```

## Sources

- [About side conversations](https://support.zendesk.com/hc/en-us/articles/4408844206746-About-side-conversations) (Zendesk), section: Advantages of using side conversations. Used for: Zendesk side conversations let agents discuss a specific part of a ticket with the people who can help while keeping that discussion outside the main requester thread.
