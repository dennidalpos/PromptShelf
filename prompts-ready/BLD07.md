# BLD07 — Decouple a data access layer from business logic

Basis: Martin Fowler and Pramod Sadalage, Evolutionary Database Design (https://martinfowler.com/articles/evodb.html), "Clearly separate all database access code".

To understand the consequences of a database change you must see how the database is used; if SQL is scattered across the code base this is very hard. A clear database access layer shows where and how the database is used, limits the code that needs SQL knowledge, and gives a clear place to look when optimizing. The article suggests following one of the data source architectural patterns from Patterns of Enterprise Application Architecture.
1. Find every place that touches the database and list them.
2. Choose one access pattern and define the layer's interface in terms of the domain, not of SQL.
3. Move the access code into that layer one use at a time, with the business code calling the interface.
4. Run the tests after each move; add tests for any use that has none.
Report the layer's interface and the remaining direct accesses.

Mode: may change files. Show the plan and wait for approval before editing. Behavior and public contracts must not change.

Request: [replace this line; e.g. "separate SQL from the order service"]
