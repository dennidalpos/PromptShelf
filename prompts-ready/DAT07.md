# DAT07: Design multicolumn and partial PostgreSQL indexes for a set of queries

Domain: Data and analysis · Category: Data and APIs · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The queries (`queries`) | textarea | yes | The SQL or WHERE clauses to speed up, with how often each runs. |
| The data (`data`) | textarea | yes | Table definition, row count, how many distinct values the main columns have, and which values are common or rarely queried. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Design multicolumn and partial indexes for the queries below, following the PostgreSQL documentation pages "Multicolumn Indexes" and "Partial Indexes". Propose the CREATE INDEX statements; do not run anything.

<queries>
{{queries}}
</queries>
<data>
{{data}}
</data>

Facts from the pages to apply:
- A multicolumn B-tree index can serve conditions on any subset of its columns but is most efficient with constraints on the leading (leftmost) columns: equality on leading columns plus an inequality on the first column without equality limits the scanned portion of the index; constraints on columns to the right are checked in the index but do not necessarily narrow the scan. A skip scan may help when the leading column has few distinct values.
- A multicolumn GiST index depends mainly on its first column; GIN and BRIN work the same whichever columns the query uses.
- Multicolumn indexes should be used sparingly: in most cases a single-column index is enough, and indexes with more than three columns are unlikely to help unless the use of the table is extremely stylized.
- A partial index covers only the rows that satisfy a predicate. Uses: avoid indexing common values (those above a few percent of the rows, which the planner would not use the index for anyway), exclude values the workload does not care about, or enforce uniqueness over a subset with a unique partial index.
- A query can use a partial index only if its WHERE condition implies the index predicate, so the predicate must match the queries; common-value partial indexes suit stable distributions and need recreating when the distribution changes.

Steps:
1. For each query, decide whether a single-column index, a multicolumn index (and its column order) or a partial index fits, with the reason from the facts.
2. Check that every partial index predicate is implied by the WHERE clause of the queries it should serve.
3. Write the CREATE INDEX statements and merge indexes that serve more than one query when the facts allow.
4. State the cost of each index (space and slower writes) and what to measure with EXPLAIN before keeping it.

Rules:
- Use only the queries and data given; do not invent statistics.
- Prefer fewer indexes; say when no new index is justified.

Output: a table (query, index, reason, cost), the statements and the open questions.
```

## Sources

- [PostgreSQL documentation: 11.3. Multicolumn Indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html) (PostgreSQL Global Development Group), section: 11.3 Multicolumn Indexes. Used for: A multicolumn B-tree is most efficient when constraints sit on the leading columns, GIN and BRIN do not depend on column order, and multicolumn indexes should be used sparingly, rarely beyond three columns.
- [PostgreSQL documentation: 11.8. Partial Indexes](https://www.postgresql.org/docs/current/indexes-partial.html) (PostgreSQL Global Development Group), section: 11.8 Partial Indexes (Examples 11.1 to 11.3). Used for: A partial index covers rows matching a predicate to skip common or uninteresting values or to enforce uniqueness on a subset, and a query can use it only if its WHERE condition implies the predicate.
