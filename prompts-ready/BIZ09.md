# BIZ09: Review Product Backlog items for refinement: Product Goal, size and readiness for Sprint Planning

Domain: Business and operations · Category: Agile delivery · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The Product Backlog items (`items`) | textarea | yes | Paste the items (title, description, order and any size) you want to review. |
| Product Goal and team (`goal`) | textarea | no | The Product Goal, the team's Definition of Done and the Sprint length. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the Product Backlog items below against the Scrum Guide (2020) rules on the Product Backlog, refinement and the Definition of Done.

<product_backlog_items>
{{items}}
</product_backlog_items>
{{#goal}}
<goal_and_team>
{{goal}}
</goal_and_team>
{{/goal}}

Checks per item, each marked as ok, needs work or cannot tell:
1. Fit: the item helps fulfill the Product Goal, which describes a future state of the product to plan against.
2. Ready for selection: it can be Done by the Scrum Team within one Sprint. Items that are too large should be broken into smaller, more precise items.
3. Detail: it has a description, an order and a size, and any other attribute the domain needs.
4. Sizing: the Developers who will do the work size it; the Product Owner may help them understand trade-offs, but does not size it for them.
5. Done: say what meeting the Definition of Done would mean for this item; if no Definition of Done is given, say it is needed.
6. Order: the Product Backlog is an ordered list, so say whether the order is clear.

Rules:
- Judge only what is given; do not invent estimates or acceptance criteria. Propose them as suggestions for the team to confirm.
- Refinement is ongoing; do not present this as a one-time event.
- Make no edits to the backlog.

Output: a table (item, check, problem, suggested split or detail), the items ready for Sprint Planning, and the questions for the Product Owner and the Developers.
```

## Sources

- [The 2020 Scrum Guide](https://scrumguides.org/scrum-guide.html) (Ken Schwaber and Jeff Sutherland), section: Product Backlog; Commitment: Product Goal; Commitment: Definition of Done. Used for: The Product Backlog is an ordered list serving the Product Goal; items that can be Done within one Sprint are ready for selection after refinement, the Developers size them, and an item must meet the Definition of Done to be released.
