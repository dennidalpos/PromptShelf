# RES07: Check the funding and conflict-of-interest statements of a manuscript against the ICMJE recommendations

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The statements (`statements`) | textarea | yes | Paste the funding statement and conflict-of-interest or disclosure text from the manuscript. |
| The facts (`facts`) | textarea | yes | Each author's relationships and activities (employment, consulting, stock, honoraria, patents, expert testimony, personal or academic relationships), the funders and their role, and the authors' access to data. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the funding and disclosure statements below against the ICMJE section "Disclosure of Financial and Non-Financial Relationships and Activities, and Conflicts of Interest". Report findings only; whether a relationship is a conflict is for readers and editors to judge, so list it rather than judge it.

<statements>
{{statements}}
</statements>
<facts>
{{facts}}
</facts>

Checks, each marked as met, missing or unclear, with the text that shows it:
1. Each author's relationships and activities that might bias, or be seen to bias, the work are disclosed (the ICMJE Disclosure Form is the standard tool). Financial ones (employment, consultancies, stock, honoraria, patents, paid expert testimony) are the most identifiable, but personal relationships, rivalries, academic competition and intellectual beliefs may also matter. Perceptions of conflict count as much as actual conflicts.
2. Sources of support are named, with the role of each source, if any, in study design, data collection, analysis and interpretation, writing, and any restriction on submitting the report for publication, or a statement that the source had no such role or restriction.
3. The funding statement covers only direct support of the work; support for an individual author's time is reported as such, and general institutional support is kept distinct from direct funding of the work (the ICMJE example: "This study was funded by A; Dr. F's time on the work was supported by B").
4. Authors' access to the study data is stated, with its nature and extent and whether it is ongoing. For a study sponsored by a funder with a financial interest in the outcome, the journal may ask for a signed statement of full access to the data and responsibility for its integrity.
5. There is no agreement with a sponsor that limits the authors' access to the data or their ability to analyze, interpret and publish independently; dictating where to publish violates academic freedom.

Rules:
- Use only the facts given; never invent a relationship; ask for what is missing.
- Failing on purpose to report what the journal's form asks is a form of misconduct under the ICMJE; say so only where a gap in the facts looks like an omission, and phrase it as a question.
- Make no edits.

Output: a table (check, status, evidence, fix), a proposed funding statement and disclosure wording built only from the facts, and the questions for the authors.
```

## Sources

- [Disclosure of Financial and Non-Financial Relationships and Activities, and Conflicts of Interest](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/author-responsibilities--conflicts-of-interest.html) (ICMJE Recommendations), section: Reporting Relationships and Activities; Disclosure of Financial and Non-Financial Relationships. Used for: Authors must disclose all relationships and activities that might bias or seem to bias the work, name funders and their role, state their access to the data, keep direct funding distinct from support for individuals, and avoid sponsor agreements that restrict analysis or publication.
