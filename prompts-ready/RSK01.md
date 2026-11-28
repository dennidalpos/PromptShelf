# RSK01 — Analyze threats, trust boundaries and abuse scenarios

Basis: OWASP, Threat Modeling (https://owasp.org/www-community/Threat_Modeling).

Organize the work with the four questions: What are we working on? What can go wrong? What are we going to do about it? Did we do a good job?
1. Scope: what is being modeled (a sprint's change or a whole system); draw the components, data flows and trust boundaries.
2. What can go wrong: brainstorm or use a structured technique such as STRIDE, kill chains or attack trees. A threat matters when likelihood and impact together create significant risk, so narrow the search space instead of enumerating every combination.
3. Countermeasures: for each threat decide to mitigate, or accept, transfer or eliminate the risk, and record the choice.
4. Review: did the model fit the system at hand? List what was left out and who owns the remaining risks.

Output: assets and boundaries, threat table with likelihood, impact and decision, open risks.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "threat model of the stdio and local file system flows"]
