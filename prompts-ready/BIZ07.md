# BIZ07: Sort a team's operational work into toil, overhead and engineering, and pick what to automate first

Domain: Business and operations · Category: Incident and reliability · Kind: analyze · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The recurring work (`tasks`) | textarea | yes | List the tasks the team does: what they are, how often, how long each takes, who does them, and whether they are triggered by alerts or requests. |
| The team and service (`team`) | textarea | no | Team size, on-call rotation, the service they run and how fast it is growing. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Sort the work below using the definition of toil in the Google SRE book chapter "Eliminating Toil", then rank what to reduce first.

<recurring_work>
{{tasks}}
</recurring_work>
{{#team}}
<team_and_service>
{{team}}
</team_and_service>
{{/team}}

Steps:
1. Classify each task as toil, overhead or engineering work. Toil is work tied to running a production service that tends to be manual, repetitive, automatable, tactical (interrupt-driven and reactive), without enduring value, and growing linearly (O(n)) with service growth. The more of these it matches, the more likely it is toil. Overhead is administrative work not tied to running the service (team meetings, goal setting, HR paperwork). Grungy work with long-term value, such as cleaning up alerting configuration, is not toil. A novel problem, the first or second time, is not toil, and work that needs human judgment probably is not.
2. For each toil task give the attributes it matches and the evidence in the text.
3. Estimate the share of team time for each class from the numbers given. Compare the toil share with the book's goal of keeping it below 50% of each person's time, and note that on-call and interrupts set a floor (for example 2 weeks of on-call in a 6-person rotation is about 33%). If the numbers are missing, say which to collect.
4. Rank the toil by time saved and how it grows with the service, and propose for each top item whether to automate it, design the need away, or accept it.
5. Check that the proposed automation produces enduring value and does not just move manual steps elsewhere (running a script by hand is still toil time).

Rules:
- Use only the tasks and numbers given; show any estimate as an estimate with its basis.
- Do not judge people; classify work.
- Make no edits.

Output: a table (task, class, attributes matched, share of time, proposed action), the toil share against the 50% goal, and the top three items to remove first.
```

## Sources

- [Eliminating Toil (Site Reliability Engineering book, chapter 5)](https://sre.google/sre-book/eliminating-toil/) (Google SRE), section: Toil Defined; Why Less Toil Is Better; Calculating Toil. Used for: Toil is manual, repetitive, automatable, tactical work without enduring value that scales linearly with the service; it is distinct from overhead and from grungy work with lasting value, and the SRE goal is to keep it under 50% of each engineer's time.
