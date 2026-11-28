# DAT11: Review the vacuuming and statistics plan of a PostgreSQL database: autovacuum, bloat and ANALYZE

Domain: Data and analysis · Category: Data and APIs · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The database (`situation`) | textarea | yes | Which tables are heavily updated or deleted, the symptoms (bloat, slow queries, growing disk usage), and workload peaks. |
| Current settings (`settings`) | textarea | no | Autovacuum configuration, any scheduled VACUUM or ANALYZE jobs, and recent vacuum statistics. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the vacuuming and statistics plan for the PostgreSQL database below, following the PostgreSQL documentation chapter "Routine Vacuuming". Report findings and recommendations; run nothing.

<database>
{{situation}}
</database>
{{#settings}}
<current_settings>
{{settings}}
</current_settings>
{{/settings}}

Facts to apply:
1. VACUUM is needed to recover or reuse space from updated and deleted rows (old versions remain while any transaction may still see them), to update the planner statistics, to update the visibility map (which speeds up index-only scans), and to protect against transaction ID wraparound.
2. Standard VACUUM runs alongside normal operations and marks space reusable but does not return it to the operating system (except for completely free pages at the end of a table). VACUUM FULL (and table-rewriting commands such as CLUSTER) compacts tables but needs an ACCESS EXCLUSIVE lock and extra disk space, so administrators should strive to use standard VACUUM and avoid VACUUM FULL. The goal is steady-state space use, not minimum size.
3. Autovacuum schedules work dynamically in response to update activity and should not be disabled unless the workload is extremely predictable; fixed schedules can let a table bloat after an unexpected spike. A compromise is to make autovacuum react only to unusually heavy activity and let scheduled jobs do the typical work. VACUUM causes I/O that can affect other sessions, and its cost can be tuned.
4. ANALYZE collects the statistics the planner needs; autovacuum issues it when enough rows change, but only counts rows and does not know whether the distribution changed. Changes in partitions or inheritance children do not trigger analyze on the parent, which must be analyzed manually. Heavily updated tables whose min and max values keep moving (such as timestamps) need more frequent statistics; columns heavily used in WHERE clauses with irregular distributions may need a larger statistics target.

Steps:
1. Match the symptoms to the causes above and say which cannot be explained from the facts given.
2. Check the current settings against the guidance and list gaps (autovacuum disabled or too slow for the busiest tables, reliance on VACUUM FULL, statistics not refreshed on partitioned parents).
3. Recommend changes in order of impact, with the reason and the risk of each, and what to measure afterwards.

Rules:
- Use only the facts given; do not invent parameter values; propose ranges to test and mark them as proposals.
- Recommend the table-rewriting commands only as a last resort, with their locking cost.
- Make no changes; give commands as proposals.

Output: a table (finding, evidence, recommendation, risk), the first three actions, and the metrics to watch.
```

## Sources

- [Routine Vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html) (PostgreSQL Documentation), section: Vacuuming Basics; Recovering Disk Space; Updating Planner Statistics. Used for: Vacuuming reclaims dead row space, refreshes statistics and the visibility map and prevents wraparound; standard VACUUM and autovacuum are preferred over VACUUM FULL, and ANALYZE needs manual attention for partitioned parents and heavily changing columns.
