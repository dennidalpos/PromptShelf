# LLM01: Review an LLM application design for prompt injection risks

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The application (`app`) | textarea | yes | What it does, which model it uses, and who uses it. |
| Where text reaches the model (`inputs`) | textarea | yes | User messages, files, web pages, emails, retrieved documents, tool results. |
| What the model can do (`powers`) | textarea | yes | Tools, APIs, data it can read or write, actions it can trigger and who approves them. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the LLM application below for prompt injection risks, following the OWASP GenAI Security Project entry LLM01:2025 Prompt Injection.

<application>
{{app}}
</application>
<inputs>
{{inputs}}
</inputs>
<model_powers>
{{powers}}
</model_powers>

Background from the source: direct injection is a user prompt that changes the model's behavior in unintended ways; indirect injection comes from external content such as websites or files. The impact depends on the business context and on how much agency the model has. The source says it is unclear whether fool-proof prevention exists, so the goal is to reduce impact.

Steps:
1. For each entry in <inputs>, say whether it is a direct or indirect injection path, and whether images or other modalities could carry hidden instructions.
2. For each item in <model_powers>, describe what an attacker could cause if the model followed their instructions (for example disclosure of sensitive information or the system prompt, unauthorized use of functions, commands in connected systems, manipulated decisions).
3. Check the design against the seven mitigations of the page and mark each as present, partial, missing or not applicable: (a) constrain model behavior with a specific role, scope and instruction to ignore attempts to change core instructions; (b) define and validate expected output formats with deterministic code; (c) input and output filtering, including checks of context relevance, groundedness and answer relevance; (d) least privilege, with the application's own API tokens and functions handled in code rather than given to the model; (e) human approval for high-risk actions; (f) segregation and labelling of untrusted external content; (g) adversarial testing that treats the model as an untrusted user.
4. Rank the gaps by impact and propose the smallest change that closes each one.

Rules:
- Use only the facts in the tags; list what you need to know instead of assuming how the application works.
- Do not claim that a design is safe: the source does not promise complete prevention.
- Do not write working attack payloads; describe the attack scenario in general terms.

Output: a table of injection paths (input, direct or indirect, worst case), a table of the seven mitigations with status and notes, the ranked gaps with proposed changes, and the open questions.
```

## Sources

- [LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) (OWASP GenAI Security Project), section: Types of Prompt Injection Vulnerabilities; Prevention and Mitigation Strategies. Used for: Prompt injection can be direct or indirect (external content such as websites or files) and its impact depends on the model's agency. Complete prevention is uncertain, so the page lists seven mitigations: constrain behavior, validate output formats, filter input and output, least privilege, human approval, segregate external content, adversarial testing.
