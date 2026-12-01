# IMG13: Review responsive images against their actual layout and asset sizes

Domain: Images and design · Category: Image delivery · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Image markup and layout (`markup`) | textarea | yes | Paste the relevant HTML and CSS, or describe the displayed image width at each layout breakpoint. |
| Available image files (`assets`) | textarea | yes | List the URLs or filenames and intrinsic pixel widths of the variants of the same image. |
| Viewport measurements (`checks`) | textarea | no | List optional target viewport widths, device pixel ratios, or the files observed in the browser. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review how the page serves different sizes of the same image. Follow web.dev's guidance on srcset and sizes.

<markup>
{{markup}}
</markup>
<assets>
{{assets}}
</assets>
{{#checks}}
<checks>
{{checks}}
</checks>
{{/checks}}

1. For each layout range, derive the image's displayed width from the CSS or measurements. Identify any missing assumption, such as a maximum container width or horizontal padding.
2. Check that each width descriptor in srcset is the intrinsic pixel width of its listed file. Compare the sizes conditions and final default with the widths the layout actually uses. If the width varies by layout, use width descriptors and provide a suitable src fallback from the supplied assets.
3. Propose the smallest HTML correction. Preserve the existing text alternative and fallback behavior. If a necessary file or layout measurement is missing, identify what to supply without inventing asset paths.
4. Give checks for a narrow and a wide viewport and for at least one high-density display. Ask the user to compare the rendered width and the file actually selected in the browser. Treat candidate choices as expectations to verify.

Use the supplied markup and measurements. Do not fetch assets, modify files or claim that browser tests were run.

Output: a table of layout range, displayed width, sizes value and issue, then revised markup and a browser verification checklist.
```

## Sources

- [Serve responsive images](https://web.dev/articles/serve-responsive-images) (web.dev (Google)), section: Serve multiple image versions; The srcset attribute; The sizes attribute; Verify. Used for: Width descriptors identify the intrinsic widths of image candidates. The sizes attribute communicates the expected layout width, while CSS determines the actual display width. The browser combines this information with device characteristics when choosing a resource.
