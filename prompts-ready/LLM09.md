# LLM09: Review an LLM application for sensitive information disclosure: data in prompts, outputs, training and retrieval

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The application (`design`) | textarea | yes | What it does, who uses it, which data it can see (user data, documents, databases, logs) and how data flows to the model and back. |
| Controls already in place (`controls`) | textarea | no | Sanitization, redaction, access controls, retention and training policies, user terms and notices, system prompt restrictions. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the LLM application below for sensitive information disclosure, following the OWASP GenAI Security Project entry LLM02:2025. Report findings only; do not run tests or change anything.

<application>
{{design}}
</application>
{{#controls}}
<existing_controls>
{{controls}}
</existing_controls>
{{/controls}}

Sensitive information includes personal identifiable information, financial details, health records, confidential business data, security credentials, legal documents, and proprietary algorithms, training methods or source code.

Steps:
1. Map where sensitive data can reach the model (prompts, retrieved documents, tools, logs) and where it can leave (responses to other users, logs, training data).
2. For each route mark the risk as present, mitigated or cannot tell, against the entry's examples: PII leakage in interactions; exposure of proprietary algorithms or training data (with inversion and model extraction risks); disclosure of sensitive business data in generated responses.
3. Check the mitigations from the entry: sanitization or masking so user data does not enter training; strict input validation; least-privilege access to data and limited external data sources; privacy techniques where appropriate (federated learning, differential privacy); tokenization and redaction of confidential content; clear terms of use, retention and deletion policies with an opt-out of training; user guidance on not entering sensitive data; a concealed system preamble; and a review of error messages and configuration against security misconfiguration practices.
4. Note the limit that restrictions placed in the system prompt about what the model may return may not be honored and can be bypassed through prompt injection, so they cannot be the only control.
5. Trace the entry's scenarios against the design: one user receiving another user's data through inadequate sanitization; a targeted injection that gets around input filters to extract data; sensitive data included in training by negligence.

Rules:
- Use only the facts given; mark unknowns as questions.
- Do not claim the application is safe; say which risks the facts do not cover.
- This is a review of design, not a penetration test; make no edits.

Output: a table (route, risk, status, evidence, recommended control), the three highest risks, and the questions to answer.
```

## Sources

- [LLM02:2025 Sensitive Information Disclosure](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/) (OWASP GenAI Security Project), section: LLM02:2025 Sensitive Information Disclosure: examples, prevention and mitigation, scenarios. Used for: LLM applications can disclose PII, proprietary algorithms or business data through outputs; mitigations include sanitization, validation, least-privilege access, redaction, transparent data policies and a concealed system preamble, and prompt restrictions alone can be bypassed.
