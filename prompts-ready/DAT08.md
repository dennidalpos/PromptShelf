# DAT08: Review the constraints of a PostgreSQL table: keys, nulls, checks and foreign key actions

Domain: Data and analysis · Category: Data and APIs · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The table definitions (`ddl`) | textarea | yes | Paste the CREATE TABLE statements (and ALTERs) of the tables concerned. |
| The business rules (`rules`) | textarea | yes | Rules the data must follow: what is unique, what is required, valid ranges, what happens when a parent row is deleted. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the table definitions below against the PostgreSQL documentation page "Constraints". Propose ALTER statements; do not run anything.

<ddl>
{{ddl}}
</ddl>
<business_rules>
{{rules}}
</business_rules>

Checks, each marked as met, missing or unclear, with the table and column:
1. Primary key: each table has a column or group of columns that identifies rows; it is unique and not null, and creates a unique B-tree index automatically.
2. Not-null: the documentation notes that in most designs the majority of columns should be not null; list nullable columns and say whether the rules allow null.
3. Unique: each rule of uniqueness is a unique constraint (for a group of columns, the combination is unique). By default nulls are not equal, so duplicates are possible when a column is null; say whether NULLS NOT DISTINCT is needed. A rule that covers only some rows needs a unique partial index.
4. Check constraints: valid ranges and relations between columns (for example discounted price below regular price) are check constraints, given a name so error messages are clear. Table constraints can express what a column constraint cannot.
5. Foreign keys: every reference between tables has one. For each, the ON DELETE action fits the rules: RESTRICT or NO ACTION when the tables are independent objects, CASCADE when the child cannot exist without the parent, SET NULL or SET DEFAULT only if the result still satisfies the other constraints. Null foreign key columns skip the check unless MATCH FULL or NOT NULL is used; ON UPDATE is considered as well.
6. Exclusion constraints, where rows must not overlap according to an operator.

Rules:
- Use only the definitions and rules given; list what you need to know instead of guessing.
- Warn that adding a constraint to a table with existing data can fail and that the data must be checked first; propose a query to find violating rows.

Output: a table (table, column, check, status, proposed statement) and the queries to find existing violations.
```

## Sources

- [PostgreSQL documentation: 5.5. Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) (PostgreSQL Global Development Group), section: 5.5 Constraints: check, not-null, unique, primary keys, foreign keys (ON DELETE and ON UPDATE actions, MATCH FULL), exclusion. Used for: Primary keys are unique and not null, unique constraints treat nulls as distinct by default, check constraints express column rules and should be named, and foreign key ON DELETE actions should match whether child rows can exist independently of the parent.
