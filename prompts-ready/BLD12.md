# BLD12 — Optimize one measured performance hotspot and keep the gain only if proven

Basis: Google SRE Book, Monitoring Distributed Systems, the four golden signals (https://sre.google/sre-book/monitoring-distributed-systems/).

The four golden signals are latency, traffic, errors and saturation. Track the latency of failed requests separately from successful ones, since a slow error is worse than a fast one. Latency increases are often a leading indicator of saturation, and the 99th percentile over a small window gives an early signal.
1. Choose one hotspot and the metric that defines it (latency percentile, throughput, resource use), and record the measured baseline.
2. Find the cause with a profile or measurement, not by guesswork.
3. Make the smallest change that targets that cause.
4. Measure again under the same conditions; keep the change only if the gain is shown and the tests pass, otherwise revert it.
Report before and after numbers and the conditions.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "speed up the report export"]
