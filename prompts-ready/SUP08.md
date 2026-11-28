# SUP08: Write the confirmation message or page shown after a customer completes a request or order

Domain: Support and sales · Category: Customer communication · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| What the customer just did (`transaction`) | textarea | yes | The request, order, application or booking, and what the service does with it next. |
| Facts to include (`facts`) | textarea | no | Reference number, who handles it and by when, contact details and opening times, what the customer may need next, and whether a record can be saved. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the confirmation message or page for the transaction below, following the GOV.UK Design System pattern "Confirmation pages". Its purpose is to reassure users that they have completed the transaction and to help them understand what to expect next.

<transaction>
{{transaction}}
</transaction>
{{#facts}}
<facts>
{{facts}}
</facts>
{{/facts}}

The confirmation must include, where the facts allow:
1. A short title that says the transaction is complete, and the reference number if there is one.
2. What happens next and when, in plain words.
3. Contact details for the service.
4. Links to information or services the customer is likely to need next.
5. A link to the feedback page (the pattern suggests mentioning how long it takes).
6. A way to save a record of the transaction (for example as a PDF), and, because some users bookmark the page as a receipt, a note on what the page does if they come back to it (for instance links to track the request, start a new one, or get help with a problem).

Rules:
- Use only the facts given; where a required item is missing, leave a clear placeholder and list it as a question instead of inventing it (no invented dates, numbers or promises).
- Say what has been sent (for example a confirmation email) only if the facts say so.
- Keep the wording short, plain and free of jargon.
- Make no changes to the system.

Output: the confirmation text with a heading and short sections, then the list of missing items.
```

## Sources

- [Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/) (GOV.UK Design System), section: How it works. Used for: A confirmation page reassures users that the transaction is done and must include a reference number, what happens next and when, contact details, likely next links, a feedback link and a way to save a record, and should handle users who bookmark it.
