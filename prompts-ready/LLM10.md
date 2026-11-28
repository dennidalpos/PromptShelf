# LLM10: Review how an LLM feature handles misinformation and overreliance: grounding, verification and user interface

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The feature (`feature`) | textarea | yes | What the LLM answers or generates, for whom, in which field (health, legal, finance, code, support...) and what happens with the answers. |
| Controls already in place (`controls`) | textarea | no | Retrieval from trusted sources, human review, automatic validation, labeling and disclaimers, user training. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the LLM feature below for misinformation and overreliance, following the OWASP GenAI Security Project entry LLM09:2025. Report findings only; do not change anything.

<feature>
{{feature}}
</feature>
{{#controls}}
<existing_controls>
{{controls}}
</existing_controls>
{{/controls}}

Background to apply: misinformation is false or misleading output that appears credible; hallucination (fabricated content that fills gaps with statistical patterns) is a major cause, along with training data bias and incomplete information. Overreliance is users trusting output without verifying it, which magnifies the impact.

Steps:
1. Rate the stakes: what decisions are made on the answers, and who is harmed if they are wrong.
2. Check the entry's risk examples against the feature: factual inaccuracies; unsupported claims (especially in healthcare or legal contexts); misrepresentation of expertise or of the certainty of a topic; unsafe code generation, including insecure or non-existent libraries (and the risk that attackers publish malicious packages under commonly hallucinated names).
3. Check the mitigations, marking each as present, partial, missing or not applicable: retrieval-augmented generation from trusted, verified sources; fine-tuning or other techniques that improve output quality; cross-verification and trained human oversight for critical outputs; automatic validation of key outputs in high-stakes use; risk communication to users; secure coding practices for generated code; a user interface that labels AI-generated content, states reliability limits and the intended field of use, and uses content filters; user training on limits and independent verification.
4. Note that the legal and reputational exposure exists even for a chatbot answering routine questions, as the entry's examples show.
5. Recommend the changes in order of risk reduction.

Rules:
- Use only the facts given; mark unknowns as questions.
- Do not state or imply that any control removes hallucinations; they reduce the risk.
- Make no edits.

Output: a table (risk, status of controls, evidence, recommendation), the three changes that matter most, and the questions to answer.
```

## Sources

- [LLM09:2025 Misinformation](https://genai.owasp.org/llmrisk/llm092025-misinformation/) (OWASP GenAI Security Project), section: LLM09:2025 Misinformation: common examples of risk, prevention and mitigation strategies. Used for: LLM misinformation, mainly from hallucination and amplified by user overreliance, can be reduced with retrieval from trusted sources, human oversight, automatic validation, risk communication, secure coding practices and interfaces that label AI content and state its limits.
