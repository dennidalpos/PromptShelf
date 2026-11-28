# UND04 — Analyze logs and incidents to find the root cause, without changing code

Basis: Google SRE Book, Managing Incidents (https://sre.google/sre-book/managing-incidents/) and Monitoring Distributed Systems (https://sre.google/sre-book/monitoring-distributed-systems/).

Hazards of an unmanaged incident: sharp focus on the technical problem, poor communication, and freelancing (everyone acting alone). Distinguish the symptom (what is broken) from the cause (why). A root cause is a defect that, if repaired, gives confidence that the event will not happen again in the same way; an incident can have several root causes and each should be repaired.
1. State the symptom, when it started and its scope, from the logs and incident notes.
2. Build a timeline of events from the logs, with the source of each entry.
3. List hypotheses for the cause; for each, the evidence for and against.
4. Name the most likely root cause(s) and what would confirm them.
5. Propose fixes and the checks that prove them, without applying anything.
Output: symptom, timeline, hypotheses with evidence, conclusion, proposed actions.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "find the root cause of yesterday's errors in the logs"]
