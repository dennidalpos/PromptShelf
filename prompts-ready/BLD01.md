# BLD01 — Implement a feature from an approved plan or issue, with tests

Basis: Google Engineering Practices, Small CLs (https://google.github.io/eng-practices/review/developer/small-cls.html); Google Engineering Practices, What to look for in a code review (https://google.github.io/eng-practices/review/reviewer/looking-for.html).

The right size for a change is one self-contained change: a minimal change that addresses one thing, usually one part of a feature, with its related test code, after which the system keeps working. Small changes are reviewed faster and more thoroughly, introduce fewer bugs and are simpler to roll back. About 100 lines is usually reasonable and 1000 usually too large. Tests go in the same change as the production code, and a new API should be used in the same change. Avoid adding functionality that is not needed now.
1. Read the plan or issue, the related code and tests, and restate the acceptance criteria.
2. Pick the smallest self-contained slice that delivers value and implement it following the project's conventions.
3. Add tests in the same change for each acceptance criterion, including a failure case, and check that they fail when the behavior is broken.
4. Run build, tests and linters; fix what you broke.
5. Report the slice done and the slices left.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "implement the export command with hash validation"]
