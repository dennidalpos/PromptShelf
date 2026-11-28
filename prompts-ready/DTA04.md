# DTA04 — Design a data model or schema from the domain and access patterns

Basis: Martin Fowler and Pramod Sadalage, Evolutionary Database Design (https://martinfowler.com/articles/evodb.html).

Treat every database change as a migration script, version controlled with the application code and deployed with the same process as code. Each change is a small database refactoring (a change to the structure that does not change observable behavior) made of three parts applied together: the schema, the data migration and the data access code. Keep all database access code in one clear layer so you can see how the database is used.
1. Collect the entities, relationships and the queries the application must answer.
2. Draft the schema and show which access pattern each table, key and index serves.
3. Write the creation as a first migration and each later change as a small migration, with the matching data migration and change to the access code.
4. State what is not decided yet and how the design can change later through migrations.
Output: schema, migrations, access patterns and open questions.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "DTA04: design the schema for orders, payments and refunds on PostgreSQL"]
