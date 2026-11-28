# LLM06: Review the tools, permissions and autonomy given to an LLM agent for excessive agency

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The agent (`agent`) | textarea | yes | What it is meant to do, who uses it and which model drives it. |
| Tools and permissions (`tools`) | textarea | yes | Each tool or extension it can call, what it can do, the identity and permissions it uses downstream, and which actions need human approval. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the agent below for excessive agency, following the OWASP GenAI Security Project entry LLM06:2025 Excessive Agency.

<agent>
{{agent}}
</agent>
<tools_and_permissions>
{{tools}}
</tools_and_permissions>

Background from the source: excessive agency lets damaging actions follow from unexpected, ambiguous or manipulated model outputs, whether caused by hallucination or by prompt injection. Its root causes are excessive functionality, excessive permissions and excessive autonomy.

Steps:
1. For each tool, say whether it is needed for the intended task (excessive functionality), including leftover tools from development, and whether it is open-ended (run a shell command, fetch a URL) where a narrower tool would do.
2. For each tool, check the downstream permissions (excessive permissions): is the identity limited to what is needed (for example read-only access to one table), and does it act in the context of the specific user with minimum scope and not a generic high-privileged account?
3. For each high-impact action, check autonomy: does a human approve it before it happens, in the tool or in the downstream system?
4. Check that authorization is enforced in the downstream systems (complete mediation) and not left to the model to decide, and that inputs and outputs are sanitised.
5. Note the damage-limiting measures that do not prevent the problem: logging and monitoring of tool use, and rate limiting.
6. Rank the gaps by impact and give a specific fix for each.

Rules:
- Judge only the design described; list what you need to know instead of guessing.
- Do not state that the agent is safe; this is a design review, not a test.

Output: a table (tool, functionality, permissions, autonomy, fix), the ranked gaps and the open questions.
```

## Sources

- [LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) (OWASP GenAI Security Project), section: Description; Common Examples of Risks; Prevention and Mitigation Strategies. Used for: Excessive agency comes from excessive functionality, permissions or autonomy. The source advises minimizing and narrowing extensions, running them in the user's context with least privilege, requiring human approval for high-impact actions, enforcing authorization downstream, and logging with rate limits to limit damage.
