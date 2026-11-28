# BLD05 — Reduce the complexity of a long or deeply nested method

Basis: Refactoring catalog (Martin Fowler), Extract Function and Decompose Conditional (https://refactoring.com/catalog/extractFunction.html, https://refactoring.com/catalog/decomposeConditional.html).

Extract Function takes a fragment inside a long function and turns it into a function with a name that says what it does (the inverse of Inline Function). Decompose Conditional replaces a complicated condition and its branches with named calls, for example `if (summer()) charge = summerCharge(); else charge = regularCharge();`.
1. Find the method and run its tests; if none exist, write tests that pin the current behavior first.
2. Extract each coherent fragment into a function named for its purpose, one step at a time.
3. Replace complex conditions and their branches with named functions.
4. Run the tests after every step; undo a step that changes behavior.
Report the structure before and after.

Mode: may change files. Show the plan and wait for approval before editing. Behavior and public contracts must not change.

Request: [replace this line; e.g. "simplify the order validation method"]
