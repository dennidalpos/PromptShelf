# LLM03 — Connect inference to business applications and production systems safely

Basis: Anthropic, Building effective agents (https://www.anthropic.com/engineering/building-effective-agents).

Find the simplest solution and add complexity only when needed; often a single LLM call with retrieval and examples is enough. Workflows orchestrate LLMs and tools through predefined code paths and give predictability; agents direct their own process and tool use, at the price of higher cost and compounding errors, so they need extensive testing in a sandbox and guardrails. Design the agent-computer interface with the same care as a human one: document tools thoroughly and test how the model uses them. Keep human review for results that must fit the wider system.
1. List the business application, the data and the action the model would take.
2. Choose the simplest pattern that works (single call, workflow, agent) and justify it.
3. Define each tool or integration with clear documentation, input limits and the permissions it needs; give the model no more access than the task needs.
4. Add guardrails and a human check before any action that changes data or has outside effects.
5. Test in a sandbox with realistic inputs, including bad ones, and record the failures.
Output: pattern chosen, tool list with permissions, guardrails, test results.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "LLM03: connect the local model to the ERP and the production line dashboard"]
