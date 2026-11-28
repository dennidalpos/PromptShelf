# DAT05: Document a dataset for reuse: metadata, license, provenance, quality, versions

Domain: Data and analysis · Category: Data and APIs · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The dataset (`dataset`) | textarea | yes | What it contains, its columns or structure, how it was collected, how it is published. |
| What you know about its origin and terms (`facts`) | textarea | no | Source, owner, license, update frequency, known quality problems, versions so far. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the documentation of the dataset below so that others can find, understand and reuse it, following the W3C Data on the Web Best Practices.

<dataset>
{{dataset}}
</dataset>
{{#facts}}
<known_facts>
{{facts}}
</known_facts>
{{/facts}}

Steps: produce metadata for both people and computer applications, covering each of these points.
1. Descriptive metadata: the overall features of the dataset and its distributions (what it is, who owns it, topic, formats).
2. Structural metadata: the schema and internal structure of each distribution (columns, types, meaning, units). Use locale-neutral values, or state the locale used (for example for dates and number formats).
3. License: a link to or copy of the license that controls the use of the data.
4. Provenance: complete information about the origins of the data and any changes made to it.
5. Quality: information about data quality and fitness for particular purposes, including known limits and the coverage of the data.
6. Version: a version number or date for the dataset, and a version history that explains the changes of each version.
7. Update frequency: make explicit how often the data is updated, and explain any data that is not available.
8. Format: say which machine-readable, standardized format suits the use, and whether more than one format should be offered.

Rules:
- Use only facts from <dataset> and <known_facts>; for each missing item write "to confirm" and say who can supply it. Never invent a license, an owner or a quality statement.
- Make no edits to files; output the documentation only.

Output: the documentation as a Markdown block with one section per point, then a checklist of the items still to confirm.
```

## Sources

- [Data on the Web Best Practices](https://www.w3.org/TR/dwbp/) (W3C), section: Best Practices 1-8 (metadata, license, provenance, quality, version indicator, version history), 12-13 (formats, locale-neutral values), 21 (data up to date), 22 (data not available), 28 (coverage). Used for: Datasets need metadata for people and machines: descriptive and structural metadata, license, provenance, quality information, a version indicator and history, standardized machine-readable formats, locale-neutral values or stated locale, explicit update frequency, explanation for unavailable data, and an assessment of coverage.
