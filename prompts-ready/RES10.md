# RES10: Prepare a preprint for posting and its handling when submitting to a journal, following the ICMJE preprint guidance

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The preprint plan (`plan`) | textarea | yes | The work, whether a preprint is already posted or planned, the archive, and the journal you will submit to. |
| Archive features (`archive`) | textarea | no | What the archive does: identifies preprints as not peer reviewed, requires disclosures and funding, handles concerns, posts withdrawal notices, links to the published version. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the preprint plan below against the ICMJE section on preprints (within "Overlapping Publications"). Report findings only; the journal sets its own policy.

<preprint_plan>
{{plan}}
</preprint_plan>
{{#archive}}
<archive_features>
{{archive}}
</archive_features>
{{/archive}}

Checks, each marked as met, missing or unclear:
1. Journal policy: posting a preprint may affect a journal's interest in or priority for peer review, and journals should state their preprint policies in their Information for Authors; check that policy before posting.
2. Archive choice: the archive clearly identifies preprints as not peer reviewed; requires authors to document disclosures of interest and funding sources; has a clear process for users to notify administrators about concerns (a public commenting feature is desirable); keeps metadata and posts withdrawal notices with timing and reason for withdrawn preprints; and lets authors indicate when the preprint has been published in a peer-reviewed journal.
3. Submission: tell the journal the work has been posted and give the link, whether before submission or during review; it also helps to say in the manuscript (for example in the introduction) that a preprint exists and how reviewers can find it.
4. Versions: the authors, not the editors, make sure the preprint is amended to point readers to later versions, including the published article. Do not post the published article or interim versions produced during peer review that incorporate the journal's feedback.
5. Citing preprints: the reference must clearly say it is a preprint (the word "preprint" after the citation), with the link and DOI if issued; cite the published article instead whenever one exists; be careful with preprints never published after a long time.
6. Public health emergencies: information with immediate public health implications should be shared without worrying that it will preclude later journal consideration.

Rules:
- Use only the facts given; ask about the journal's own policy if it is not stated.
- Make no edits.

Output: a table (check, status, evidence, action), the text of the preprint notice to include in the manuscript or cover letter, and the open questions.
```

## Sources

- [Overlapping Publications](https://www.icmje.org/recommendations/browse/publishing-and-editorial-issues/overlapping-publications.html) (ICMJE Recommendations), section: Preprints: Choosing a Preprint Archive; Submitting Manuscripts That Are in Preprint Archives; Referencing Preprints. Used for: Authors should choose archives that label preprints as not peer reviewed and require disclosures, tell the journal about any posted preprint with a link, keep the preprint pointing to later versions, and cite the published article or mark the reference as a preprint.
