# IMG11: Inventory the non-text content of a page and decide what text alternative each type needs, against WCAG 1.1.1

Domain: Images and design · Category: Accessibility · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The non-text content (`content`) | textarea | yes | List each non-text item: images, charts, icons, buttons made of images, audio, video, animations, CAPTCHA, tests or exercises, artwork, invisible tracking pixels. |
| The page (`page`) | textarea | no | What the page is for, its language, and what each item does there. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Go through the non-text content below and decide what text alternative each item needs, following WCAG 2.2 Success Criterion 1.1.1 Non-text Content (Understanding document). Report findings only.

<non_text_content>
{{content}}
</non_text_content>
{{#page}}
<page>
{{page}}
</page>
{{/page}}

For each item, choose the case that fits and say what the text alternative should do:
1. Informative non-text content (pictures, charts, diagrams, animations): a text alternative that conveys the same information, short or long as needed (prerecorded audio-only and video-only are covered here).
2. A control or something that accepts input (an image used as a submit button, an image map): a name that describes its purpose, so the person knows what it is and why it is there.
3. Time-based media: a text alternative that describes it or gives its title, so users know what it is; the media itself is made accessible through the time-based media criteria (guideline 1.2).
4. Live audio-only and live video-only: a descriptive label.
5. A test or exercise that must be presented in non-text form (a hearing test, a visual skill exercise): a text alternative that describes the purpose, not one that gives the answer.
6. Content made mainly for a sensory experience (a symphony, a work of art): a descriptive label and, where possible, extra description, with the reason for including it if known.
7. CAPTCHA: a text alternative that describes its purpose, plus alternative forms in different modalities (at least two forms, such as visual and audio). The recommendations go further (more modalities, human support, no CAPTCHA for authorized users).
8. Decoration, formatting or invisible content (spacer images, tracking pixels, an ornamental swirl): implemented so assistive technology ignores it; adding alt text only distracts screen reader users.

Also check: the text alternative is in the human language of the page content.

Rules:
- Use only the items given; do not invent what an image shows.
- Where the purpose of an item is unclear, ask instead of guessing; the author decides whether it is informative or decorative.
- Make no edits.

Output: a table (item, case, what the alternative must do, markup note, questions) and the items that need a separate alt-text task.
```

## Sources

- [Understanding Success Criterion 1.1.1: Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) (W3C WAI), section: Intent; Additional information. Used for: Non-text content needs a text alternative of the right kind: equivalent information, a name for controls, a descriptive label for time-based media, tests, sensory content and CAPTCHA, and assistive technology should ignore pure decoration.
