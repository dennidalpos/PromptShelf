# IMG16: Review whether to assign or convert an ICC color profile in Photoshop

Domain: Images and design · Category: Color management · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Source artwork and profile (`asset`) | textarea | yes | List the files, color modes, and known embedded or original profiles. Mark untagged files or uncertain profiles. |
| Destination and export format (`delivery`) | textarea | yes | State the intended use, required destination profile and format. Include any instructions supplied by the recipient. |
| Observed color differences (`symptoms`) | textarea | no | Describe the color changes, the apps where they occur and any assignments, conversions or exports already tried. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the color-profile workflow for the supplied artwork using Adobe Photoshop's guidance on profile assignment, conversion and embedding.

<asset>
{{asset}}
</asset>
<delivery>
{{delivery}}
</delivery>
{{#symptoms}}
<symptoms>
{{symptoms}}
</symptoms>
{{/symptoms}}

1. Identify the source profile evidence and the intended destination. If the file is untagged, suggest assigning a source profile only when there is evidence of how the pixels were encoded. If that evidence is absent, mark the interpretation as unknown.
2. Use Assign Profile when the same color numbers need a different interpretation. Use Convert to Profile when translating a known source to a required destination while aiming to preserve appearance. Explain what changes in each case and what may still shift with a smaller destination gamut.
3. Propose a preview and export check. Confirm the named destination profile, whether the delivery format supports embedding, and whether the recipient specifies a different policy. Preserve the master file and recommend checking a copy in the intended workflow.

Do not edit files or guess a profile when requirements are missing.

Output: a table of file, source evidence, proposed operation, destination and verification step.
```

## Sources

- [Change a document's color profile](https://helpx.adobe.com/photoshop/desktop/adjust-color/color-profiles/change-a-documents-color-profile.html) (Adobe Photoshop Help), section: Assign or remove a color profile; Convert colors to another color profile; Embed a color profile when saving. Used for: Assignment changes how existing color values are interpreted. Conversion changes those values to retain appearance as closely as possible in the destination space. Embedding the profile lets compatible software interpret the saved file.
