# DAT02: Read a PostgreSQL query plan before changing indexes

Domain: Data and analysis · Category: Data and APIs · Kind: analyze · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| EXPLAIN or EXPLAIN ANALYZE output (`plan`) | textarea | yes | Paste the full plan. Add BUFFERS if you can; run it on data of a realistic size. |
| The query (`query`) | textarea | no | The SQL that produced the plan. |
| Tables and existing indexes (`schema`) | textarea | no | Table definitions, row counts and the indexes you already have. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Read the PostgreSQL query plan below and explain what it does and where the time goes, following the "Using EXPLAIN" chapter of the PostgreSQL documentation.

<plan>
{{plan}}
</plan>
{{#query}}
<query>
{{query}}
</query>
{{/query}}
{{#schema}}
<tables_and_indexes>
{{schema}}
</tables_and_indexes>
{{/schema}}

Steps:
1. Describe the plan as a tree: scan nodes at the bottom return raw rows from tables, and the nodes above join, sort or aggregate. Say what each node does and in what order.
2. Say whether the plan comes from EXPLAIN (estimates only) or EXPLAIN ANALYZE (the query was actually executed, with true row counts and times in milliseconds per node). Costs are in arbitrary units set by the planner parameters, so they do not match times. A node's cost includes the cost of its children.
3. If actual values are present, compare the estimated rows with the actual rows: the most important thing to look for is whether the estimates are reasonably close to reality. Remember that with loops greater than 1 the actual time and rows are averages per execution.
4. Point out the nodes that account for most of the cost or time, and the access methods chosen (sequential scan, index scan, bitmap scan, sort, join type), with the filter and index conditions shown.
5. Suggest changes only where the plan supports them, for example an index that matches the condition, or fresh statistics (ANALYZE) when estimates are far off, and say what plan you would expect to see afterwards. A sequential scan is not wrong in itself: say when it is the better choice.
6. Say how to check the change: run EXPLAIN ANALYZE again on realistic data and compare. Warn that EXPLAIN ANALYZE really executes the query, so a statement that changes data should be run inside a transaction that is rolled back.

Rules:
- Base every statement on the plan provided; if the plan or the data size is not enough, say what you need.
- Run nothing and make no edits.

Output: a short description of the plan, a table of the costly nodes (node, estimated, actual, comment), the findings, the suggested changes with expected effect, and how to verify them.
```

## Sources

- [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) (PostgreSQL Documentation), section: 14.1.1 EXPLAIN Basics; 14.1.2 EXPLAIN ANALYZE; 14.1.3 Caveats. Used for: A plan is a tree of nodes with scan nodes at the bottom; cost is in arbitrary planner units and includes children; EXPLAIN ANALYZE executes the query and adds actual times and rows; compare estimated and actual rows; loops report per-execution averages; the planner chooses between sequential, index and bitmap scans according to the data.
