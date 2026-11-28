# DTA03 — Analyze slow queries and propose indexes and rewrites, without applying

Basis: PostgreSQL documentation, "Using EXPLAIN" (https://www.postgresql.org/docs/current/using-explain.html). Other engines have their own documentation; apply this card to PostgreSQL only.

PostgreSQL builds a query plan for each query, and choosing the right plan for the query structure and the data is critical for performance. EXPLAIN shows the plan the planner chose.
1. Get the slow query, its parameters, the table definitions and the existing indexes.
2. Run `EXPLAIN` and read the plan as a tree of nodes: scan nodes at the bottom (sequential scan, index scan, bitmap index scan) return raw rows, and nodes above them join, aggregate or sort.
3. Read the EXPLAIN ANALYZE section of the documentation before using it, and run it only on a copy or a safe environment. Use a machine-readable format (JSON, XML or YAML) if the output goes to a program.
4. Compare estimated rows with real rows; the planner's costs come from statistics gathered by ANALYZE on random samples, so they are estimates and vary slightly between runs and platforms. Refresh statistics (`VACUUM ANALYZE`) before concluding that the planner is wrong.
5. Find the node that dominates the cost, say why it was chosen, and propose an index or a rewrite for it.
6. Re-run EXPLAIN on a copy with the proposal and compare the plans.

Output: query, plan summary, dominant node, proposal, expected effect, risks of each index (write cost, size).

Mode: read-only. Change nothing; report. Apply no index or rewrite.

Request: [replace this line; e.g. "analyze why the order search is slow"]
