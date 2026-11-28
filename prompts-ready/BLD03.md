# BLD03 — Fix a defect at its cause with the smallest correct change

Basis: Google Engineering Practices, Small CLs (https://google.github.io/eng-practices/review/developer/small-cls.html); Google Engineering Practices, The Standard of Code Review (https://google.github.io/eng-practices/review/reviewer/standard.html).

A change should make a minimal edit that addresses just one thing and include its tests; mixing in other changes (for example reformatting) makes review, merging and rollback harder. A change is good when it definitely improves the overall code health, even if it is not perfect.
1. Reproduce the defect and narrow the cause by bisecting code, data or history; confirm it with evidence.
2. Write a test that fails because of the cause.
3. Make the smallest change that fixes the cause, and nothing else.
4. Run the new test, then the full suite and the linters.
5. Search for the same pattern elsewhere and report the occurrences without fixing them silently.
Output: cause with evidence, the change, test results, other occurrences.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "fix the failing test for the date parsing bug"]
