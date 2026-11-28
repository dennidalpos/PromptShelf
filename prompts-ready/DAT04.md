# DAT04: Diagnose a malformed CSV or JSON file and propose the repair

Domain: Data and analysis · Category: Data and APIs · Kind: analyze · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| File format (`format`) | select: CSV, JSON | yes | Choose the format the file should have. |
| The file or a sample (`sample`) | textarea | yes | Paste the part that fails, including the first lines, and the error message of your parser. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Diagnose why the file below is malformed and propose how to repair it. Expected format: {{format}}. Apply the rules of that format as defined in its RFC.

<file_sample>
{{sample}}
</file_sample>

Rules of CSV (RFC 4180), when the format is CSV:
- Each record is on its own line, ended by a line break (CRLF); the last record may or may not have one.
- An optional header line comes first and should have the same number of fields as the records. Every line should have the same number of fields, and the last field of a record is not followed by a comma.
- Fields are separated by commas; spaces are part of a field.
- A field may be enclosed in double quotes; if it is not, double quotes may not appear inside it. A field that contains a line break, a double quote or a comma should be enclosed in double quotes, and a double quote inside a quoted field is escaped by another double quote.

Rules of JSON (RFC 8259), when the format is JSON:
- A JSON value is an object, an array, a number, a string, or one of the literal names false, null and true, which must be lowercase.
- Strings are in double quotes; quotation marks, backslashes and control characters must be escaped.
- The names within an object should be unique, because software behaves unpredictably with duplicates.
- JSON exchanged between systems must be encoded in UTF-8 and must not start with a byte order mark.

Steps:
1. Find each place where the sample breaks a rule, quote the exact characters and the line, and name the rule.
2. Separate real format errors from data problems that the format allows (for example values that look wrong but are valid).
3. Propose the smallest repair for each error and show the corrected sample. If a repair needs a decision about meaning (for example which of two duplicate names wins), say so and ask.
4. If the sample is too short to be sure, say what else you need.

Rules:
- Do not change valid content; do not invent missing values.
- Make no edits to files; show the repaired text only.

Output: a table of the errors (line, characters, rule broken, repair), then the corrected sample, then open questions.
```

## Sources

- [Common Format and MIME Type for CSV Files (RFC 4180)](https://www.rfc-editor.org/rfc/rfc4180) (IETF), section: 2. Definition of the CSV Format (rules 1-7). Used for: The CSV record, header, field-count, quoting and quote-escaping rules.
- [The JavaScript Object Notation (JSON) Data Interchange Format (RFC 8259)](https://www.rfc-editor.org/rfc/rfc8259) (IETF), section: 3. Values; 4. Objects; 7. Strings; 8.1 Character Encoding. Used for: The JSON value types, lowercase literal names, string escaping, unique object names, and the UTF-8 and no-byte-order-mark requirements.
