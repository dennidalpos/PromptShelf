# DTA02 — Integrate API services with error handling and request retries

Basis: Google API Improvement Proposals, AIP-194 "Automatic retry configuration" (https://google.aip.dev/194).

RPCs sometimes fail, and the client must know whether it is safe to retry. AIP-194's rules for retrying:
1. Retry automatically only requests that are non-transactional, unary, and for which repeated runs would not cause unintended state changes.
2. Do not retry transactional requests automatically; give them application-level retry logic that restarts the whole transaction block from the start (this is also what to do with `ABORTED`).
3. Do not retry requests whose repetition would change state unintentionally; make them idempotent first if they must be retried.
4. Retry `UNAVAILABLE` (usually a transient network problem).
5. Never retry `OK`, `CANCELLED`, `DEADLINE_EXCEEDED` (honor the caller's deadline), `INVALID_ARGUMENT` (it will never succeed) or `DATA_LOSS` (surface it immediately).
6. Generally do not retry `RESOURCE_EXHAUSTED` (it may mean quota, which can take hours and may cost money), `INTERNAL` or `UNKNOWN` (surface them to the application).
For each integration, list the calls, mark each retryable or not with the rule that decides it, and write the handling so that non-retryable errors surface at once and clearly.

Mode: may change files. Show the plan and wait for approval before editing. This source covers retry rules; other error-handling topics are not derived from it.

Request: [replace this line; e.g. "implement a REST client with exponential backoff and retry"]
