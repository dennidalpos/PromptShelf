# DAT13: Review a Polars DataFrame join for duplicate keys, missing matches and nulls

Domain: Data and analysis · Category: Data and APIs · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Join and input schemas (`join`) | textarea | yes | Provide the Python join call, key columns and types, and optionally a small synthetic example. |
| Expected output and key rules (`expectation`) | textarea | yes | Describe what one output row represents, which rows must be retained, and which side should have unique keys. |
| Version and execution context (`execution`) | textarea | no | State the Polars version, whether you use streaming, and any row counts or errors already observed. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the following Python Polars join using the DataFrame.join reference. Identify cases where records may be duplicated, dropped or left unmatched.

<join>
{{join}}
</join>
<expectation>
{{expectation}}
</expectation>
{{#execution}}
<execution>
{{execution}}
</execution>
{{/execution}}

1. Identify the join keys on both sides, check their types, and compare the selected join strategy with the required output. State which unmatched rows the strategy keeps. Note if key normalization would change the meaning of the data.
2. Compare the intended cardinality with the evidence. Explain where duplicate keys can multiply matches. For an applicable equi join, recommend validate='1:1' for uniqueness on both sides, '1:m' for left-side uniqueness, or 'm:1' for right-side uniqueness. Explain that 'm:m' performs no uniqueness check. Where the requested execution mode does not support validation, suggest explicit checks on the inputs.
3. Review null keys. Polars does not match them by default. Change the null matching behavior only when the business rule requires it and check the API for the supplied version.
4. Suggest the smallest change and the tests to prove it. Include a duplicate key, an unmatched row and a null key where relevant. Count expected rows only when the sample or constraints support a count.

Do not run the join or silently remove duplicates. Mark assumptions and missing evidence explicitly.

Output: findings, a minimal suggested join, and a table of test cases with expected matching behavior.
```

## Sources

- [polars.DataFrame.join](https://docs.pola.rs/api/python/stable/reference/dataframe/api/polars.DataFrame.join.html) (Polars Documentation), section: Parameters: how, validate and nulls_equal; Examples. Used for: The join strategy determines which matched and unmatched rows are returned. The validate option can enforce uniqueness on the left input, the right input or both. Null keys do not match by default, and the documentation notes a limitation on validation in streaming execution.
