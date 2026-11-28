# DAT01: Plan a database change as versioned migrations with a transition phase

Domain: Data and analysis · Category: Data and APIs · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The database change (`change`) | textarea | yes | What must change (tables, columns, data), the database engine and the tool you use for migrations, if any. |
| Who uses these tables (`consumers`) | textarea | no | Applications, reports and jobs that read or write them, and whether the database is shared. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Plan the database change below as migrations, following Martin Fowler and Pramod Sadalage's Evolutionary Database Design.

<database_change>
{{change}}
</database_change>
{{#consumers}}
<consumers>
{{consumers}}
</consumers>
{{/consumers}}

Steps:
1. Express every change as a migration script that is version controlled with the application code: schema changes, database code changes, reference data updates, transaction data updates and fixes to production data. Do not use schema editing tools or ad hoc DDL or DML in any environment.
2. Number the migrations in sequence, and say how a clash of numbers with a colleague's migration is detected and resolved when branches are merged.
3. If the change is destructive for existing access code (for example renaming a table) and other applications or reports use the database, add a transition phase: a period in which the database supports both the old and the new access pattern. Give the script for it, such as a rename plus a view with the old name. Plan how and when the old access is removed, because the transition adds complexity.
4. Say how each developer applies the migrations to a private database instance, and how the migrations are integrated into the mainline and run by continuous integration on an integration database. Each developer should integrate at least once a day.
5. Prefer a migration tool or framework (such as Liquibase or Active Record Migrations) for standard refactorings; say where a hand-written script is still needed.
6. Say how you would test the migration on data that looks like production and how you would roll the change out.

Rules:
- Make no edits and run nothing; propose the plan and the scripts only.
- Mark every assumption about the schema or the consumers instead of inventing details.

Output: the ordered list of migrations (name, purpose, script), the transition-phase plan if needed, the integration steps, the test plan, and the open questions.
```

## Sources

- [Evolutionary Database Design](https://martinfowler.com/articles/evodb.html) (Martin Fowler and Pramod Sadalage), section: All database changes are migrations; Everybody gets their own database instance; Developers continuously integrate database changes; Developers can update their databases on demand; Transition phase; Automate the refactorings. Used for: Every database change is a version-controlled migration script (schema, code, reference and transaction data, production fixes) with no ad hoc DDL or DML; migrations are numbered and merged like code; each developer has a private database; changes are integrated through continuous integration at least daily; a transition phase supports old and new access at once and must later be removed; tools like Liquibase automate refactorings.
