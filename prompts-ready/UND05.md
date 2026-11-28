# UND05 — Assess the impact, risks and dependencies of a change

Basis: DORA, Continuous delivery (https://dora.dev/capabilities/continuous-delivery/).

The questions that show whether a change can be made safely: is the software deployable throughout, is fast feedback available to everyone, and can it be deployed at any time on demand. Changes of every kind (services, infrastructure configuration, database schema, mobile releases) are covered by the same discipline of small, tested, reversible steps.
1. Identify the code, configuration, data, interfaces and documents the change touches directly.
2. Trace what depends on them: callers, importers, consumers of the public contract, scripts, CI jobs, deployments.
3. Classify each impact: breaking, behavioral, performance, security, operational, documentation.
4. Rate likelihood and severity, and name the check that would detect each risk.
5. Propose a safe order of small steps, each reversible, with rollback points.
Output: impact table (item, type, likelihood, severity, detecting check), order of work.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "assess the impact of isolating runtime logs"]
