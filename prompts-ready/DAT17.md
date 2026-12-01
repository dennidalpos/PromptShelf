# DAT17: Diagnose missing rows or values in Google Sheets QUERY

Domain: Data and analysis · Category: Data and APIs · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| QUERY formula and input range (`formula`) | textarea | yes | Paste the formula and describe the included header rows. Use a small synthetic sample showing the different cell types. |
| Expected values and missing rows (`expected`) | textarea | yes | State which rows or values should appear, and whether suspect columns represent amounts, dates or identifiers. |
| Sheet locale or earlier fixes (`context`) | textarea | no | Include the sheet locale, any format conversions and a short description of the unexpected result. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Diagnose the Google Sheets QUERY result using Google's function reference. Focus on mixed cell types and header handling.

<formula>
{{formula}}
</formula>
<expected>
{{expected}}
</expected>
{{#context}}
<context>
{{context}}
</context>
{{/context}}

1. Verify the input range and its actual number of header rows. Compare it with the headers argument. If Sheets is inferring the header count, suggest an explicit count consistent with the supplied range, including zero when the range has no headers.
2. Inspect the types used in each relevant column. Visually similar cells can differ in type. QUERY uses the majority type and treats minority-type cells as null. Identify how that can affect the filter, aggregation or displayed values. Mark the diagnosis provisional when a small sample does not establish the majority type.
3. Propose the smallest correction. If normalization is needed, suggest a helper column that preserves meaning, including leading zeroes for identifiers, and flags failed numeric or date conversions. Keep the source data intact and match the supplied locale if writing a formula.
4. Give checks for a row of the majority type, a minority-type or blank cell, and the first data row after the headers.

Do not access or modify the sheet. Use synthetic values in examples.

Output: suspected cause with evidence, a proposed formula or normalization step and expected test results.
```

## Sources

- [QUERY function](https://support.google.com/docs/answer/3093343?hl=en) (Google Docs Editors Help), section: Syntax: data and headers; Examples: Select & where and Headers. Used for: QUERY interprets a mixed column using its majority data type and treats minority-type values as null. Its headers argument specifies how many input rows are headers, with inference when the value is omitted or set to minus one.
