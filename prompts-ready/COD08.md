# COD08: Diagnose a test that passes and fails without code changes

Domain: Coding and repositories · Category: Build and test · Kind: analyze · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The test and its failures (`test`) | textarea | yes | Paste the test code, the fixtures it uses and the failure output of a bad run. |
| When it fails (`history`) | text | no | How often, on which machines or in which order of tests, what changed recently. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Diagnose why the test below is non-deterministic (it passes sometimes and fails sometimes with no change in the code, the tests or the environment), following Martin Fowler's guidance on eradicating non-determinism in tests.

<test_and_failures>
{{test}}
</test_and_failures>
{{#history}}
<failure_history>
{{history}}
</failure_history>
{{/history}}

Steps:
1. Classify the most likely cause among these: lack of isolation, asynchronous behavior, remote services, time, resource leaks. Give the evidence in the code or output for your choice, and say what other cause remains possible.
2. Lack of isolation: look for data left behind by other tests (database rows, static data, singletons, the logged-in user) and for tear-downs that fail silently. Prefer rebuilding the starting state for each test; otherwise make each test clean up after itself, for example by running it in a transaction that is rolled back. Tests should pass in any order.
3. Asynchronous behavior: look for bare sleeps that wait for a response. Replace them with a callback or, if that is not possible, with polling at short intervals up to a time limit that fails the test with a clear timeout.
4. For the other causes, say how you would confirm the cause, and what you need to see.
5. If the fix cannot be done now, recommend quarantine: move the test out of the main pipeline so it does not harm other tests, and set a limit (a deadline or a maximum number of quarantined tests) so that it is fixed soon and not forgotten.
6. Say how to confirm the fix, for example by running the test many times and in a different order.

Rules:
- Do not propose deleting or weakening the test as a fix.
- Make no edits; show the proposed change as code or steps.
- If the evidence is not enough, ask for what is missing instead of guessing.

Output: the most likely cause with its evidence, the proposed fix, how to verify it, and whether quarantine is needed with a deadline.
```

## Sources

- [Eradicating Non-Determinism in Tests](https://martinfowler.com/articles/nonDeterminism.html) (Martin Fowler), section: Introduction; Quarantine; Lack of Isolation; Asynchronous Behavior. Used for: Non-deterministic tests pass and fail without change; common causes are lack of isolation, asynchronous behavior, remote services, time and resource leaks; isolation by rebuilding state or cleaning up (transaction rollback); never use bare sleeps, use callbacks or polling with a timeout; quarantine such tests out of the main pipeline but fix them quickly with a limit.
