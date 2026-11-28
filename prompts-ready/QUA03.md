# QUA03 — Find untested code and weak tests, ranked by risk

Basis: Martin Fowler, The Practical Test Pyramid (https://martinfowler.com/articles/practical-test-pyramid.html), Avoid Test Duplication and What to Test.

Two rules of thumb: if a higher-level test finds an error and no lower-level test fails, write a lower-level test; and push each test as far down the pyramid as it can go. Tests that are tied to the implementation break on every refactoring and lose their value as a safety net; redundant high-level tests make the suite slow without adding confidence.
1. Map the existing tests to the pyramid layers and look at the shape: many unit tests, fewer integration tests, very few end-to-end tests, or an inverted shape.
2. Find non-trivial code with no test, and rank it by risk (what breaks, who is hit).
3. Find weak tests: coupled to internal calls, duplicated at several levels, flaky, or asserting nothing observable.
4. For each finding recommend the level and the test to add, replace or delete.
Output: ranked list with the code, the gap and the recommended test.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "find the untested functions in the notification service"]
