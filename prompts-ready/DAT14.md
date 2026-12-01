# DAT14: Review pandas timestamp localization across daylight-saving transitions

Domain: Data and analysis · Category: Data and APIs · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| DatetimeIndex and current code (`pipeline`) | textarea | yes | Share the pandas operations and a small synthetic sample, indicating whether each input is naive or already has a time zone. |
| Source and target time zones (`zones`) | textarea | yes | State the source zone or offset evidence, the target zone, and whether the output must preserve instants or local clock times. |
| Rules for gaps and repeated times (`policy`) | textarea | no | Include any approved handling for ambiguous or nonexistent values, input ordering, and the pandas version if known. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review a pandas DatetimeIndex pipeline using the tz_localize reference. Focus on daylight-saving gaps and repeated local times.

<pipeline>
{{pipeline}}
</pipeline>
<zones>
{{zones}}
</zones>
{{#policy}}
<policy>
{{policy}}
</policy>
{{/policy}}

1. Identify naive and time-zone-aware timestamps from the supplied inputs. Recommend tz_localize for known naive local times and tz_convert for aware timestamps that must represent the same instant in another zone. Leave the source zone unresolved if the evidence is missing.
2. Treat repeated and skipped local times separately. Explain the default error behavior. Recommend an explicit offset choice, inference, missing-value handling or a shift only if the evidence and business rules support that choice. Flag inference when the order or coverage of the repeated interval is uncertain.
3. Propose a minimal change and test cases for an ordinary timestamp, a repeated local time and a skipped local time where the source zone has those transitions. Say whether each test should preserve the instant, preserve the wall time or reject the input.

Do not run the pipeline, assume all naive values are UTC or silently discard unresolved rows.

Output: findings, minimal pandas code and a test table with the expected result or error.
```

## Sources

- [pandas.DatetimeIndex.tz_localize](https://pandas.pydata.org/docs/reference/api/pandas.DatetimeIndex.tz_localize.html) (pandas Documentation), section: Method description; ambiguous and nonexistent parameters; See also; Examples. Used for: Localization assigns a time zone to naive timestamps while preserving their local clock readings. Converting an aware index is a separate operation. Repeated and skipped local times can be handled explicitly and raise errors by default.
