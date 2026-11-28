# LLM04: Check which Article 50 transparency duties of the EU AI Act may apply to an AI system

Domain: AI and LLM · Category: AI transparency · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The AI system (`system`) | textarea | yes | What it does, who it talks to or what it produces (text, audio, image, video), and your role (provider or deployer). |
| How it is used (`use`) | textarea | yes | Where it is offered, whether outputs are published, edited by humans or used in a work that is artistic or satirical. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check which transparency duties of Article 50 of the EU AI Act may apply to the AI system below, using the text published by the European Commission AI Act Service Desk. This is a screening aid, not legal advice: the Service Desk says its summaries are not legally binding.

<ai_system>
{{system}}
</ai_system>
<use>
{{use}}
</use>

Steps, one per paragraph of Article 50. For each, say whether it may apply, why, and what facts are missing:
1. Paragraph 1 (providers): systems meant to interact directly with people must be designed so that the people are informed they are interacting with an AI system, unless this is obvious to a reasonably well-informed, observant and circumspect person in the context.
2. Paragraph 2 (providers): systems generating synthetic audio, image, video or text must mark outputs in a machine-readable format so they are detectable as artificially generated or manipulated; the text carves out assistive functions for standard editing or tools that do not substantially alter the input.
3. Paragraph 3 (deployers): emotion recognition or biometric categorisation systems require informing the exposed people and processing personal data in line with data protection law.
4. Paragraph 4 (deployers): deep fakes, meaning image, audio or video content, must be disclosed as artificially generated or manipulated; for evidently artistic, creative, satirical or fictional works the duty is limited to disclosing it in an appropriate way that does not hamper enjoyment of the work.
5. Remind the reader that information must be provided clearly and in an accessible way, and that exceptions exist (for example for systems authorised by law to detect or prosecute crime).

Rules:
- Treat the official text as the authority; tell the reader to read Article 50 and the Commission guidance for their case and to consult a qualified lawyer.
- Do not state that the system is compliant or non-compliant; use "may apply" and "does not seem to apply on these facts".
- Do not cover other parts of the AI Act unless the reader asks, and say when a question falls outside Article 50.

Output: a table (paragraph, role concerned, may apply, reason, missing facts), suggested wording for the user-facing notice where one is needed, and the questions to settle with a lawyer.
```

## Sources

- [Article 50: Transparency obligations for providers and deployers of certain AI systems](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) (European Commission, AI Act Service Desk), section: Article 50, paragraphs 1 to 4. Used for: Article 50 requires providers to tell people they are interacting with an AI system, to mark synthetic audio, image, video and text outputs in a machine-readable way, and requires deployers to inform people exposed to emotion recognition or biometric categorisation and to disclose deep fakes, with limits for artistic and satirical works.
