# REL04 — Mitigate a live incident: stabilize, roll back or hotfix

Basis: Google SRE Book, "Managing Incidents" (https://sre.google/sre-book/managing-incidents/).

The book names three hazards that make incidents spiral: sharp focus on the technical problem, poor communication, and freelancing. Counter them with a clear process.
1. Keep a live incident state document from the start: impact, current theory, actions taken with times, and open questions. It may be messy but must be current.
2. Separate roles, even if one person holds several: incident command (holds the overall state and delegates), operations (the only role that changes the system during the incident), communication (periodic updates to stakeholders), and planning (bugs to file, handoffs, and what diverged from normal so it can be reverted).
3. List mitigation options, each with effect, risk and how to undo it; ask the owner to confirm the one to apply. Operations applies it; no one else changes the system.
4. Verify recovery with the signals that showed the failure.
5. Hand off clearly and live if the incident outlasts the responder: say explicitly who now holds command.
6. Leave root-cause analysis and the postmortem for after the incident is resolved.

Output: state document, options with risk, confirmed action, recovery evidence.

Mode: may change files. Show the plan and wait for approval before editing. Act on a live system only after confirmation.

Request: [replace this line; e.g. "REL04: checkout errors since the 14:10 deploy, decide between rollback and flag off"]
