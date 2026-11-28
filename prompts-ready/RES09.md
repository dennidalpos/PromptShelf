# RES09: Check a manuscript for duplicate submission and prior or duplicate publication, and prepare the cover-letter disclosure

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The manuscript (`work`) | textarea | yes | Title, what it reports (new analysis, secondary analysis, translation...), and the journal you plan to submit to. |
| Related material (`history`) | textarea | yes | Every related publication, submission, preprint, abstract, poster, report or press coverage, with dates and what they contain. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the manuscript below for duplicate submission and for prior or duplicate publication, following the ICMJE section "Overlapping Publications", and draft the disclosure for the cover letter. Report findings only; the editor decides how to handle the submission.

<manuscript>
{{work}}
</manuscript>
<related_material>
{{history}}
</related_material>

Steps:
1. Duplicate submission: the same manuscript, in the same or another language, must not be submitted to more than one journal at the same time. Check the history for any parallel submission.
2. Duplicate and prior publication: duplicate publication is a paper that overlaps substantially with one already published without clear, visible reference to it; prior publication can include information released into the public domain. Compare each related item with the manuscript and classify it as: no issue, must be disclosed, or a concern.
3. Items that do not prevent consideration: a complete report following a preliminary report such as a letter, a preprint, or an abstract or poster shown at a scientific meeting; data in reports by health technology assessment agencies or regulators; a paper presented at a meeting but not published in full; trial results posted in a qualifying registry as a brief structured abstract or tables. Note that press coverage of a scheduled meeting is usually fine, but extra data tables or figures can make it a breach, and that outside-meeting dissemination can lower the priority editors give to the work.
4. Accepted secondary publication: only with approval of both editors, respecting the primary publication's priority interval, for a different readership, faithful to the primary version, with a note and citation of the primary reference and a title that shows it is secondary.
5. Same database: manuscripts from the same data set (including systematic reviews of the same evidence) are considered independently but must add substantially to each other and cite earlier publications from the data set.
6. Public information: sharing the content of an accepted but unpublished paper with the media, agencies or manufacturers can violate journal policy, unless it concerns public health hazards and is agreed in advance with the editor.
7. Draft the cover-letter statement that names the related work, says how the manuscript differs, and offers copies of the related material; if there is nothing to disclose, say so.

Rules:
- Use only the history given; ask for what is missing (dates, versions, text overlap).
- Do not advise how to hide or reword overlapping material; the ICMJE expects disclosure, and undisclosed duplicate publication risks rejection or retraction.
- Make no edits to the manuscript.

Output: a table (item, relation to the manuscript, status, action), the draft cover-letter statement, and the open questions.
```

## Sources

- [Overlapping Publications](https://www.icmje.org/recommendations/browse/publishing-and-editorial-issues/overlapping-publications.html) (ICMJE Recommendations), section: Duplicate Submission; Duplicate and Prior Publication; Acceptable Secondary Publication; Manuscripts Based on the Same Database. Used for: Manuscripts must not be submitted to several journals at once, overlapping prior work must be clearly disclosed to the editor with copies, preliminary reports and preprints do not bar a full report, and secondary publication needs both editors' approval and a clear note.
