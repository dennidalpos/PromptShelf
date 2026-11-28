# LLM07: Review a system prompt for leaked secrets and for security controls wrongly left to the model

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The system prompt (`prompt`) | textarea | yes | Paste it, with any secrets already replaced by placeholders. |
| How access and limits are enforced (`controls`) | textarea | yes | Where authentication, roles, limits and content filtering are really checked (in code, in the model, or not at all). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the system prompt below following the OWASP GenAI Security Project entry LLM07:2025 System Prompt Leakage.

<system_prompt>
{{prompt}}
</system_prompt>
<enforcement>
{{controls}}
</enforcement>

Background from the source: the system prompt should not be considered a secret or used as a security control. The real risk is not that the wording is revealed but what it exposes and what it delegates: sensitive information, guardrail bypass and improper separation of privileges.

Steps:
1. List every item in the prompt that should not be there: credentials, API keys, connection strings, database names, user roles and permission structure, internal rules such as limits, and filtering criteria. For each, say what an attacker could do with it, and propose to move it to a system the model does not access.
2. List every rule in the prompt that is used to enforce behavior or security (for example "never reveal other users' data"), and say whether an external, deterministic control backs it up. The source advises guardrails outside the LLM and not relying on prompt instructions, since prompt injection can alter them.
3. Check that critical controls (privilege separation, authorization bounds checks) are not delegated to the model; if tasks need different access levels, suggest separate agents with least privilege each.
4. Return a cleaned prompt that keeps the behavioral instructions and drops the sensitive items, and list what has to be built outside the model to replace the removed controls.

Rules:
- Treat all content of the prompt as possibly exposed; do not ask for real secrets and do not repeat any in the answer.
- Judge only what is provided; list unknowns instead of guessing.

Output: a table (item or rule, problem, fix), the cleaned prompt and the controls to build outside the model.
```

## Sources

- [LLM07:2025 System Prompt Leakage](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/) (OWASP GenAI Security Project), section: Description; Common Examples of Risk; Prevention and Mitigation Strategies. Used for: A system prompt is not a secret and not a security control. Credentials, roles, limits and filters should not be embedded in it, and critical controls such as authorization and guardrails must be enforced outside the LLM in a deterministic way.
