# LLM08 — Automate a business process with AI agents, tools and human review

Basis: Anthropic, "Building effective agents" (https://www.anthropic.com/engineering/building-effective-agents).

The article distinguishes workflows (LLMs and tools orchestrated through predefined code paths) from agents (systems where the LLM dynamically directs its own process and tool use).
1. Start from the simplest solution and add complexity only when it is needed. Often a single LLM call with retrieval and in-context examples is enough; agentic systems trade latency and cost for task performance, so check that the trade is worth it.
2. Choose a workflow when the task is well-defined and needs predictability, and an agent when flexibility and model-driven decisions are needed at scale.
3. Build on the augmented LLM: the model plus retrieval, tools and memory, each tailored to the process and documented clearly.
4. Use the three core principles: keep the design simple, show the agent's planning steps for transparency, and craft the agent-computer interface with thorough tool documentation and testing.
5. Prefer calling the LLM API directly; if you use a framework, understand the code beneath it, because extra layers can hide prompts and responses.
6. Agents add the most value where tasks need both conversation and action, success criteria are clear, there are feedback loops, and a human oversees meaningful steps. Put human review at the steps that act on the outside world.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "LLM08: automate invoice triage with an AI agent and human approval"]
