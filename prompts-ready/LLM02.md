# LLM02: Choose the simplest design for an LLM task: single call, workflow or agent

Domain: AI and LLM · Category: AI design · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The task (`task`) | textarea | yes | What the system must do, with an example input and a good result. |
| What you know about the steps (`steps`) | textarea | yes | Whether the subtasks are fixed, whether the number of steps can be predicted, and which tools or data are needed. |
| Limits (`limits`) | text | no | Latency, cost, risk of errors and where the system will run (sandbox or production). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Recommend the simplest design for the LLM task below, following the Anthropic article "Building effective agents".

<task>
{{task}}
</task>
<steps>
{{steps}}
</steps>
{{#limits}}
<limits>
{{limits}}
</limits>
{{/limits}}

Principles of the source: find the simplest solution possible and add complexity only when it demonstrably improves outcomes; this may mean no agentic system at all. Agentic systems usually trade latency and cost for better task performance. For many applications a single LLM call with retrieval and in-context examples is enough.

Steps:
1. Say whether an optimized single call (with retrieval and examples) could do the task, and what evidence would show that it cannot.
2. If it cannot, choose among the patterns of the source and justify the choice with the facts in <steps>: prompt chaining (fixed subtasks, with optional programmatic checks between steps), routing (distinct input categories handled separately), parallelization (sectioning or voting), orchestrator-workers (subtasks that cannot be predicted), evaluator-optimizer (clear evaluation criteria and value from iteration).
3. Use an autonomous agent only for open-ended problems where the number of steps cannot be predicted or hardcoded and the environment is trusted. Warn that agents cost more and can compound errors, and recommend sandbox testing and guardrails.
4. Describe the tools the design needs and how to document them clearly, since the source says the agent-computer interface deserves as much care as a user interface.
5. Name the measurements that will show whether added complexity helps, and what the plan is if it does not.

Rules:
- Prefer the simpler option when the facts do not clearly favor the more complex one.
- Do not recommend a framework unless it is needed; if you do, say that the underlying prompts and responses must stay visible.
- State assumptions and list questions instead of inventing requirements.

Output: the recommended design in one sentence, why simpler options fall short (or do not), a short description of the flow, the tools required, the risks and guardrails, and how to measure success.
```

## Sources

- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) (Anthropic), section: When (and when not) to use agents; Building blocks, workflows, and agents; Summary. Used for: Anthropic advises finding the simplest solution and adding complexity only when it demonstrably helps. It describes prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer and autonomous agents, each with a fit condition, and urges testing agents in sandboxes with guardrails.
