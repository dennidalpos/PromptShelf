# RES12: Draft or check a retraction or expression of concern notice against the ICMJE recommendations

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The case (`case`) | textarea | yes | The article (title and full citation), what is wrong (fabrication, falsification, plagiarism, honest error, undisclosed relationships, inappropriate methodology), the status of any investigation, and who is writing the notice. |
| Existing notice (`draft`) | textarea | no | Paste a draft notice to check, or leave empty to draft one. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft or check the retraction or expression of concern below, following the ICMJE section "Scientific Misconduct, Expressions of Concern, and Retraction". State only what the facts establish; an allegation is not a finding.

<case>
{{case}}
</case>
{{#draft}}
<existing_notice>
{{draft}}
</existing_notice>
{{/draft}}

Steps:
1. Say which notice fits the facts: an expression of concern while procedures are under way, a retraction when an investigation proves scientific misconduct (or when inappropriate methodology compromises the integrity of the work), or neither (where no misconduct is proven the exchange of letters to the editor may be enough). Misconduct includes data fabrication, data falsification (including deceptive manipulation of images), purposeful failure to disclose relationships and activities, and plagiarism.
2. Check the process: when concerns arise the editor starts the procedures set out by bodies such as the Committee on Publication Ethics (COPE), considers informing institutions and funders, and, if an institution investigates, seeks the outcome and tells readers where appropriate.
3. Check the notice itself: it is not just a letter to the editor; it is prominently labelled, on a page included in a table of contents so it is indexed, and has the title of the original article in its heading; it explains why the article is being retracted and gives a complete citation; ideally its authors are the same as those of the article, but the editor or other responsible persons may write it where they are unwilling or unable.
4. Check the online handling: the retraction and the original article are linked in both directions, the retracted article is clearly labelled as retracted in every form (abstract, full text, PDF) and stays in the public domain.
5. Note that the validity of other work by the author of a fraudulent paper cannot be assumed: editors may ask the institution for assurance or publish an announcement of concern.

Rules:
- Use only the facts given; do not state that misconduct occurred unless the facts say an investigation proved it; use neutral wording and do not name individuals beyond the article's authors.
- This is not legal advice; defamation and institutional procedures vary, so a publisher's legal adviser should review.
- Make no edits to the published article.

Output: the notice type and reason, the draft or the corrected notice, a checklist of the labelling and linking items, and the open questions.
```

## Sources

- [Scientific Misconduct, Expressions of Concern, and Retraction](https://www.icmje.org/recommendations/browse/publishing-and-editorial-issues/scientific-misconduct-expressions-of-concern-and-retraction.html) (ICMJE Recommendations), section: Scientific Misconduct, Expressions of Concern, and Retraction. Used for: Retractions and expressions of concern must be prominently labelled, indexed, titled after the original, explain the reasons with a full citation, and be linked both ways with the original, which stays public and labelled as retracted; misconduct allegations follow COPE procedures.
