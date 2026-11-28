# IMG03: Write the alt text of an icon, logo or image inside a link or button

Domain: Images and design · Category: Accessibility · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The link or button (`element`) | textarea | yes | Paste its HTML, or describe it: the image, any text next to it, and what happens when it is used. |
| Destination or action (`destination`) | text | yes | Where the link goes or what the button does. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the text alternative for the functional image below, following the W3C WAI tutorial on functional images. A functional image starts an action rather than conveying information, as in buttons and links.

<element>
{{element}}
</element>
Destination or action: {{destination}}

Steps:
1. Write alt text that conveys the action that will be initiated, the purpose of the image, and not a description of the image: for example "print this page" and not "(image of) printer", "search" and not "magnifying lens", "Example.com home" and not "Example.com logo".
2. If the image is the only content of a link, give alt text that indicates where the link goes (for a logo linking to the home page, the site name and "home").
3. If the image sits next to text that already says the same thing (for example a logo inside link text), use an empty alt (alt="") so a screen reader does not repeat it, and keep the image inside the same link if it should be part of the clickable area.
4. If the image adds information that the link text does not give (for example an icon that tells that the link opens in a new window, or a file-type icon), give alt text that conveys that meaning ("new window", "PDF").
5. Explain the risk of a missing or empty alt on a functional image: screen readers will usually announce the file name, the image URL or the link address, which does not help users understand the action.

Rules:
- Use only what <element> and the destination say; if the action is unclear, ask.
- Make no edits to the page.

Output: the case that applies and why, the alt text (or alt=""), and the corrected HTML.
```

## Sources

- [Functional Images](https://www.w3.org/WAI/tutorials/images/functional/) (W3C Web Accessibility Initiative), section: Functional images; Examples 1-3. Used for: The alt text of a functional image conveys the action it starts, not a description; a lone image in a link gives the destination; an image duplicating adjacent link text gets an empty alt; an icon adding information gets that information; missing alt makes screen readers announce file names or URLs.
