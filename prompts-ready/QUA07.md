# QUA07 — Audit performance with a repeatable benchmark and ranked bottlenecks

Basis: Google SRE Book, Monitoring Distributed Systems, the four golden signals (https://sre.google/sre-book/monitoring-distributed-systems/).

Measure latency, traffic, errors and saturation. Report latency by percentile (the 99th percentile over a small window is an early signal of saturation), keep the latency of failed requests separate from that of successful ones, and note how close each resource is to its upper bound.
1. Define a repeatable benchmark: workload, data, environment, number of runs.
2. Record latency percentiles, throughput, error rate and resource saturation for each scenario.
3. Rank the bottlenecks by their share of the cost, with the evidence for each.
4. Recommend changes in order of expected gain and say how to measure each one.
Output: benchmark definition, results table, ranked bottlenecks, recommendations.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "audit the startup time of the desktop app"]
