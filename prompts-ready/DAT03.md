# DAT03: Define data quality expectations for a dataset and how to validate them

Domain: Data and analysis · Category: Data and APIs · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The dataset (`dataset`) | textarea | yes | Name, where it lives, its columns and what each one means, with a few sample rows. |
| What the data is used for (`use`) | text | no | The decisions, reports or models that depend on it, and what a bad value would cost. |
| Validation tool (`tool`) | text | no | For example Great Expectations, SQL checks, dbt tests. Leave empty for tool-neutral rules. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Define the data quality expectations for the dataset below and a plan to validate them, using the model of Great Expectations: an expectation is a verifiable assertion about data, and a suite groups expectations.

<dataset>
{{dataset}}
</dataset>
{{#use}}
<use_of_the_data>
{{use}}
</use_of_the_data>
{{/use}}
{{#tool}}
Validation tool: {{tool}}
{{/tool}}

Steps:
1. Describe the data source and the batches of records to validate (for example a table, or the records of each day), so it is clear what data is checked against which expectations.
2. Write the expectations as verifiable assertions, one per line, each with the column or table it covers, the quality it checks (for example completeness, uniqueness, allowed values, ranges, format) and why it matters for the use of the data. Group them into suites by use case: you may define several suites for the same data.
3. Mark each expectation as one you can state from the information given or as a guess to be confirmed against the real data.
4. Say how validation runs: where it is triggered (interactive exploration or a scheduled production run), what result is produced, and which action follows a failure (for example a notification to the owner).
5. Say where the results and the suite definitions are documented in a human-readable form.
6. If a tool is named, show each expectation in that tool's syntax; otherwise write them tool-neutral.

Rules:
- Do not invent columns, ranges or business rules; ask or mark as unconfirmed.
- Make no edits and run nothing.

Output: the data source and batches, the suites with their expectations as a table (suite, expectation, column, rationale, status), the validation run plan, and the open questions.
```

## Sources

- [GX Core overview](https://docs.greatexpectations.io/docs/core/introduction/gx_overview/) (Great Expectations documentation), section: GX Core components and workflows; The pattern of a GX workflow (connect to data, define Expectations, run Validations); Customize GX Core workflows. Used for: An Expectation is a verifiable assertion about data and an Expectation Suite groups them; several suites may cover the same data; a workflow connects to data, defines expectations and runs validations, producing results that can trigger actions and be written to human-readable data docs.
