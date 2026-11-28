# Prompt index

Maintained by hand (the generator script was removed). Paste a file from this folder into the chat, then fill the `<input>` block.

| Code | Mode | Summary |
|---|---|---|
| UND01 | read | Explore the repository and identify main components and commands |
| UND02 | read | Trace a flow and its dependencies through the code |
| UND03 | read | Give a guided tour of the code or a concept for someone new to it |
| UND04 | read | Analyze logs and incidents to find the root cause, without changing code |
| UND05 | read | Assess the impact, risks and dependencies of a change |
| UND06 | read | Summarize recent repository activity: commits, issues and pull requests |
| UND07 | read | Diagnose invalid structured data (JSON, YAML, CSV) and propose the fix |
| UND08 | read | Prepare an onboarding plan for a new contributor to the project |
| UND09 | read | Triage a defect report: reproduce it, classify it and stop before any fix |
| UND10 | read | Run a retrospective on a finished piece of work |
| PLN01 | read | Turn a request into requirements and acceptance criteria |
| PLN02 | read | Explore two or three ways to implement a feature before choosing one |
| PLN03 | read | Compare architectural options and justify a decision |
| PLN04 | write | Design API contracts, data models and compatibility |
| PLN05 | read | Plan a change before editing: phases, checks and rollback, no edits |
| PLN06 | read | Plan a structural refactoring in phases, with seams and characterization tests |
| PLN07 | write | Record an architecture decision (ADR) |
| PLN08 | read | Turn an issue or request into an implementation plan, without editing code |
| BLD01 | write | Implement a feature from an approved plan or issue, with tests |
| BLD02 | write | Reproduce a defect as a failing test or deterministic script |
| BLD03 | write | Fix a defect at its cause with the smallest correct change |
| BLD04 | write | Refactor one component in small batches, keeping behavior and contracts |
| BLD05 | write | Reduce the complexity of a long or deeply nested method |
| BLD06 | write | Refactor code to a design pattern that removes a concrete problem |
| BLD07 | write | Decouple a data access layer from business logic |
| BLD08 | write | Simplify a deep inheritance hierarchy |
| BLD09 | write | Migrate code or a framework to a defined target |
| BLD10 | write | Update dependencies checking compatibility and regressions |
| BLD11 | write | Scaffold new modules with structure, configuration and tests |
| BLD12 | write | Optimize one measured performance hotspot and keep the gain only if proven |
| QUA01 | write | Add unit and integration tests for the relevant risks |
| QUA02 | write | Cover user journeys with end-to-end tests |
| QUA03 | read | Find untested code and weak tests, ranked by risk |
| QUA04 | write | Create mocks and test doubles to isolate a layer in unit tests |
| QUA05 | read | Diagnose a failing CI run from its logs, without changing code |
| QUA06 | verify | Verify real behavior against the requirements |
| QUA07 | read | Audit performance with a repeatable benchmark and ranked bottlenecks |
| QUA08 | write | Build or review an LLM feature with an evaluation set |
| QUA09 | write | Triage and fix flaky tests with evidence of the cause |
| REV01 | read | Review a change for correctness, security and tests |
| REV02 | read | Review existing code for maintainability, as a newcomer would read it |
| REV03 | read | Audit architecture and technical debt not yet tracked |
| REV04 | read | Audit dependencies: outdated, vulnerable and unused |
| REV05 | read | Audit the CI/CD pipeline and supply chain |
| REV06 | read | Measure the repository with reproducible metrics and find hotspots |
| REV07 | read | Audit whether documentation still matches the code |
| REV08 | read | Detect breaking changes in a public API between two versions |
| REV09 | read | Find unused code and repository leftovers, without deleting anything |
| REV10 | read | Review error handling, concurrency and resource leaks |
| RSK01 | read | Analyze threats, trust boundaries and abuse scenarios |
| RSK02 | read | Find vulnerabilities in code and rank them with a suggested fix |
| RSK03 | write | Fix a confirmed vulnerability at its root, with a failing test first |
| RSK04 | verify | Find exposed credentials in the tree and the history |
| RSK05 | verify | Verify personal data isolation and compliance with GDPR and policies |
| RSK06 | read | Review repository security settings against a baseline, read-only |
| RSK07 | verify | Check for sensitive data before publishing, locally and on the remote |
| RSK08 | verify | Check licenses and compatibility of the project and its dependencies |
| RSK09 | write | Move secrets and configuration to managed storage |
| DTA01 | read | Plan a schema and data migration with verification and rollback |
| DTA02 | write | Integrate API services with error handling and request retries |
| DTA03 | read | Analyze slow queries and propose indexes and rewrites, without applying |
| DTA04 | write | Design a data model or schema from the domain and access patterns |
| DTA05 | verify | Validate data quality and pipeline correctness |
| UIX01 | read | Assess usability, consistency and states of user flows |
| UIX02 | verify | Verify accessibility and keyboard and assistive-technology use |
| UIX03 | verify | Verify internationalization of strings, formats and translations |
| DCM01 | write | Write guides and READMEs consistent with the real product |
| DCM02 | write | Document APIs and contracts from the implementation |
| DCM03 | write | Create a diagram from the real code and check it against the code |
| REL01 | write | Prepare release notes and delivery checks |
| REL02 | write | Configure pipelines, containers and infrastructure as code |
| REL03 | write | Write a blameless incident postmortem |
| REL04 | write | Mitigate a live incident: stabilize, roll back or hotfix |
| REL05 | write | Add observability: logs, metrics, traces and alerts for key flows |
| GIT01 | read | Write a conventional commit message from the staged changes |
| GIT02 | write | Prepare commits and pull requests with verified scope, message and checks |
| GIT03 | read | Triage open issues and pull requests |
| GIT04 | write | Resolve merge or rebase conflicts preserving both intents |
| GIT05 | write | Address pull request review comments and verify each one |
| SIT01 | write | Define the requirements, audience and success criteria of a site or app |
| SIT02 | write | Choose the stack, hosting and architecture of a site or app with trade-offs |
| SIT03 | write | Design information architecture, user flows, content and a small design system |
| SIT04 | write | Scaffold the project and build a first working vertical slice |
| SIT05 | write | Develop the remaining features in phases with tests and accessibility checks |
| SIT06 | write | Prepare release, hosting, monitoring, backups and handover of a site or app |
| SIT07 | write | Harden a website against common attacks and abuse |
| SIT08 | write | Verify and update site indexing: sitemap, robots, webmaster tools, schema |
| SIT09 | write | Control AI crawlers and bots on a website |
| LLM01 | read | Rank company AI use cases by data readiness and feasibility |
| LLM02 | write | Design a local inference system: models, hardware, serving, scaling and limits |
| LLM03 | write | Connect inference to business applications and production systems safely |
| LLM04 | write | Build a local-AI chatbot to embed in an existing website |
| LLM05 | write | Design retrieval (RAG) over company documents with access control and evals |
| LLM06 | write | Operate an AI system in production with evaluation and monitoring |
| LLM07 | read | Assess AI privacy, security and compliance (GDPR, AI Act, prompt injection) |
| LLM08 | write | Automate a business process with AI agents, tools and human review |
