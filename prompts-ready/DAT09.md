# DAT09: Plan data tests for a dbt model: unique, not_null, accepted_values, relationships and custom checks

Domain: Data and analysis · Category: Data and APIs · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The model (`model`) | textarea | yes | Its name, what a row represents, the columns with meaning and where the data comes from. |
| Expectations about the data (`rules`) | textarea | yes | What must always be true, for example unique keys, allowed statuses, links to other models, values that must never be negative. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Plan the data tests for the dbt model below, following the dbt documentation page "Add data tests to your DAG". Propose the YAML and the SQL; do not run anything.

<model>
{{model}}
</model>
<expectations>
{{rules}}
</expectations>

Facts from the page to apply:
- A data test is a SQL select that returns the failing records, those that disprove the assertion; zero rows means the test passes.
- Generic data tests (also called schema tests) are parameterized queries defined in test blocks and applied in .yml files to models, columns, sources, snapshots and seeds. They should make up the bulk of tests because they can be reused.
- dbt ships four generic tests: unique, not_null, accepted_values and relationships (referential integrity with another model).
- Singular data tests are one-off SQL queries saved in the tests directory that return failing rows, with no trailing semicolon, and are not referenced in the model .yml. If the same structure repeats, turn it into a generic test.
- Severity and tags can be configured per test.

Steps:
1. For each expectation, say whether a built-in generic test, a custom generic test or a singular test fits.
2. Write the model .yml entries for the generic tests and the SQL of each singular test, returning the failing rows.
3. Propose a severity for each test (error or warn) with the reason, and tags if useful.
4. List the expectations that data tests cannot cover from the description, and what you need to know.

Rules:
- Use only the model and expectations given; do not invent column names or allowed values.
- Do not change the model itself.

Output: the .yml, the SQL files, and a table (expectation, test, severity, reason).
```

## Sources

- [dbt documentation: Add data tests to your DAG](https://docs.getdbt.com/docs/build/data-tests) (dbt Labs), section: Data tests: singular data tests; generic data tests; the four built-in generic tests. Used for: A dbt data test is a select returning failing rows. Generic tests are reusable and defined in yml on models and columns, dbt ships unique, not_null, accepted_values and relationships, and singular tests are one-off SQL files in the tests directory.
