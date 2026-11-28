# PLN06 — Plan a structural refactoring in phases, with seams and characterization tests

Basis: Martin Fowler, Strangler Fig Application (https://martinfowler.com/bliki/StranglerFigApplication.html).

A full replacement that rebuilds "exactly the same" system usually fails: it takes long, existing behavior is hard to specify, and much of it is unwanted. The alternative is gradual: start with small additions beside the legacy code, then move pieces of behavior over. Four activities, in no fixed order: understand the outcomes you want, decide how to break the problem into smaller parts, deliver the parts, and change the organization so this continues. Seams are the places you insert to split the system; transitional code that lets old and new coexist is a cost worth paying for earlier value and lower risk.
1. State the outcomes the restructuring must achieve and the public contracts that must not change.
2. Describe the current structure and find seams where a component can be isolated.
3. Order the pieces from small and low-risk upward; for each, say what pins its behavior (tests) and what coexists during the move.
4. Name the point where each step can be stopped or undone.
5. Propose the first piece and its entry criteria.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "plan splitting the billing module out of the monolith"]
