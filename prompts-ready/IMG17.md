# IMG17: Review how an SVG scales, aligns or crops in its viewport

Domain: Images and design · Category: Image delivery · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| SVG markup and embedding (`markup`) | textarea | yes | Paste the opening svg element and relevant HTML or CSS. Include the viewBox, viewport dimensions and clipping settings if known. |
| Desired fit and alignment (`goal`) | textarea | yes | Describe which parts must remain visible, whether empty space or cropping is acceptable and where to align the graphic. |
| Viewport sizes and observed issues (`examples`) | textarea | no | Give representative sizes and describe any clipping, padding or distortion already observed. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the SVG layout using the W3C rules for viewBox and preserveAspectRatio.

<markup>
{{markup}}
</markup>
<goal>
{{goal}}
</goal>
{{#examples}}
<examples>
{{examples}}
</examples>
{{/examples}}

1. Identify the SVG viewport and the user-space rectangle defined by viewBox. Compare their aspect ratios at the supplied sizes. Check whether the white space is already inside the viewBox or comes from fitting it into the viewport. Ask for the artwork bounds if the supplied markup does not establish them.
2. Explain the current alignment and scaling. For an SVG with a viewBox, the default xMidYMid meet centers the rectangle and fits it entirely. A slice value covers the viewport at the same aspect ratio and may place content outside it. A none value allows non-uniform scaling. Note whether clipping follows from the actual embedding and overflow settings.
3. Propose the smallest attribute or layout change that matches the stated goal. Preserve existing graphic paths and accessibility information. List checks at one wide and one tall viewport, and indicate which regions must remain visible.

Use the supplied evidence. Do not fetch or render assets, modify files, or claim to have tested the result.

Output: a diagnosis, the proposed markup change, and expected results by viewport.
```

## Sources

- [SVG 1.1: Coordinate Systems, Transformations and Units](https://www.w3.org/TR/SVG11/coords.html#PreserveAspectRatioAttribute) (W3C), section: 7.2 The initial viewport; 7.7 The viewBox attribute; 7.8 The preserveAspectRatio attribute. Used for: The viewBox maps a rectangle in user coordinates to the viewport. Centered meet fits the whole rectangle by default, slice covers the viewport while preserving proportions, and none permits separate horizontal and vertical scales.
