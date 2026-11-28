# QUA02 — Cover user journeys with end-to-end tests

Basis: Martin Fowler, The Practical Test Pyramid (https://martinfowler.com/articles/practical-test-pyramid.html), End-to-End Tests.

End-to-end tests drive the whole deployed system through its interface (for example a headless browser) and give the most confidence, but they are slow, need much maintenance and are notoriously flaky (timing, animations, popups, browser quirks). So reduce them to a bare minimum: choose the high-value user journeys that define the product's core value (for a shop: search for a product, put it in the basket, check out) and automate only the most important steps. Edge cases belong to lower levels.
1. List the user journeys and pick the one to three that carry the core value.
2. For each, write the shortest test that passes through the real steps; do not repeat edge cases already covered by lower-level tests.
3. Make timing explicit (wait for conditions, not fixed sleeps) and run each test several times to check it is stable.
4. Report journeys covered, journeys left to lower levels, and any flaky step.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "create an end-to-end test for the backup and restore cycle"]
