# LLM11: Review a RAG system for vector and embedding weaknesses: access control, poisoning and leakage

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The RAG system (`design`) | textarea | yes | How documents are ingested, embedded, stored and retrieved, who the users and tenants are, and what sources feed the knowledge base. |
| Controls already in place (`controls`) | textarea | no | Access partitioning, permission-aware retrieval, source validation, text extraction, logging. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the retrieval-augmented generation (RAG) system below for vector and embedding weaknesses, following the OWASP GenAI Security Project entry LLM08:2025. Report findings only; do not change anything.

<rag_system>
{{design}}
</rag_system>
{{#controls}}
<existing_controls>
{{controls}}
</existing_controls>
{{/controls}}

Weaknesses in how vectors and embeddings are generated, stored or retrieved can be exploited, intentionally or not, to inject harmful content, manipulate model outputs or reach sensitive information.

Check each risk from the entry, marking it as present, mitigated or cannot tell, with the evidence:
1. Unauthorized access and data leakage: access controls that are missing or misaligned with the source documents, so embeddings with sensitive data are retrieved and disclosed; use of copyrighted material or non-compliance with data usage policies during augmentation.
2. Cross-context leaks and knowledge conflicts: in multi-tenant setups users or applications sharing one vector database can receive each other's data; data from several sources can contradict each other, or the model cannot supersede what it learned in training with the new retrieved data.
3. Embedding inversion: attackers recovering source information from embeddings.
4. Data poisoning: from insiders, prompts, data seeding or unverified providers, including hidden text in documents (such as white text on a white background that carries instructions, as in the entry's resume scenario).
5. Behavior alteration: retrieval can change the model's behavior, for example improving accuracy while reducing empathy.

Then check the mitigations: fine-grained, permission-aware vector stores with strict logical partitioning of datasets by user class or group; validation pipelines and source authentication, with regular audits of the knowledge base for hidden content and poisoning, and acceptance only from trusted sources; text extraction tools that ignore formatting and detect hidden content; review, tagging and classification when combining data from different sources; detailed immutable logs of retrieval activity.

Rules:
- Use only the facts given; mark unknowns as questions.
- Do not claim the system is safe; say which risks the facts do not cover.
- This is a design review, not a penetration test; make no edits.

Output: a table (risk, status, evidence, recommended control), the three highest risks, and the questions to answer.
```

## Sources

- [LLM08:2025 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/) (OWASP GenAI Security Project), section: LLM08:2025 Vector and Embedding Weaknesses: common examples of risks, prevention and mitigation, scenarios. Used for: RAG systems risk unauthorized access, cross-tenant leaks, embedding inversion, data poisoning and behavior alteration; mitigations are permission-aware partitioned vector stores, validated and authenticated sources, hidden-content detection, data classification and immutable retrieval logs.
