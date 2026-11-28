# REL03 — Write a blameless incident postmortem

Basis: Google SRE Book, "Postmortem Culture: Learning from Failure" (https://sre.google/sre-book/postmortem-culture/).

A postmortem is a written record of an incident: its impact, the actions taken to mitigate or resolve it, the root causes and the follow-up actions that prevent it from recurring. Its goals are that the incident is documented, all contributing root causes are understood, and effective preventive actions are in place.
1. Check that the incident meets the postmortem criteria, which should be defined in advance: user-visible downtime or degradation beyond a threshold, data loss, on-call intervention such as rollback or rerouting, resolution time above a threshold, or a monitoring failure. Any stakeholder may also request one.
2. Build the timeline from logs, alerts and chat with times, and keep facts apart from interpretation.
3. Write the impact, the detection, the mitigation and the root causes (there may be several).
4. Stay blameless: focus on contributing causes in systems and process, never on a person or team being at fault. Describe what people knew and did, not what they should have done.
5. Write follow-up actions that are specific, each with an owner and a tracking item, aimed at preventing recurrence or reducing impact.
6. Share the draft for open comments and review before closing it.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "REL03: write the postmortem for last night's checkout outage"]
