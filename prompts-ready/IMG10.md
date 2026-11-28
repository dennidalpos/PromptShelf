# IMG10: Check that a chart, map, status icon or form does not rely on color alone, against WCAG 1.4.1

Domain: Images and design · Category: Accessibility · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The design (`design`) | textarea | yes | Describe each place where color carries meaning (chart series, status icons, required fields, error states, links, map legends) with the colors used and any other cue already present. |
| Context (`context`) | textarea | no | Where it appears, who uses it and the colors with their hex values if you know them. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the design below against WCAG 2.2 Success Criterion 1.4.1 Use of Color, using the W3C Understanding document. Report findings only; propose the minimum additional cue for each failure.

<design>
{{design}}
</design>
{{#context}}
<context>
{{context}}
</context>
{{/context}}

The criterion: color must not be the only visual means of conveying information, indicating an action, prompting a response or distinguishing a visual element. Examples of information conveyed by color: "required fields are red", "error is shown in red", "Mary's sales are in red, Tom's in blue". Examples of an action indication: a color that marks a link opening in a new window, or an entry that has been updated successfully. An example of prompting a response: highlighting a required form field left blank.

For each place where color carries meaning, mark it as pass, fail or needs data, and say:
1. What the color conveys.
2. Which other visible cue exists (text label, pattern, shape, icon, underline, position). Color-coding is fine when complemented by another visual indication. A cue for assistive technology alone does not pass: the alternative must be visible, because people who cannot tell colors apart may not use assistive technology.
3. Whether the colors also differ in lightness enough to count as an additional distinction: colors that differ in hue and also in relative luminance with a contrast ratio of at least 3:1 (for example light green and dark red) count, and so does inverting foreground and background colors if their contrast is sufficient. But if the content relies on telling a particular color apart (for instance a green outline for valid and red for invalid), an additional visual indicator is required whatever the contrast ratio.
4. Whether the criterion applies at all: it does not apply where color is not used to convey information, indicate an action, prompt a response or distinguish an element. Note that a link styled to look the same as the surrounding text does not fail this criterion, although it is a usability problem.
5. Visited links: browsers provide a color-only cue and authors have very limited control over it, so do not count it as a failure of the page.

Rules:
- Use only the facts given; ask for what is missing (the legend, the second cue, the actual colors).
- This criterion does not address how information reaches assistive technology; mention that 1.1.1, 1.3.1 and 4.1.2 cover that.
- Make no edits.

Output: a table (element, what color conveys, other cue, result, fix) and the three fixes that matter most.
```

## Sources

- [Understanding Success Criterion 1.4.1: Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) (W3C WAI), section: Intent; notes on lightness difference, scope and visited links. Used for: Color must not be the only visual way to convey information, indicate an action or prompt a response; another visible cue is required unless colors differ enough in lightness (3:1), and a color-dependent distinction such as green versus red still needs an extra indicator.
