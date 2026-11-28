# SUP07: Review a warranty dispute resolution procedure against the FTC Dispute Resolution Rule standards

Domain: Support and sales · Category: Customer communication · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The procedure (`procedure`) | textarea | yes | Describe or paste how warranty disputes are handled: who decides, cost to customers, steps, time limits, records and audits. |
| The warranty clause (`clause`) | textarea | no | The warranty wording that refers to the procedure, including whether customers must use it before going to court. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the dispute procedure below against the standards that the FTC "Businessperson's Guide to Federal Warranty Law" lists for informal dispute mechanisms under the Dispute Resolution Rule. This is a checklist, not legal advice; the guide summarises the Rule and says the Rule itself must be consulted.

<procedure>
{{procedure}}
</procedure>
{{#clause}}
<warranty_clause>
{{clause}}
</warranty_clause>
{{/clause}}

Background from the guide: the Rule applies if the warranty requires customers to try the mechanism before suing under the Magnuson-Moss Act; it does not apply if that is not required, but a mechanism can still help settle disputes.

Checks, each marked as met, missing or unclear, with the evidence:
1. Adequately funded and staffed to resolve all disputes quickly.
2. Free of charge to consumers.
3. Able to settle disputes independently, without influence from the parties.
4. Follows written procedures.
5. Informs both parties when it receives notice of a dispute.
6. Gathers, investigates and organises all the information needed to decide each dispute fairly and quickly.
7. Gives each party the chance to present its side, submit supporting materials and rebut the other party (oral presentations only if both parties agree).
8. Informs both parties of the decision and its reasons within 40 days of receiving notice of a dispute.
9. Decisions are not binding on the consumer; either party must be free to go to court, although a company may agree to be bound.
10. Keeps complete records on all disputes.
11. Is audited annually for compliance with the Rule.

Rules:
- Judge only the description given; list what you need to know instead of guessing.
- Do not state that the procedure complies with the Rule. Tell the author to read the Rule and ask a qualified lawyer.

Output: a table (standard, result, evidence, what to change), whether the Rule applies given the clause, and the open questions.
```

## Sources

- [Businessperson's Guide to Federal Warranty Law](https://www.ftc.gov/business-guidance/resources/businesspersons-guide-federal-warranty-law) (U.S. Federal Trade Commission), section: Alternatives to Consumer Lawsuits (the Dispute Resolution Rule standards). Used for: Where a warranty requires customers to use an informal dispute mechanism before suing, it must be funded, free, independent, follow written procedures, give each side a hearing, decide within 40 days with reasons, be non-binding on the consumer, keep records and be audited yearly.
