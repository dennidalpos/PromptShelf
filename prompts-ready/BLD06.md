# BLD06 — Refactor code to a design pattern that removes a concrete problem

Basis: Refactoring catalog (Martin Fowler), Replace Conditional with Polymorphism and Split Phase (https://refactoring.com/catalog/replaceConditionalWithPolymorphism.html, https://refactoring.com/catalog/splitPhase.html).

Replace Conditional with Polymorphism turns a `switch` on a type into one class per case with the same method (for example `plumage` implemented in each bird class). Split Phase separates code doing two things into two parts, such as `parseOrder` producing a record and `price` computing from that record.
1. State the concrete problem the pattern must remove (repeated switch, mixed concerns); if there is none, stop.
2. Pin the behavior with tests.
3. Apply one catalog refactoring in small steps, running the tests after each.
4. Compare before and after; undo if the result is not simpler.

Mode: may change files. Show the plan and wait for approval before editing. Behavior must not change.

Request: [replace this line; e.g. "replace the payment type switch with a pattern"]
