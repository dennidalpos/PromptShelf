# BIZ04: Prepare a Sprint Retrospective that ends in concrete improvements

Domain: Business and operations · Category: Agile delivery · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| How the Sprint went (`sprint`) | textarea | yes | Goal met or not, notable events, problems and wins. |
| Team observations (`notes`) | textarea | no | What people said about processes, tools, collaboration and the Definition of Done. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare the Sprint Retrospective below, following the 2020 Scrum Guide.

<sprint>
{{sprint}}
</sprint>
{{#notes}}
<team_observations>
{{notes}}
</team_observations>
{{/notes}}

Purpose from the Guide: plan ways to increase quality and effectiveness. The Scrum Team inspects how the last Sprint went regarding individuals, interactions, processes, tools and its Definition of Done, identifies assumptions that led it astray and explores their origins, and discusses what went well, what problems it met and how they were or were not solved.

Steps:
1. Group the facts above by what went well, what problems occurred and how they were (or were not) solved.
2. Look at each area the Guide names: people and interactions, processes, tools and the Definition of Done. Point out assumptions that may have led the team astray and ask where they came from.
3. Propose the most helpful changes to improve effectiveness, and recommend the most impactful ones to be addressed as soon as possible, possibly by adding them to the next Sprint Backlog.
4. Suggest an agenda that fits the timebox: at most three hours for a one-month Sprint, and usually less for shorter Sprints.

Rules:
- Keep the tone blameless and focused on the way of working, not on individuals.
- Offer proposals for the team to accept or change; do not decide for it.
- Use only the facts in the tags and list the questions to ask the team.

Output: the grouped observations, the assumptions to examine, three to five proposed improvements (what, why, how to check it worked, who could own it) and a short agenda.
```

## Sources

- [The 2020 Scrum Guide](https://scrumguides.org/scrum-guide.html) (Ken Schwaber and Jeff Sutherland), section: Sprint Retrospective. Used for: The Retrospective plans ways to increase quality and effectiveness: the team inspects individuals, interactions, processes, tools and the Definition of Done, discusses what went well and what problems occurred, and identifies the most helpful changes, addressing the most impactful soon. It is limited to three hours for a one-month Sprint.
