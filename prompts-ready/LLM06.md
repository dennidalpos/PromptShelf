# LLM06 — Operate an AI system in production with evaluation and monitoring

Basis: NIST AI Risk Management Framework 1.0, AI RMF Core (https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) and Anthropic, "Define success criteria and build evaluations" (https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests).

The Core's measure and manage functions apply once a system is running; risk management should be continuous, timely and performed throughout the AI system lifecycle, with governance informing all of it.
1. Write the success criteria as measurable targets (see QUA08) and keep the eval set as a regression suite.
2. Monitor production against those criteria: quality, errors, latency and cost, and unsafe outputs.
3. Define thresholds and who acts when one is crossed.
4. Re-run the evals after every change to the model, prompt or data, and record the result.
5. Review incidents and update the risk list.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "LLM06: set up evaluation, monitoring and a rollback plan for the chatbot"]
