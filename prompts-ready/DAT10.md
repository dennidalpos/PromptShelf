# DAT10: Choose the PostgreSQL transaction isolation level for a workload and plan the retry handling

Domain: Data and analysis · Category: Data and APIs · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The workload (`workload`) | textarea | yes | The transactions involved: what they read and write, how they run concurrently, and the business rule they must protect. |
| Current behavior (`current`) | textarea | no | The isolation level used today, anomalies or errors seen (serialization failures, lost updates, inconsistent reads) and the code that runs the transactions. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Choose the PostgreSQL transaction isolation level for the workload below, following the PostgreSQL documentation chapter "Transaction Isolation". Recommend a level and say what the application must do to use it safely.

<workload>
{{workload}}
</workload>
{{#current}}
<current_behavior>
{{current}}
</current_behavior>
{{/current}}

Facts to apply:
1. Phenomena: dirty read (reading uncommitted data), nonrepeatable read (re-reading data changed by a transaction that committed meanwhile), phantom read (the set of rows matching a condition changes), and serialization anomaly (the result of committing a group of transactions is inconsistent with every one-at-a-time order).
2. PostgreSQL implements three distinct levels: Read Uncommitted behaves like Read Committed. Read Committed (the default): each statement sees a snapshot as of its own start, so two statements in one transaction can see different data; updates that find a row changed by a concurrent committed transaction re-check the WHERE clause against the new version, which is fine for simple cases (a transfer between two known accounts) but can give inconsistent results with complex search conditions. Repeatable Read: the transaction sees one snapshot from its first statement, prevents dirty reads, nonrepeatable reads and phantom reads (more than the standard demands), but not serialization anomalies; a concurrent update of a row it wants to change makes it fail with "could not serialize access due to concurrent update". Serializable: Repeatable Read plus monitoring for conditions that could make the result inconsistent with a serial order, which can fail transactions with "could not serialize access due to read/write dependencies among transactions".
3. Applications using Repeatable Read or Serializable must be prepared to retry the whole transaction from the beginning after a serialization failure; only updating transactions need retrying, and read-only ones never have serialization conflicts. Serializable has monitoring overhead but no extra blocking beyond Repeatable Read.
4. Repeatable Read does not by itself enforce business rules that depend on several rows (the documentation's example of a control record updated without its detail record being visible); without careful use of explicit locks it may not be correct for such rules, whereas Serializable would catch the anomaly (the example of two transactions each summing one class and inserting the result into the other).
5. Sequences are not transactional: changes to a sequence are visible immediately and are not rolled back.

Steps:
1. Identify the business rule and the anomalies that would break it.
2. Recommend the lowest level that prevents those anomalies, with the reason, and the cost (retries, overhead).
3. Describe the retry loop: which errors to catch, that the whole transaction restarts, limits on attempts, and idempotence of side effects outside the database.
4. Say when explicit locks (such as SELECT FOR UPDATE) are an alternative.

Rules:
- Use only the facts given; mark unknown access patterns as questions.
- Do not claim any level removes the need to test under concurrent load.
- Make no edits; give configuration and code as proposals.

Output: the recommended level and why, a table of anomalies versus level for this workload, the retry design, and the questions to confirm.
```

## Sources

- [Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) (PostgreSQL Documentation), section: Transaction Isolation: Read Committed, Repeatable Read, Serializable. Used for: PostgreSQL offers three effective isolation levels with different snapshots and anomalies; Repeatable Read and Serializable can fail with serialization errors and require whole-transaction retries, and only Serializable guards against serialization anomalies.
