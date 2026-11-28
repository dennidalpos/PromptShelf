# RES06: Check authorship, acknowledgments and AI-use disclosure against the ICMJE authorship criteria

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Contributions (`contrib`) | textarea | yes | List each person with what they did: design, data, analysis, drafting, review, approval, funding, supervision, editing. |
| Byline, acknowledgments and AI use (`draft`) | textarea | no | The current author list and order, the acknowledgments text, and how AI tools (writing, data analysis, figures) were used. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the authorship plan below against the ICMJE Recommendations section "Defining the Role of Authors and Contributors". Report findings only; the authors, not you or the journal, decide who qualifies.

<contributions>
{{contrib}}
</contributions>
{{#draft}}
<byline_acknowledgments_and_ai_use>
{{draft}}
</byline_acknowledgments_and_ai_use>
{{/draft}}

Steps:
1. For each person, mark each of the four ICMJE criteria as met, not met or unknown, with the contribution that shows it: (a) substantial contributions to the conception or design, or to the acquisition, analysis or interpretation of data; AND (b) drafting the work or revising it critically for important intellectual content; AND (c) final approval of the version to be published; AND (d) agreement to be accountable for all aspects of the work, so that questions about accuracy or integrity are investigated and resolved.
2. Everyone who meets all four should be an author, and anyone who does not meet all four should be acknowledged instead. Note that everyone meeting the first criterion should have the chance to take part in drafting, review and approval, so no one is left out of criteria 2 and 3 as a way to exclude them.
3. Check the acknowledgments: activities that alone do not qualify for authorship include acquiring funding, general supervision or administrative support, and writing assistance, technical editing, language editing and proofreading. Each contribution should be specified, and written permission to be acknowledged is advised because acknowledgment may imply endorsement.
4. AI use: AI tools must not be listed as authors, because they cannot take responsibility. Use for writing assistance belongs in the acknowledgments; use for data collection, analysis or figures belongs in the methods; the use should be described in the cover letter and the work. Humans remain responsible for accuracy, originality, attribution and absence of plagiarism, including in AI-produced text and images.
5. Corresponding author and group authorship: one corresponding author takes primary responsibility for communication with the journal; for a group or consortium byline, name the group and clearly identify the members who are authors and who take responsibility.
6. Order of authors is decided collectively by the author group; disagreements go to the institution, not the journal.

Rules:
- Use only the contributions given; mark unknown criteria as questions for the authors.
- Do not decide who is an author; present the comparison for the authors to settle.
- Make no edits.

Output: a table (person, criteria a to d, proposed status), the acknowledgments to specify, the AI-use statements to place, and the open questions.
```

## Sources

- [Defining the Role of Authors and Contributors](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html) (ICMJE Recommendations), section: Authorship; Non-Author Contributors; Artificial Intelligence (AI)-Assisted Technology. Used for: Authorship requires all four ICMJE criteria (contribution, drafting or critical review, final approval, accountability); others are acknowledged with specified roles and permission; AI cannot be an author and its use must be disclosed in the acknowledgments or methods.
