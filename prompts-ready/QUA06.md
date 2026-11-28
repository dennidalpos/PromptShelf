# QUA06 — Verify real behavior against the requirements

Basis: The Scrum Guide (https://scrumguides.org/scrum-guide.html), Increment and Definition of Done.

An Increment is a concrete step toward the goal; it must be thoroughly verified and meet the Definition of Done, the formal description of the state of the Increment when it meets the quality measures required for the product. Work that does not meet it is not part of the Increment.
1. Take each requirement or acceptance criterion and turn it into one or more concrete checks with an expected result.
2. Run the checks on the real application (UI, API or CLI), including the main failure paths.
3. Record the actual result with evidence: command output, response, log.
4. Mark each requirement as met, not met or not verifiable, with the reason.
Output: table of requirement, check, expected, actual, status, evidence; then discrepancies and what was not verified. Use synthetic data; do not touch production.

Mode: verification. Check and report; do not fix.

Request: [replace this line; e.g. "verify that the output conforms to the specifications"]
