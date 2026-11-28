# SUP03: Draft a delay notice for an online order that cannot ship on time (FTC order rule)

Domain: Support and sales · Category: Customer communication · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The order (`order`) | textarea | yes | What was ordered, when the order was properly completed, and the shipping time promised (or none). |
| The delay (`delay`) | textarea | yes | Why shipment is late, the new shipping date if you know it, and how customers can cancel (phone, website, reply). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft the delay notice for the order below, following the FTC business guide to the Mail, Internet, or Telephone Order Merchandise Rule. This is a draft and a checklist, not legal advice, and the rule is U.S. law.

<order>
{{order}}
</order>
<delay>
{{delay}}
</delay>

Background from the guide: when you advertise merchandise you need a reasonable basis for any shipping time you state or imply, and if you state none, for believing you can ship within 30 days of receiving a properly completed order. If you learn you cannot ship on time, you must decide whether you can ever ship. If not, promptly cancel and refund in full. If you can ship later, you must seek the customer's consent to the delay, with enough advance notice for a meaningful choice, and no later than the promised time (or 30 days when none was promised).

Steps:
1. Say which situation applies (definite new date, or no date known) and flag any fact that is missing, such as the promised time or when the order was properly completed.
2. Write the first delay option notice with what the guide says it must contain: a definite revised shipping date or, if unknown, a statement that you cannot give one together with the reason for the delay; a statement that the customer can cancel and get a full and prompt refund if they do not want to wait; and a way to cancel at your expense (for example a toll-free number or a website). If the revised date is 30 days or less away, say that no reply will be treated as consent. If no date is known, say the customer may cancel at any time until the item ships.
3. Check the timing: the notice cannot take longer than the time originally promised or, if none, 30 days; otherwise the order must be cancelled and refunded.
4. Keep the tone clear and plain, and keep the notice short.

Rules:
- Use only the facts in the tags; use placeholders such as [date] or [phone number] where facts are missing, and list them.
- Do not state that the business complies with the rule; say the owner should confirm with the FTC guide and a qualified lawyer, since credit orders, state rules and other cases may differ.

Output: the notice text, a checklist (required item, included or missing), the timing check and the list of missing facts.
```

## Sources

- [Business Guide to the FTC's Mail, Internet, or Telephone Order Merchandise Rule](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule) (U.S. Federal Trade Commission), section: What the Rule requires; What You Must Do If You Learn You Cannot Ship on Time; What a First Delay Option Notice Must Say. Used for: Sellers need a reasonable basis for shipping claims or for shipping within 30 days. If they cannot ship on time they must seek consent to the delay or cancel and refund, and the first delay notice must give a new date or say none is known, offer a free way to cancel with a full prompt refund, and explain when silence counts as consent.
