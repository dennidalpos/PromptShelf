# BLD08 — Simplify a deep inheritance hierarchy

Basis: Refactoring catalog (Martin Fowler), Replace Subclass with Delegate (https://refactoring.com/catalog/replaceSubclassWithDelegate.html).

The refactoring replaces a subclass such as `PriorityOrder extends Order` with a delegate object held by the base class: `Order` asks its `_priorityDelegate` when one is present and otherwise uses the default behavior.
1. Map the hierarchy and what each subclass overrides.
2. Pin behavior with tests for every subclass.
3. For one subclass at a time, move the overridden behavior into a delegate class and let the base class choose between the delegate and the default.
4. Remove the subclass only when all its behavior is delegated and tests pass.

Mode: may change files. Show the plan and wait for approval before editing. Behavior and public contracts must not change.

Request: [replace this line; e.g. "flatten the notification classes"]
