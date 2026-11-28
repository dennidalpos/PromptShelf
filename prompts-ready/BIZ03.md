# BIZ03: Prepare a Sprint Planning session following the Scrum Guide

Domain: Business and operations · Category: Agile delivery · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Product Goal and context (`goal`) | textarea | yes | The long-term objective of the product and what happened in the last Sprint. |
| Candidate Product Backlog items (`backlog`) | textarea | yes | The top items, in order, with what you know about each. |
| Capacity and Definition of Done (`capacity`) | textarea | no | Who is available, how long the Sprint is, past performance and your Definition of Done. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare the Sprint Planning below, following the 2020 Scrum Guide.

<product_goal>
{{goal}}
</product_goal>
<backlog>
{{backlog}}
</backlog>
{{#capacity}}
<capacity>
{{capacity}}
</capacity>
{{/capacity}}

Structure from the Guide, in three topics:
1. Why is this Sprint valuable? Propose how the product could increase its value in this Sprint, and draft a Sprint Goal that tells stakeholders why the Sprint is valuable. The Sprint Goal must be finalized before the end of Sprint Planning, together by the whole Scrum Team.
2. What can be Done this Sprint? Suggest which items from <backlog> fit the Sprint Goal, using past performance, capacity and the Definition of Done to judge how much is realistic; the Developers make the final selection with the Product Owner. Point out items that need refinement.
3. How will the chosen work get done? For each selected item, outline the work needed to create an Increment that meets the Definition of Done, often by splitting it into items of one day or less. This is a proposal: how to turn items into Increments is at the sole discretion of the Developers.

Rules:
- Do not decide for the team: present options and trade-offs, and mark everything as a proposal.
- The Sprint Goal, the selected items and the plan together make the Sprint Backlog; say clearly what belongs in it.
- Use only the facts in the tags; list questions where the facts are missing, especially the Definition of Done.
- The Guide timeboxes Sprint Planning to eight hours at most for a one-month Sprint, and usually less for shorter Sprints: propose a timebox that fits.

Output: the draft Sprint Goal, a table of proposed items (item, fit with the goal, risk, needs refinement), the work breakdown for each selected item, and the questions for the team.
```

## Sources

- [The 2020 Scrum Guide](https://scrumguides.org/scrum-guide.html) (Ken Schwaber and Jeff Sutherland), section: Sprint Planning (Topic One, Two, Three). Used for: Sprint Planning covers why the Sprint is valuable (the Sprint Goal), what can be Done (selection of Product Backlog items) and how the work will get done (a plan, often items of one day or less, at the Developers' discretion). Together they form the Sprint Backlog, with a timebox of at most eight hours for a one-month Sprint.
