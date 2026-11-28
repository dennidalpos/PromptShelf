# REL05 — Add observability: logs, metrics, traces and alerts for key flows

Basis: Google SRE Book, "Monitoring Distributed Systems" (https://sre.google/sre-book/monitoring-distributed-systems/).

Monitoring should answer two questions: what is broken (the symptom) and why (the cause). Alert on symptoms.
1. For each key flow, state the user-visible symptoms that matter and the likely causes behind them.
2. Combine black-box monitoring (behavior as a user sees it) with white-box monitoring (metrics from the internals, logs, handlers that expose statistics).
3. Cover the four golden signals for each user-facing service: latency, traffic, errors and saturation. Measure the latency of failed requests separately from successful ones, because a fast error and a slow error mean different things.
4. Page a human only for a problem that needs a human now; use tickets or email for the rest. Never alert just because something seems a bit weird; frequent pages teach people to ignore real ones.
5. Keep rules as simple as possible; remove alerts nobody acts on.
6. Prove it: cause a controlled failure in test or staging and show that the signals and alerts point to it.

Mode: may change files. Show the plan and wait for approval before editing. Instrument only; do not change business behavior.

Request: [replace this line; e.g. "REL05: add logs, metrics and one alert for the checkout flow"]
