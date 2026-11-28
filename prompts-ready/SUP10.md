# SUP10: Write the page or message for a service problem or planned closure (what happened, saved answers, what to do)

Domain: Support and sales · Category: Customer communication · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Situation (`situation`) | select: Unexpected problem with the service, Service closed on purpose (planned or permanent) | yes | Choose what happened. |
| Facts (`facts`) | textarea | yes | The service name, when it will be available again (day, date and time) or what to do if closed for good, what happens to answers customers already entered, contact details and opening times, and any other service they can use. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the page or message for the situation below, following the GOV.UK Design System patterns "There is a problem with the service pages" and "Service unavailable pages".

Situation: {{situation}}
<facts>
{{facts}}
</facts>

Steps:
1. Choose the pattern from the situation. For an unexpected problem use the same page for every unexpected problem; the page is shown only for a short time, and if the problem cannot be fixed quickly the service should be closed and the unavailable page used instead. For a service closed on purpose use the unavailable page.
2. Headline: "Sorry, there is a problem with the service" for an unexpected problem, or "Sorry, the service is unavailable" for a closure. Page title: the same sentence, then the service name.
3. Body for an unexpected problem: "Try again later." as a normal paragraph. Body for a closure: the day, date and time the service will be available again, or what to do if it is permanently closed.
4. Say what has happened to the answers of people in the middle of a transaction (for example whether they are saved and for how long); if the facts give none, ask instead of promising.
5. Add contact information, if it exists and helps: either all numbers and opening times in one place, or a link to a page that has them.
6. Add a link to another service if customers can use it to do what they came to do.
7. Style rules: clear and concise; no breadcrumbs; no red warning text; and avoid jargon such as "500" or "bad request", "We are experiencing technical difficulties" and vague words like "maintenance" or "improvements".
8. Where the user's answers are kept, mention that entered information is stored for a reasonable time so the journey can resume when the service is back.

Rules:
- Use only the facts given; never invent dates, durations or retention periods.
- Make no changes to the system.

Output: the page title, the headline and the body text, then the list of missing facts.
```

## Sources

- [There is a problem with the service pages](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/) (GOV.UK Design System), section: When to use this pattern; How it works. Used for: The problem page uses one standard message with "Try again later", says what happened to users' answers, gives contact information, and avoids jargon, breadcrumbs, red warning text and phrases like technical difficulties.
- [Service unavailable pages](https://design-system.service.gov.uk/patterns/service-unavailable-pages/) (GOV.UK Design System), section: When to use this pattern; How it works. Used for: The unavailable page is for deliberate closures, states when the service will return or what to do if permanent, says what happened to answers, gives contact information, and avoids vague words such as maintenance or improvements.
