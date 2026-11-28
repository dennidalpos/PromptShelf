# DTA01 — Plan a schema and data migration with verification and rollback

Basis: Martin Fowler, "Evolutionary Database Design" (https://martinfowler.com/articles/evodb.html).

The article's practices: keep all database artifacts under version control with the application code; make every change a migration; give everybody their own database instance; integrate database changes continuously; treat each change as a database refactoring and automate it; keep database access code clearly separated; release frequently.
1. Describe the current schema and the target, and split the change into small refactorings.
2. For a destructive change on a shared database, plan a transition phase in which the database supports both the old and the new access pattern until older systems have moved.
3. Write each step as a migration that can run automatically, in order, on a copy of production-like data.
4. Define verification for each step: row counts, constraints, application tests.
5. Define the way back for each step, or state that it cannot be undone.

Mode: read-only. Change nothing; report. Plan only; apply nothing.

Request: [replace this line; e.g. "plan the move of user data to the new schema"]
