# QUA04 — Create mocks and test doubles to isolate a layer in unit tests

Basis: Martin Fowler, "Mocks Aren't Stubs" (https://martinfowler.com/articles/mocksArentStubs.html).

The article separates two differences. One is how results are verified: state verification (check the state after the call) versus behavior verification (check the calls made on collaborators). The other is a philosophy of testing and design: the classical style versus the mockist style of test-driven development. It also discusses fixture setup, test isolation and the risk of coupling tests to implementations.
1. Identify the layer to isolate and its collaborators.
2. For each collaborator choose the double by what the test needs to verify: a stub to supply data and check resulting state, or a mock to check an interaction that is the point of the behavior.
3. Prefer checking state when the result is observable, so tests do not depend on how the code works inside.
4. Keep each test independent: build its own fixture and share no state.
5. Remove doubles that only mirror the implementation.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "create fakes for the payment gateway in tests"]
