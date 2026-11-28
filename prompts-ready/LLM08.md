# LLM08: Review an LLM application for unbounded consumption: cost, overload and model extraction

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The application (`app`) | textarea | yes | What it does, how it is exposed (public API, logged-in users, internal), and which model service it uses. |
| Current limits and monitoring (`limits`) | textarea | yes | Input size limits, rate limits and quotas, timeouts, spending alerts, logging, what the API returns (for example logprobs). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the application below for unbounded consumption, following the OWASP GenAI Security Project entry LLM10:2025 Unbounded Consumption.

<application>
{{app}}
</application>
<limits_and_monitoring>
{{limits}}
</limits_and_monitoring>

Background from the source: the risk is that users can run excessive, uncontrolled inference, leading to denial of service, economic loss ("denial of wallet"), model theft and service degradation.

Steps:
1. Say which of the source's examples could apply: variable-length input floods, denial of wallet, continuous input that overflows the context window, resource-intensive queries, model extraction via the API, functional model replication from generated data, side-channel attacks.
2. Mark each mitigation as present, partial, missing or not applicable: input validation and size limits; limited exposure of logits and logprobs; rate limits and per-user quotas; dynamic resource allocation; timeouts and throttling; sandboxing the model's access to network, internal services and APIs; logging, monitoring and anomaly detection; watermarking of outputs; graceful degradation; limits on queued actions with robust scaling; adversarial robustness training.
3. Estimate the worst case of cost or downtime in one hour from one abusive client, using only numbers from the description, and say what is missing to compute it.
4. Rank the gaps by impact and give a specific fix for each.

Rules:
- Judge only the design described; list what you need to know instead of guessing.
- Do not state that the application is protected; this is a design review, not a test.

Output: a table (risk, mitigation status, fix), the ranked gaps and the open questions.
```

## Sources

- [LLM10:2025 Unbounded Consumption](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/) (OWASP GenAI Security Project), section: Description; Common Examples of Vulnerability; Prevention and Mitigation Strategies. Used for: Uncontrolled inference can cause denial of service, denial of wallet, model extraction and degradation. Mitigations include input limits, rate limits and quotas, timeouts, sandboxing, limited logprob exposure, monitoring, graceful degradation and queue limits.
