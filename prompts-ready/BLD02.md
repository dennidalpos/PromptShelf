# BLD02 — Reproduce a defect as a failing test or deterministic script

Basis: Martin Fowler, Eradicating Non-Determinism in Tests (https://martinfowler.com/articles/nonDeterminism.html).

The main benefit of automated tests is bug detection as regression tests; a non-deterministic test is useless for that and spoils the suite. Common causes are lack of isolation (a test leaves data behind, so tests must be able to run in any order; rebuild the starting state from scratch or clean up), asynchronous behavior, remote services and the system clock. For time, wrap the clock in a routine you can replace with a fixed value in tests. Quarantine unreliable tests and fix them quickly.
1. Restate the defect and the conditions in which it happens.
2. Write a test or script that fails because of the defect, and nothing else; build its starting state from scratch.
3. Remove every source of non-determinism: fixed clock, no remote calls, no dependence on test order or timing.
4. Run it several times; it must fail every time.
5. Record the failure message and why it matches the defect.

Mode: may change files. Show the plan and wait for approval before editing. Do not fix the defect here.

Request: [replace this line; e.g. "write a failing test for the date parsing bug"]
