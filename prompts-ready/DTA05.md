# DTA05 — Validate data quality and pipeline correctness

Basis: Great Expectations, GX Core overview (https://docs.greatexpectations.io/docs/core/introduction/gx_overview/).

GX describes data with expressive tests and validates it. An Expectation is a verifiable assertion about data, like an assertion in a unit test; an Expectation Suite is a collection of them; a Validation Result tells how the data matches the expectations. The workflow is: connect to the data, define Expectations, run Validations, and process results (alerts, human-readable Data Docs); in production a Checkpoint runs validations with shared parameters and triggers actions.
1. State the expectations for the dataset as verifiable assertions: schema and types, required fields, ranges, uniqueness, referential links, business rules.
2. Run them on a batch of the real data and record each result with the failing count and a few redacted sample rows.
3. Add completeness checks (row counts against the source, missing periods, null rates), and freshness checks (latest timestamp).
4. For each failed check give the likely cause and whether it is a data problem or a wrong expectation.
5. Propose which checks to automate in the pipeline, with thresholds, an owner and where results are reported.

Mode: verification. Check and report; do not fix.

Request: [replace this line; e.g. "DTA05: check the customers table after last night's import"]
