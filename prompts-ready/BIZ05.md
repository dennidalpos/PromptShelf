# BIZ05: Plan an inventory of AI systems using the NIST AI RMF Playbook

Domain: Business and operations · Category: AI governance · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Organization and scope (`scope`) | textarea | yes | Describe the teams, systems in use and any known high-stakes deployments. |
| Known systems and records (`assets`) | textarea | yes | List models or systems and where documents and incident plans are kept. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Plan an AI-system inventory using the suggested actions in Govern 1.6 of the voluntary NIST AI RMF Playbook.

<scope>{{scope}}</scope>
<known_assets>{{assets}}</known_assets>

Define which systems to include and how to prioritize any rollout that starts with high-risk or high-stakes systems. Propose an accountable owner and a process to add, maintain and review records. Draft an inventory table with system, purpose, owner, risk priority, documentation and incident-response reference. Populate it from the supplied facts and mark unknowns. Finish with decisions the organization must make before adopting the inventory.
```

## Sources

- [NIST AI RMF Playbook: Govern](https://airc.nist.gov/airmf-resources/playbook/govern/) (NIST), section: Govern 1.6 · Suggested Actions. Used for: NIST suggests defining who maintains the inventory, which models and systems appear in it, which details are recorded, and how the inventory is created and maintained. The suggested scope prioritizes broad coverage, with high-risk or high-stakes systems as a minimum.
