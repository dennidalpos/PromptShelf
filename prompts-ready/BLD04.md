# BLD04 — Refactor one component in small batches, keeping behavior and contracts

Basis: Google Engineering Practices, Small CLs (https://google.github.io/eng-practices/review/developer/small-cls.html); Google Engineering Practices, What to look for in a code review (https://google.github.io/eng-practices/review/reviewer/looking-for.html) (Style and Consistency).

Keep each change to one self-contained edit with its tests. Do not combine major style changes with other changes: they make it hard to see what changed and complicate merges and rollbacks; send the reformatting as its own change. Every change must leave the system working, and must not degrade code health.
1. Start from a green build; if tests are missing, write tests that pin the current behavior first.
2. Find callers, dependencies and coverage of the code to change.
3. Work in small batches, one kind of change at a time (names, function extraction, duplication, conditions), each leaving the build working.
4. After each batch run build, tests and linters and compare the public output before and after.
5. Report each batch; stop and wait before the next if review was requested.

Mode: may change files. Show the plan and wait for approval before editing. Behavior and public contracts must not change.

Request: [replace this line; e.g. "refactor the invoice formatter keeping its output identical"]
