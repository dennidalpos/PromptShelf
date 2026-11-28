# IMG09: Check the contrast of text, icons and graphics in a design against WCAG 1.4.3 and 1.4.11

Domain: Images and design · Category: Accessibility · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The elements to check (`elements`) | textarea | yes | List each text, icon, control border or chart element with its foreground color, background or adjacent color (hex values), text size and weight, and whether it is a control or inactive. |
| Context (`context`) | textarea | no | Where it appears (page, component, chart), which states exist (focus, selected, hover) and which elements are decorative. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the elements below against WCAG 2.2 Success Criteria 1.4.3 Contrast (Minimum) and 1.4.11 Non-text Contrast, using the W3C Understanding documents. Compute the contrast ratios from the colors given with the WCAG relative luminance formula and show your working; if a color is missing, ask for it.

<elements>
{{elements}}
</elements>
{{#context}}
<context>
{{context}}
</context>
{{/context}}

Rules to apply, per element:
1. Text: at least 4.5:1 against its background; large text (18 point, or 14 point bold, roughly 24 px and 18.5 px) needs only 3:1. Text that is purely decorative and conveys no information is excluded. Do not round: 4.499:1 fails 4.5:1 and 2.999:1 fails 3:1. When the text is in an image, use the colors in the image.
2. User interface components: the visual information needed to identify that a control is present and how to operate it needs at least 3:1 against the adjacent colors, and so does the information that shows a state such as selected or focused. Inactive controls are exempt.
3. Boundaries: a control needs a visible boundary with 3:1 contrast only when nothing else (such as visible text or a sufficiently contrasting icon) shows that the control is there. Even then a sufficiently contrasting focus indicator is still needed.
4. Graphical objects: the parts of a graphic needed to understand the content (for example chart lines or bars, icons without text) need at least 3:1 against adjacent colors, unless a particular presentation is essential to the information.
5. State changes that never appear next to each other (hover, visited) do not each need 3:1, but a component must not lose contrast with its adjacent colors.
6. Thin lines and shapes can look fainter after anti-aliasing; if a ratio only just passes, recommend a thicker stroke or a stronger color.

Rules:
- Use only the colors and sizes given; show the ratio and the threshold for each element and mark each as pass, fail or needs data.
- Decorative and inactive elements are exempt; say which ones you treated that way.
- Do not propose new brand colors unless the custom directives ask; instead state the minimum change needed.
- Make no edits.

Output: a table (element, colors, ratio, threshold, result, fix), then the three failures that matter most.
```

## Sources

- [Understanding Success Criterion 1.4.3: Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) (W3C WAI), section: Intent; large-scale text; thresholds. Used for: Text needs enough contrast with its background (4.5:1, or 3:1 for large text of 18 pt or 14 pt bold), purely decorative text is excluded, and computed ratios must not be rounded.
- [Understanding Success Criterion 1.4.11: Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) (W3C WAI), section: User Interface Components; Boundaries; Graphical Objects. Used for: Visual information needed to identify controls, their states and the graphic parts needed to understand content must have at least 3:1 contrast with adjacent colors; inactive controls are exempt and a visible boundary is required only when nothing else identifies the control.
