# DAT06: Choose the PostgreSQL index type for a query: B-tree, hash, GiST, GIN, BRIN or other

Domain: Data and analysis · Category: Data and APIs · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The queries (`queries`) | textarea | yes | The SQL (or WHERE and ORDER BY clauses) the index should serve, and how often each runs. |
| The table and column types (`table`) | textarea | yes | Column names with types (arrays, ranges, geometric, text, timestamps), approximate row count and how rows are inserted or updated. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Choose the PostgreSQL index type for the queries below, following the PostgreSQL documentation page "Index Types". Propose the CREATE INDEX statements; do not run anything.

<queries>
{{queries}}
</queries>
<table>
{{table}}
</table>

Facts from the page to apply:
- B-tree is the default and fits the most common cases: equality and range comparisons (< <= = >= >, BETWEEN, IN, IS NULL) on sortable data, retrieving data in sorted order, and LIKE or ~ patterns that are constant and anchored at the start (not '%bar'); outside the C locale pattern matching needs a special operator class.
- Hash indexes only handle simple equality.
- GiST is an infrastructure whose operators depend on the operator class (for example two-dimensional geometric types and nearest-neighbor searches with ORDER BY ... LIMIT).
- SP-GiST supports non-balanced structures such as quadtrees, k-d trees and tries, and also nearest-neighbor searches for some operator classes.
- GIN are inverted indexes for values with several components, such as arrays, efficient for tests of the presence of component values (@>, <@, =, &&).
- BRIN stores summaries of consecutive block ranges and is most effective when column values correlate with the physical order of the table.
- Each clause must use operators suitable for the index type; others are not considered.

Steps:
1. For each query, list the indexable clauses and their operators.
2. Pick the index type for each and say why, using only the facts above; name the operator class when the type needs one.
3. Write the CREATE INDEX statements, and say how to confirm with EXPLAIN that the planner uses the index, noting that the planner may still prefer another plan.
4. List what you could not decide from the description and what to measure.

Rules:
- Base the choice on the clauses and operators given; do not invent statistics about the data.
- Suggest no changes to the data or to the queries unless asked.

Output: a table (query, clause and operator, index type, statement, reason) and the open questions.
```

## Sources

- [PostgreSQL documentation: 11.2. Index Types](https://www.postgresql.org/docs/current/indexes-types.html) (PostgreSQL Global Development Group), section: 11.2 Index Types (B-tree, Hash, GiST, SP-GiST, GIN, BRIN). Used for: B-tree is the default for equality, range and sorted access; hash handles only equality; GiST and SP-GiST support operator-class-specific searches including nearest-neighbor; GIN suits multi-valued data like arrays; BRIN fits columns correlated with physical row order. Clauses must use operators the index type supports.
