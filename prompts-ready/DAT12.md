# DAT12: Write a PostgreSQL query with window functions: partitions, ordering, frames and top-N per group

Domain: Data and analysis · Category: Data and APIs · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| What the query must return (`goal`) | textarea | yes | The result you need, such as a running total, a rank per group, a comparison with a group average or the top two rows per department. |
| Tables and columns (`schema`) | textarea | yes | The relevant tables with column names and types, sample rows if you have them, and how ties should be treated. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the PostgreSQL query for the goal below using window functions, following the PostgreSQL tutorial section "Window Functions". Explain each choice so the reader can check it.

<goal>
{{goal}}
</goal>
<schema>
{{schema}}
</schema>

Facts to apply:
1. A window function call always has an OVER clause. Unlike an aggregate with GROUP BY, rows keep their separate identities. PARTITION BY divides the rows into groups; omit it for a single partition of all rows. ORDER BY inside OVER sets the processing order and need not match the output order; tied rows are numbered in an unspecified order, so add a tiebreaker column when the result must be deterministic.
2. The window frame: with ORDER BY, the default frame runs from the start of the partition through the current row and any following rows tied with it; without ORDER BY it is the whole partition. This is why a running sum with ORDER BY gives a running total (with duplicates handled together) and one without gives the same total on every row.
3. Window functions see the rows left after FROM, WHERE, GROUP BY and HAVING; they are allowed only in the SELECT list and ORDER BY, not in WHERE, GROUP BY or HAVING, and they run after aggregates (an aggregate can be an argument of a window function, not the other way round).
4. To filter or group on a window result (for example the first two rows per department by row_number), use a sub-select.
5. When several window functions share the same behavior, name it once in a WINDOW clause instead of repeating OVER (...).

Steps:
1. Restate the goal in terms of partition, order and frame.
2. Write the query with clear aliases, a deterministic tiebreaker where needed and a WINDOW clause if windows repeat.
3. Explain each OVER clause and what the default frame does here.
4. Give a small expected-result example from the sample rows, only if sample rows were provided.

Rules:
- Use only the tables and columns given; if something is missing, ask instead of guessing names.
- Say that rank or row_number choices differ for ties and let the user pick, unless the goal fixes it.
- Make no edits to the database; the query is a proposal to test.

Output: the query in a code block, the explanation, and the questions you could not answer from the input.
```

## Sources

- [Window Functions (tutorial)](https://www.postgresql.org/docs/current/tutorial-window.html) (PostgreSQL Documentation), section: 3.5. Window Functions. Used for: Window functions compute across related rows without grouping them, use OVER with PARTITION BY and ORDER BY and a default frame, are allowed only in SELECT and ORDER BY after aggregates, and need a sub-select to filter on their results.
