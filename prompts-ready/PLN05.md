# PLN05 — Plan a change before editing: phases, checks and rollback, no edits

Basis: DORA, Continuous delivery (https://dora.dev/capabilities/continuous-delivery/); DORA, Continuous integration (https://dora.dev/capabilities/continuous-integration/).

Continuous delivery means being able to release changes on demand, quickly, safely and sustainably, with the software in a deployable state throughout. Work in small batches, integrate often, and keep the software deployable ahead of new work; fast feedback and automated tests and deployment support this. Applied to schema and infrastructure changes too.
1. Describe the current state, the target and the gap.
2. Split the work into small phases that each leave the software deployable and could be released alone.
3. For each phase list tasks, dependencies, risks, the automated check that shows it done, and how to roll back.
4. Order the phases so the biggest risks come first; mark tasks that can run in parallel.
5. Propose the first phase with its entry criteria and wait for approval.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "plan the move from REST polling to webhooks"]
