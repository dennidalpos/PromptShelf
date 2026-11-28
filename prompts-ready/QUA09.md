# QUA09 — Triage and fix flaky tests with evidence of the cause

Basis: Martin Fowler, "Eradicating Non-Determinism in Tests" (https://martinfowler.com/articles/nonDeterminism.html).

A test is non-deterministic when it sometimes passes and sometimes fails without any change in the code, tests or environment. Such tests are useless as regression detectors and spread distrust through the whole suite, so deal with them quickly.
1. Quarantine first: move the test out of the blocking suite so it stops hurting other tests, but keep a ticket and fix it soon.
2. Rerun it many times, alone and with the suite, and record the failure rate.
3. Look for the cause in the five areas the article names:
   - lack of isolation: shared state or ordering between tests;
   - asynchronous behavior: waiting by sleep instead of by condition;
   - remote services: replace them with a controlled double in the test;
   - time: control the clock instead of reading the real one;
   - resource leaks: handles or connections not released.
4. Reproduce deterministically by controlling the suspected factor, then fix the cause, not the symptom.
5. Prove the fix with the same repetition that failed, then return the test to the blocking suite.

Mode: may change files. Show the plan and wait for approval before editing. Do not delete or weaken assertions to get green.

Request: [replace this line; e.g. "QUA09: find why the checkout test fails one run in ten on CI"]
