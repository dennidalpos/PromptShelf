# SUP09: Write clear error messages for a form that explain what went wrong and how to fix it

Domain: Support and sales · Category: Customer communication · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The form and its fields (`form`) | textarea | yes | List the fields, what each must contain, and the validation rules that can fail. |
| Current error messages (`current`) | textarea | no | Paste the messages you show today, if any. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the error messages for the form below, following the GOV.UK Design System component "Error message". Each message must explain what went wrong and how to fix it.

<form_fields_and_rules>
{{form}}
</form_fields_and_rules>
{{#current}}
<current_messages>
{{current}}
</current_messages>
{{/current}}

Steps:
1. For each validation rule that can fail, write one message that names what is wrong and says what to do, in plain words and without blaming the user. When an error concerns one part of a field (for example the year of a date), refer to that part ("you must enter a year").
2. Keep messages specific to the field, not generic ("Invalid input").
3. Separate validation errors from problems the user cannot fix: do not use an error message to say a user is not eligible, has no permission, or that capacity is lacking, because the problem is then with the service and not with the answer; instead recommend a page that explains the problem and what to do next.
4. Note the behavior to implement: show the message in red after the question and hint text with a red border connecting message and question; summarise all errors at the top of the page; for screen readers the message is preceded by a hidden "Error:" (translate that prefix if the page is in another language); and do not clear any fields, keeping both passing and failing answers so users can see what went wrong and edit it.
5. If current messages are given, say what is wrong with each one and give the replacement.

Rules:
- Use only the fields and rules given; if a rule is unclear, list it as a question.
- Do not expose technical codes or internal terms.
- Make no changes to the form.

Output: a table (field, rule that failed, error message), the cases that need a separate page instead of an error message, and the implementation notes.
```

## Sources

- [Error message](https://design-system.service.gov.uk/components/error-message/) (GOV.UK Design System), section: When to use this component; When not to use this component; How it works. Used for: Error messages explain what went wrong and how to fix it, refer to the specific part of the field, keep the user's answers, appear with a hidden "Error:" prefix and a summary, and are not used for eligibility or service problems.
