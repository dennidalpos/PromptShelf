# LLM13: Review third-party models, adapters and datasets before adoption

Domain: AI and LLM · Category: AI security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Components to adopt (`inventory`) | textarea | yes | List models, adapters and datasets with their suppliers, repositories, versions and intended use. |
| Supplier and integrity evidence (`evidence`) | textarea | yes | List available provenance records, artifact signatures or hashes and their sources, component inventories, licenses and maintenance information. Write “unknown” for gaps. |
| Adoption requirements (`requirements`) | textarea | no | List applicable internal restrictions, required approvals or permitted uses. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review whether the third-party components below have enough evidence for adoption. Use the supplier, inventory, license and integrity controls in OWASP LLM03:2025 Supply Chain.

<inventory>
{{inventory}}
</inventory>
<evidence>
{{evidence}}
</evidence>
{{#requirements}}
<requirements>
{{requirements}}
</requirements>
{{/requirements}}

1. For each model, adapter or dataset, identify the supplier and exact version from the evidence. Record the repository or release reference and unresolved ownership, maintenance or supplier-terms questions. Include indirect components if the supplied inventory lists them.
2. Check whether each artifact has a signature tied to a known signer or an expected file hash obtained through a trusted channel. Separate evidence that a file matches a reference from evidence of who issued it and how it was produced. Mark anything you cannot verify from the inputs as unverified.
3. Identify the license and any recorded limits on the intended use, redistribution or use of data. Flag unclear terms for the appropriate reviewer. Propose what to record in the bill of materials, including source, version, license and verification evidence.
4. Sort components into ready for review, evidence needed, or hold. For each gap give the next verification step, the role responsible and the condition for clearing it. Flag unsupported components that need an update or replacement plan.

Use only the supplied evidence. Do not fetch, load or execute artifacts. Do not infer integrity or permission from an absent record.

Output: a table of component, version, supplier, integrity evidence, license or usage gap and disposition, followed by the checks to complete before adoption.
```

## Sources

- [LLM03:2025 Supply Chain](https://genai.owasp.org/llmrisk/llm032025-supply-chain/) (OWASP Gen AI Security Project), section: Prevention and Mitigation Strategies, items 1, 4–6 and 9. Used for: OWASP recommends vetting suppliers and their terms, recording components and licenses in a bill of materials, verifying externally supplied artifacts with signatures or file hashes, and reviewing whether components remain maintained.
