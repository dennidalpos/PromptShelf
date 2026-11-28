# IMG04: Interpret an image's Content Credentials report

Domain: Images and design · Category: Content provenance · Kind: analyze · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Content Credentials report (`report`) | textarea | yes | Paste the validator result, including any signer, edits and warnings shown. |
| Publication context (`purpose`) | textarea | yes | Explain what you intend to say about the image. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Interpret the supplied C2PA Content Credentials report for the planned publication.

<report>{{report}}</report>
<context>{{purpose}}</context>

Summarize the reported signer, validation status, and provenance assertions. Attribute each finding to the report and mark omitted or unverified details. Identify gaps without assuming an edit occurred, since some tools can edit an image without updating its provenance. List factual claims about the depicted scene that require independent evidence. Draft a short publication note limited to what the report supports.
```

## Sources

- [C2PA and Content Credentials Explainer](https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html) (C2PA), section: §§ 7.2.1–7.2.2 · Provenance. Used for: An edit can go unrecorded when a tool does not update Content Credentials. Provenance can provide evidence about how an asset originated or changed, but it does not establish the factual accuracy of what the asset depicts.
