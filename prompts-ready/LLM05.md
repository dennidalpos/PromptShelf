# LLM05: Review how an application handles LLM output before it reaches other systems

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The application (`app`) | textarea | yes | What it does and what the model produces (text, code, SQL, HTML, Markdown, JSON, file paths, emails). |
| Where the output goes (`sinks`) | textarea | yes | Each place the output is used: browser, database, shell, file system, email, another service or agent, and how it is encoded or validated there. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review how the application below handles the output of the model, following the OWASP GenAI Security Project entry LLM05:2025 Improper Output Handling.

<application>
{{app}}
</application>
<output_destinations>
{{sinks}}
</output_destinations>

Background from the source: the risk is insufficient validation, sanitization and handling of LLM output before it is passed to other components. Because the output can be influenced by the prompt input, this is like giving users indirect access to extra functionality.

Steps:
1. For each destination, say which of the source's examples could apply: output passed to a shell or eval (remote code execution), JavaScript or Markdown rendered in a browser (XSS), SQL run without parameterization (SQL injection), output used in file paths (path traversal), or content in email templates without escaping.
2. Mark each mitigation as present, partial, missing or not applicable: treat the model as any other user (zero trust) and validate its output before backend functions; follow OWASP ASVS for validation and sanitization; encode the output for the context where it is used (HTML for web content, SQL escaping or, better, parameterized queries or prepared statements for databases); strict Content Security Policy against XSS; logging and monitoring of unusual output.
3. Say whether the model has more privileges than the end user or whether indirect prompt injection could drive the output, since the source lists both as contributing factors.
4. Rank the gaps by impact and give a specific fix for each.

Rules:
- Judge only the design described; list what you need to know instead of guessing.
- Do not state that the application is secure; this is a design review, not a test.

Output: a table (destination, risk, mitigation status, fix), the ranked gaps and the open questions.
```

## Sources

- [LLM05:2025 Improper Output Handling](https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/) (OWASP GenAI Security Project), section: Description; Common Examples of Vulnerability; Prevention and Mitigation Strategies. Used for: LLM output passed downstream without validation or context-aware encoding can cause code execution, XSS, SQL injection or path traversal. The model should be treated as an untrusted user, with validation, output encoding, parameterized queries, a strict CSP and monitoring.
