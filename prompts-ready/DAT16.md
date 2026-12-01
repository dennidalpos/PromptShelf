# DAT16: Review schema differences when reading multiple Parquet files with DuckDB

Domain: Data and analysis · Category: Data and APIs · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Parquet files and observed schemas (`files`) | textarea | yes | List representative files or versions, each column name and type, and any known renames or missing fields. |
| Expected output schema (`target`) | textarea | yes | State the canonical names, data types, and fields that may be null or must be present. |
| Current query and DuckDB version (`query`) | textarea | no | Paste the current read query and errors, and specify whether the inputs are loose Parquet files or a managed table format. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review how to read the supplied Parquet files together using the DuckDB documentation on union_by_name. Focus on the resulting schema and missing data.

<files>
{{files}}
</files>
<target>
{{target}}
</target>
{{#query}}
<query>
{{query}}
</query>
{{/query}}

1. Compare file schemas by name, type and meaning. Separate reordered or missing columns from renames and type conflicts. Cross-check the mandatory fields against the target schema.
2. For plain Parquet files, propose read_parquet with union_by_name = true if matching by name meets the need. Show which files will contribute NULL for absent columns. Explain that matching names does not resolve semantic renames or prove type compatibility. For a managed table format, ask about its schema metadata and reader before suggesting a plain-file query.
3. If renames or type changes need deliberate handling, propose explicit aliases or validated casts per input before stacking. Flag conversions that can lose information or conceal bad values.
4. Suggest checks for per-file and total row counts, output types, missing required values and renamed fields. Do not claim a query succeeded.

Use supplied or synthetic filenames only. Do not run queries or rewrite any data.

Output: a schema comparison, a minimal proposed read-only query where supported, and checks for before and after the read.
```

## Sources

- [Vertical Stacking as the Relational Model Intended: UNION ALL BY NAME](https://duckdb.org/2025/01/10/union-by-name) (DuckDB), section: Reading Multiple Files; Data Lakes. Used for: DuckDB's read_parquet function can combine plain files by column name using union_by_name. Missing columns are represented by NULL in affected rows. Lakehouse table formats may instead handle schema evolution through their metadata.
