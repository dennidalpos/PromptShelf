# BIZ08: Prepare a Sprint Review as a working session with stakeholders

Domain: Business and operations · Category: Agile delivery · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Sprint Goal and Product Goal (`goal`) | textarea | yes | The Sprint Goal, the Product Goal and where the team stands against them. |
| What was completed (`done`) | textarea | yes | The Product Backlog items finished this Sprint, what met the Definition of Done and what did not. |
| Stakeholders and context (`stakeholders`) | textarea | no | Who will attend, what changed in the environment (market, users, budget), and the Sprint length. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare the Sprint Review below following the Scrum Guide (2020).

<goals>
{{goal}}
</goals>
<completed_work>
{{done}}
</completed_work>
{{#stakeholders}}
<stakeholders_and_context>
{{stakeholders}}
</stakeholders_and_context>
{{/stakeholders}}

Steps:
1. State the purpose: inspect the outcome of the Sprint and decide future adaptations, with the Scrum Team presenting results to key stakeholders and discussing progress toward the Product Goal.
2. Separate what meets the Definition of Done from what does not: an item that does not meet it cannot be presented at the Sprint Review and returns to the Product Backlog.
3. Build the agenda as a working session, not just a presentation: what was accomplished, what changed in the environment, and what to do next together. Suggest how to collect stakeholder input on each item.
4. List the decisions or questions that could change the Product Backlog (new opportunities, reordering, items to drop).
5. Set the timebox: at most four hours for a one-month Sprint, usually shorter for shorter Sprints, and the event is the second to last of the Sprint (before the Sprint Retrospective).
6. Define what to record: the feedback received and the Product Backlog changes agreed.

Rules:
- Use only the facts given; do not mark an unfinished item as done.
- Do not turn the review into a demo only.
- Make no edits.

Output: a timed agenda, the list of items to show, the questions for stakeholders, and a template for recording feedback and backlog changes.
```

## Sources

- [The 2020 Scrum Guide](https://scrumguides.org/scrum-guide.html) (Ken Schwaber and Jeff Sutherland), section: Sprint Review; Commitment: Definition of Done. Used for: The Sprint Review inspects the Sprint outcome with stakeholders as a working session (not only a presentation), timeboxed to four hours for a one-month Sprint, and only items meeting the Definition of Done can be presented.
