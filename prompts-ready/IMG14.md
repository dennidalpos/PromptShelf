# IMG14: Draft an attribution credit for a Creative Commons image

Domain: Images and design · Category: Content provenance · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Image and license details (`image`) | textarea | yes | Provide the title if available, the credited creator, the original source URL, and the exact Creative Commons license and version shown. |
| Planned publication (`use`) | textarea | yes | Describe where the image will appear and any crop, overlay, retouching or other changes. |
| Existing credit or instructions (`credit`) | textarea | no | Paste the current credit or any attribution preferences and notices provided with the work. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft an image credit using Creative Commons' recommended attribution practices.

<image>
{{image}}
</image>
<use>
{{use}}
</use>
{{#credit}}
<credit>
{{credit}}
</credit>
{{/credit}}

1. Identify the title if available, the creator name or pseudonym provided, the original source and the exact license version. Preserve relevant notices and use the provided source and license links. Mark missing or conflicting details for verification.
2. Describe any modifications in the credit. If the planned use or changes may raise a license issue, such as sharing a possible adaptation under a NoDerivatives license, flag the question for review before publication. An attribution by itself does not establish permission.
3. Draft a visible credit suited to the medium, such as a caption or a clearly linked credits page. Keep identification of each image clear and leave alt text available for the image's accessible description.

Use only the supplied evidence. Do not invent author names, URLs or license terms.

Output: proposed credit, where to place it, and evidence or permissions still to verify.
```

## Sources

- [Recommended practices for attribution](https://wiki.creativecommons.org/Recommended_practices_for_attribution) (Creative Commons), section: Basic components of attribution; Attributing an image; Common pitfalls. Used for: Creative Commons recommends crediting the title when available, the author, the original source and the specific license. Its image examples identify modifications, and the guide recommends visible attribution rather than putting the credit only in alt text or file metadata.
