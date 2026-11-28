# RES01: Check a systematic review manuscript against the PRISMA 2020 checklist

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Manuscript text (`manuscript`) | textarea | yes | Paste the sections you want checked (title, abstract, methods, results, discussion, other information). |
| Type of review (`type`) | text | no | For example original, updated or living review, and the topic (interventions or other). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the systematic review manuscript below against the PRISMA 2020 item checklist (Page et al., BMJ 2021).

{{#type}}
<review_type>
{{type}}
</review_type>
{{/type}}
<manuscript>
{{manuscript}}
</manuscript>

The checklist has 27 items in these sections: Title (1), Abstract (2, see the abstract checklist), Introduction (3 rationale, 4 objectives), Methods (5 eligibility criteria, 6 information sources with last search date, 7 full search strategies, 8 selection process, 9 data collection, 10a/10b data items, 11 risk of bias assessment, 12 effect measures, 13a-13f synthesis methods, 14 reporting bias assessment, 15 certainty assessment), Results (16a/16b study selection, 17 study characteristics, 18 risk of bias in studies, 19 results of individual studies, 20a-20d results of syntheses, 21 reporting biases, 22 certainty of evidence), Discussion (23a-23d), Other information (24a-24c registration and protocol, 25 support, 26 competing interests, 27 availability of data, code and other materials).

Steps:
1. For each item that applies to the sections provided, say whether the manuscript reports it fully, partly or not at all, and quote the location (section or paragraph) without copying long passages.
2. For items not reported or only partly reported, say what is missing, using the wording of the item (for example number of reviewers and whether they worked independently for items 8, 9 and 11).
3. Mark items that cannot be judged because the relevant section was not provided as "not assessable".
4. If the review is updated or living, say that extra considerations may apply, per the statement.

Rules:
- Judge reporting, not scientific quality: PRISMA is a reporting guideline, so do not say whether the review's conclusions are right.
- Use only the text in <manuscript>; never invent numbers, dates or registration details.
- Do not rewrite the manuscript; suggest what to add.

Output: a table (item number, topic, status, location, what to add), then the ten most important gaps in priority order and the sections still to be checked.
```

## Sources

- [The PRISMA 2020 statement: an updated guideline for reporting systematic reviews](https://pmc.ncbi.nlm.nih.gov/articles/PMC8005924/) (BMJ 2021;372:n71 (Page et al.), via PubMed Central), section: Table 1: PRISMA 2020 item checklist. Used for: The PRISMA 2020 statement is a 27-item reporting checklist covering title, abstract, introduction, methods, results, discussion and other information, with sub-items for synthesis, risk of bias, certainty of evidence and registration. It is a guideline for reporting, intended for authors, editors and peer reviewers.
