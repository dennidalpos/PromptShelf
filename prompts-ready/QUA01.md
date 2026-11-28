# QUA01 — Add unit and integration tests for the relevant risks

Basis: Martin Fowler, The Practical Test Pyramid (https://martinfowler.com/articles/practical-test-pyramid.html).

Write tests with different granularity, and have fewer of them the higher the level: lots of small, fast unit tests, some coarser tests, very few end-to-end tests. Unit tests should cover all non-trivial code paths (happy path and edge cases) through the public interface, test observable behavior ("if I enter x and y, will the result be z?") and not the internal call structure, so that they survive refactoring. Do not test trivial code such as plain getters and setters. Integration tests check the parts that touch the outside (database, separate services).
1. Find the code and the risks that matter: non-trivial logic, boundaries with the database or other services.
2. For each, choose the lowest level that can prove it: a unit test for logic, an integration test for the boundary.
3. Write tests of observable behavior, covering the happy path and the edge cases; leave trivial code out.
4. Run them; a new test must fail when the behavior it guards is broken.
Report tests added, the risk each covers, and what stays uncovered.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "add boundary tests for the budget calculation"]
