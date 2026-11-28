# Fonti autorevoli dei prompt

Aggiornato il 2026-11-28. Ogni card di `prompts-ready/` è collegata a una o più fonti pubbliche per **argomento**.

## Stato della riscrittura dalle fonti

Riscritte leggendo il testo della fonte (89): BLD01, BLD02, BLD03, BLD04, BLD05, BLD06, BLD07, BLD08, BLD09, BLD10, BLD11, BLD12, DCM01, DCM02, DCM03, DTA01, DTA02, DTA03, DTA04, DTA05, GIT01, GIT02, GIT03, GIT04, GIT05, LLM01, LLM02, LLM03, LLM04, LLM05, LLM06, LLM07, LLM08, PLN01, PLN02, PLN03, PLN04, PLN05, PLN06, PLN07, PLN08, QUA01, QUA02, QUA03, QUA04, QUA05, QUA06, QUA07, QUA08, QUA09, REL01, REL02, REL03, REL04, REL05, REV01, REV02, REV03, REV04, REV05, REV07, REV08, RSK01, RSK02, RSK03, RSK04, RSK05, RSK06, RSK07, RSK08, RSK09, SIT02, SIT03, SIT05, SIT06, SIT07, SIT08, SIT09, UIX01, UIX02, UIX03, UND01, UND03, UND04, UND05, UND06, UND08, UND09, UND10.

Le altre 7 card hanno ancora il testo originale: la fonte è collegata solo per argomento. Limiti: il testo ufficiale di GDPR e AI Act su EUR-Lex non è raggiungibile in automatico (le card GDPR citano un sito non ufficiale con avviso), e diverse fonti sono pagine indice senza una procedura da cui derivare un prompt.

**Cosa è verificato:** ogni URL ha risposto con HTTP 2xx il 2026-11-28; il collegamento card-fonte è un giudizio di pertinenza.

## Fonti (61)

| Fonte | URL | Card |
|---|---|---|
| NN/g: 10 Usability Heuristics | https://www.nngroup.com/articles/ten-usability-heuristics/ | SIT03, SIT05 |
| 12-factor: Config | https://12factor.net/config | SIT02 |
| 12-factor: Dev/prod parity | https://12factor.net/dev-prod-parity | SIT02 |
| 12-factor: Build, release, run | https://12factor.net/build-release-run | SIT06 |
| 12-factor: Logs | https://12factor.net/logs | SIT06 |
| OWASP Cheat Sheet: SQL Injection Prevention | https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html | RSK03 |
| Technical Debt (Fowler) | https://martinfowler.com/bliki/TechnicalDebt.html | REV03 |
| W3C: Localization vs. Internationalization | https://www.w3.org/International/questions/qa-i18n | UIX03 |
| OWASP GenAI: LLM01 Prompt Injection | https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | LLM04, LLM05, LLM07 |
| Great Expectations: GX Core overview | https://docs.greatexpectations.io/docs/core/introduction/gx_overview/ | DTA05 |
| AGENTS.md | https://agents.md/ | UND01 |
| Anthropic: Building effective agents | https://www.anthropic.com/engineering/building-effective-agents | LLM03, LLM08 |
| Anthropic: define success criteria and build evaluations | https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests | QUA08, LLM05, LLM06 |
| Architectural Decision Records | https://adr.github.io/ | PLN02, PLN03, PLN07, REV03 |
| Conventional Commits 1.0.0 | https://www.conventionalcommits.org/en/v1.0.0/ | GIT01, GIT02 |
| Diátaxis documentation framework | https://diataxis.fr/ | UND03, REV07, DCM01, DCM02 |
| Docker: build best practices | https://docs.docker.com/build/building/best-practices/ | REL02 |
| DORA capabilities | https://dora.dev/capabilities/ | UND05, PLN05, QUA05 |
| Eradicating Non-Determinism in Tests (Fowler) | https://martinfowler.com/articles/nonDeterminism.html | BLD02, QUA09 |
| EU AI Act (Regulation 2024/1689) | https://eur-lex.europa.eu/eli/reg/2024/1689/oj | LLM07 |
| Evolutionary Database Design (Fowler) | https://martinfowler.com/articles/evodb.html | BLD07, DTA01, DTA04 |
| GDPR (Regulation 2016/679) | https://eur-lex.europa.eu/eli/reg/2016/679/oj | RSK05, RSK07, LLM07 |
| Git documentation | https://git-scm.com/docs | GIT04 |
| GitHub Docs: about merge conflicts | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts | GIT04 |
| GitHub Docs: about READMEs | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes | UND01, DCM01 |
| GitHub Docs: code security | https://docs.github.com/en/code-security | BLD10, REV04, RSK04, RSK06 |
| GitHub Docs: healthy contributions | https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions | UND08 |
| GitHub Docs: issues | https://docs.github.com/en/issues | UND06, UND09, PLN08, GIT03 |
| GitHub Docs: reviewing changes in pull requests | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests | REV01, GIT02, GIT05 |
| GitHub Docs: template repositories | https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository | BLD11 |
| Google API Improvement Proposals | https://google.aip.dev/ | PLN04, REV08, DTA02 |
| Google Engineering Practices: code review | https://google.github.io/eng-practices/review/ | BLD01, BLD03, REV01, REV02, REV10, GIT05 |
| Google Search Central: crawlers | https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers | SIT09 |
| Google Search Central: sitemaps | https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview | SIT08 |
| Google SRE Book: Managing Incidents | https://sre.google/sre-book/managing-incidents/ | UND04, REL04 |
| Google SRE Book: Monitoring Distributed Systems | https://sre.google/sre-book/monitoring-distributed-systems/ | BLD12, QUA07, REL05, SIT06 |
| Google SRE Book: Postmortem Culture | https://sre.google/sre-book/postmortem-culture/ | REL03 |
| Great Expectations documentation | https://docs.greatexpectations.io/docs/ | UND07, DTA05 |
| Keep a Changelog 1.1.0 | https://keepachangelog.com/en/1.1.0/ | REL01 |
| MDN: Web security | https://developer.mozilla.org/en-US/docs/Web/Security | SIT07 |
| Mocks Aren't Stubs (Fowler) | https://martinfowler.com/articles/mocksArentStubs.html | QUA04 |
| Nielsen Norman Group: 10 Usability Heuristics | https://www.nngroup.com/articles/ten-usability-heuristics/ | UIX01 |
| NIST AI Risk Management Framework | https://www.nist.gov/itl/ai-risk-management-framework | QUA08, LLM01, LLM06 |
| NIST SP 800-218 Secure Software Development Framework | https://csrc.nist.gov/pubs/sp/800/218/final | REV05, RSK03 |
| OpenAPI Specification | https://spec.openapis.org/oas/latest.html | PLN04, DTA02, DCM02 |
| OpenSSF Scorecard | https://scorecard.dev/ | REV04, REV05, RSK06 |
| OpenTelemetry documentation | https://opentelemetry.io/docs/ | UND04, REL05 |
| OWASP Application Security Verification Standard | https://owasp.org/www-project-application-security-verification-standard/ | RSK02 |
| OWASP Secrets Management Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html | RSK04, RSK07, RSK09 |
| OWASP Secure Headers Project | https://owasp.org/www-project-secure-headers/ | SIT07 |
| OWASP Threat Modeling | https://owasp.org/www-community/Threat_Modeling | RSK01 |
| OWASP Top 10 | https://owasp.org/www-project-top-ten/ | RSK02, RSK03, SIT07 |
| OWASP Top 10 for LLM Applications | https://owasp.org/www-project-top-10-for-large-language-model-applications/ | LLM03, LLM04, LLM05, LLM07 |
| PostgreSQL: Using EXPLAIN | https://www.postgresql.org/docs/current/using-explain.html | DTA03 |
| Refactoring Catalog (Fowler) | https://refactoring.com/catalog/ | PLN06, BLD04, BLD05, BLD06, BLD08, REV02, REV03 |
| Refactoring: Remove Dead Code (Fowler) | https://refactoring.com/catalog/removeDeadCode.html | REV09 |
| RFC 9309: Robots Exclusion Protocol | https://www.rfc-editor.org/rfc/rfc9309 | SIT08, SIT09 |
| Schema.org documentation | https://schema.org/docs/documents.html | SIT08 |
| Semantic Versioning 2.0.0 | https://semver.org/ | BLD10, REV08, REL01 |
| SLSA supply-chain framework | https://slsa.dev/ | REV05 |
| SPDX specification | https://spdx.dev/ | RSK08 |
| Strangler Fig Application (Fowler) | https://martinfowler.com/bliki/StranglerFigApplication.html | PLN06, BLD09 |
| The C4 model | https://c4model.com/ | PLN03, DCM03 |
| The Practical Test Pyramid (Fowler) | https://martinfowler.com/articles/practical-test-pyramid.html | BLD01, BLD02, QUA01, QUA02, QUA03 |
| The Scrum Guide | https://scrumguides.org/scrum-guide.html | UND10, PLN01, PLN08, QUA06 |
| The Twelve-Factor App | https://12factor.net/ | BLD09, RSK09, REL02, SIT02, SIT04, SIT06 |
| vLLM documentation | https://docs.vllm.ai/ | LLM02 |
| W3C Internationalization | https://www.w3.org/International/ | UIX03 |
| W3C WAI-ARIA Authoring Practices Guide | https://www.w3.org/WAI/ARIA/apg/ | UIX02 |
| W3C WCAG 2.2 | https://www.w3.org/TR/WCAG22/ | UIX02, SIT03, SIT05 |
| web.dev Learn | https://web.dev/learn | SIT01, SIT02, SIT03, SIT04, SIT05 |

## Card senza fonte esterna

UND02, REV06: recuperate su richiesta, nessuna fonte pubblica specifica.

## Rinumerazione del 2026-11-28

I codici sono stati rinumerati senza buchi. Mappa vecchio → nuovo (solo i codici cambiati):

UND05→UND04, UND06→UND05, UND07→UND06, UND09→UND07, UND10→UND08, UND11→UND09, UND12→UND10, BLD10→BLD09, BLD11→BLD10, BLD12→BLD11, BLD13→BLD12, REV11→REV10, LLM09→LLM08

## Card rimosse (42, con i codici vecchi)

Rimosse perché basate su procedure interne di SecondBrain o prive di riferimento pubblico.

- UND04: Find official sources that fit the technical problem
- UND08: Synthesize findings from several sources into one cited summary
- BLD09: Translate code to another programming language preserving behavior
- REV10: Merge audit findings into one report with a ranked remediation plan
- DCM04: Survey a repository and propose its specific agent directives
- SES01: Start a session: context, repository state, alignment and next tasks
- SES02: Close the session with memories, tracker and handoff updated
- SES03: Stop the agent and hand the session over to another IDE or account
- SES04: Resume work stopped by a usage limit, importing it from another account
- TRK01: Read memory, context and tracker of the current repository and list its tasks
- TRK02: Complete the next ready task of the open repository
- TRK03: Inspect the repo and find leftover tasks against the real code
- TRK04: Run ready autonomous tasks with the runner and record the outcome
- TRK06: Reorder the tracker: development first, qualifications after
- TRK07: Analyze a non-runnable task and ask what makes it autonomous
- TRK08: Unblock and prepare tasks for unattended runs, one at a time
- TRK09: Reconcile conflicting or invalid queued writes and orphan receipts
- TRK10: Align local instructions, context, memory and tracker
- TRK12: Apply a tracker triage: close integrated tasks, cancel the non-integrable
- TRK13: Set or lift the greenfield lock (versions, changelog, migrations, aliases)
- LLM08: Estimate the cost and ROI of company AI with an adoption plan
- KNW02: Compact the dossier preserving originals, facts and TOC
- KNW03: Manage SecondBrain entities
- KNW04: Check the authoritative source registry and its metadata
- KNW05: Collect authoritative sources and rebuild the source views
- WKS01: Guide the first-run setup of SecondBrain, IDE, agent, directives and MCP
- WKS02: Activate SecondBrain after discovery and asset selection
- WKS03: Check the workstation assets against the approved associations
- WKS04: Align IDE and workstation assets with the approved directive texts
- WKS05: Check the IDE instructions, profiles and loading receipts
- WKS06: Register an IDE account or root and record an observation receipt
- WKS07: Install the SecondBrain MCP server in the IDEs and verify the handshake
- WKS08: Install or update the skills selected after a project analysis
- WKS09: Run the deterministic compressed backup and verify the SHA-256 digests
- DIR01: Maintain a prompt card or preset of the catalog
- DIR03: Update a skill from authoritative sources and verify the diff
- DIR04: Audit the prompt catalog for gaps, overlaps and drift
- UPK01: Check the health of directives, IDEs, prompts, tests and publication
- UPK02: Verify backups with a real restore test and report coverage gaps
- UPK03: Review .runtime and clean up in preview; apply only with authorization
- UPK04: Refresh authoritative sources, skills and tool versions and verify the diff
- UPK05: Prepare a directive revision: proposal, preview, version, changelog, checks

## Fonti delle direttive (Agent builder)

Aggiornato il 2026-11-28. Ogni direttiva di `data/directives.json` cita una o più fonti; `node tools/check-sources.mjs` verifica che ogni URL risponda con HTTP 2xx (63/63 il 2026-11-28). Il collegamento direttiva-fonte è un giudizio di pertinenza e il testo è una parafrasi breve, non una citazione.

### Formati dei file agent (letti dalla documentazione ufficiale il 2026-11-28)

| Formato | File generato | Riferimento |
|---|---|---|
| claude | `CLAUDE.md` | https://code.claude.com/docs/en/memory |
| agents | `AGENTS.md` | https://agents.md/ |
| gemini | `GEMINI.md` | https://google-gemini.github.io/gemini-cli/docs/cli/gemini-md.html |
| copilot | `.github/copilot-instructions.md` | https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions |
| cursor | `.cursor/rules/directives.mdc` | https://cursor.com/docs/context/rules |
| windsurf | `.windsurf/rules/directives.md` | https://docs.devin.ai/cli/extensibility/rules.md |
| aider | `CONVENTIONS.md` | https://aider.chat/docs/usage/conventions.html |

Limiti noti: la documentazione di Windsurf ora redirige a docs.devin.ai e non indica limiti di dimensione; per Copilot la documentazione non riporta un limite di caratteri per la code review; CLAUDE.md è consigliato sotto circa 200 righe e le regole Cursor sotto 500 righe (linee guida, non limiti rigidi).

### Fonti e direttive collegate

| Fonte | URL | Direttive |
|---|---|---|
| 12-factor: Build, release, run | https://12factor.net/build-release-run | rel03 |
| 12-factor: Config | https://12factor.net/config | prv02 |
| 12-factor: Dev/prod parity | https://12factor.net/dev-prod-parity | rel08 |
| 12-factor: Logs | https://12factor.net/logs | sec08, rel04 |
| AGENTS.md | https://agents.md/ | ctx01, ctx02, ctx06 |
| Aider: specifying coding conventions | https://aider.chat/docs/usage/conventions.html | formato |
| Anthropic: Building effective agents | https://www.anthropic.com/engineering/building-effective-agents | ai06, agt01, agt02, agt05, agt06, agt07 |
| Anthropic: define success criteria and build evaluations | https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests | ai04 |
| Architectural Decision Records | https://adr.github.io/ | doc03 |
| Claude Code: best practices | https://code.claude.com/docs/en/best-practices | ctx01, ctx03, ctx04, agt01, agt03, agt04, agt08 |
| Claude Code: how Claude remembers your project | https://code.claude.com/docs/en/memory | ctx02, ctx04, ctx05, ctx07, agt08 |
| Conventional Commits 1.0.0 | https://www.conventionalcommits.org/en/v1.0.0/ | git01, git02 |
| Cursor: rules | https://cursor.com/docs/context/rules | sty02 |
| Devin/Windsurf: rules | https://docs.devin.ai/cli/extensibility/rules.md | formato |
| Diátaxis documentation framework | https://diataxis.fr/ | doc02 |
| Docker: build best practices | https://docs.docker.com/build/building/best-practices/ | rel05 |
| Eradicating Non-Determinism in Tests (Fowler) | https://martinfowler.com/articles/nonDeterminism.html | bld03 |
| EU AI Act (Regulation 2024/1689) | https://eur-lex.europa.eu/eli/reg/2024/1689/oj | ai07 |
| Evolutionary Database Design (Fowler) | https://martinfowler.com/articles/evodb.html | dat01, dat06 |
| GDPR (Regulation 2016/679) | https://eur-lex.europa.eu/eli/reg/2016/679/oj | prv04, ai07 |
| Gemini CLI: GEMINI.md context files | https://google-gemini.github.io/gemini-cli/docs/cli/gemini-md.html | ctx06, ctx07 |
| Git documentation | https://git-scm.com/docs | git04 |
| GitHub Docs: about merge conflicts | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts | git06 |
| GitHub Docs: about READMEs | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes | doc01 |
| GitHub Docs: code security | https://docs.github.com/en/code-security | sec05 |
| GitHub Docs: issues | https://docs.github.com/en/issues | git05 |
| GitHub Docs: repository custom instructions for Copilot | https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions | formato |
| GitHub Docs: response customization for Copilot | https://docs.github.com/en/copilot/concepts/prompting/response-customization | ctx05 |
| GitHub Docs: reviewing changes in pull requests | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests | git03, git05, rev04 |
| Google API Improvement Proposals | https://google.aip.dev/ | dat02, dat03 |
| Google Engineering Practices: code review | https://google.github.io/eng-practices/review/ | rev02, rev03 |
| Google Engineering Practices: Small CLs | https://google.github.io/eng-practices/review/developer/small-cls.html | bld01, bld05, bld06, git03 |
| Google Engineering Practices: what to look for in a code review | https://google.github.io/eng-practices/review/reviewer/looking-for.html | bld07, sty01, sty03, sty04, rev01, rev04, doc06 |
| Google SRE Book: Monitoring Distributed Systems | https://sre.google/sre-book/monitoring-distributed-systems/ | rel06 |
| Google SRE Book: Postmortem Culture | https://sre.google/sre-book/postmortem-culture/ | rel07 |
| Great Expectations documentation | https://docs.greatexpectations.io/docs/ | dat04 |
| Keep a Changelog 1.1.0 | https://keepachangelog.com/en/1.1.0/ | rel02 |
| MDN: Web security | https://developer.mozilla.org/en-US/docs/Web/Security | sec07 |
| Mocks Aren't Stubs (Fowler) | https://martinfowler.com/articles/mocksArentStubs.html | bld04 |
| NIST AI Risk Management Framework | https://www.nist.gov/itl/ai-risk-management-framework | ai04, ai05 |
| NIST SP 800-218 Secure Software Development Framework | https://csrc.nist.gov/pubs/sp/800/218/final | rev05 |
| NN/g: 10 Usability Heuristics | https://www.nngroup.com/articles/ten-usability-heuristics/ | ui04 |
| OpenAPI Specification | https://spec.openapis.org/oas/latest.html | doc05 |
| OpenSSF Scorecard | https://scorecard.dev/ | sec05 |
| OWASP Application Security Verification Standard | https://owasp.org/www-project-application-security-verification-standard/ | sec04 |
| OWASP Cheat Sheet: SQL Injection Prevention | https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html | sec02 |
| OWASP Secrets Management Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html | prv01, prv03, prv06 |
| OWASP Secure Headers Project | https://owasp.org/www-project-secure-headers/ | sec07 |
| OWASP Threat Modeling | https://owasp.org/www-community/Threat_Modeling | sec06 |
| OWASP Top 10 | https://owasp.org/www-project-top-ten/ | rev05, sec01, sec03, sec08 |
| OWASP Top 10 for LLM Applications | https://owasp.org/www-project-top-10-for-large-language-model-applications/ | ai01, ai02, ai03, agt07 |
| PostgreSQL: Using EXPLAIN | https://www.postgresql.org/docs/current/using-explain.html | dat05 |
| Refactoring Catalog (Fowler) | https://refactoring.com/catalog/ | bld08 |
| Refactoring: Remove Dead Code (Fowler) | https://refactoring.com/catalog/removeDeadCode.html | bld09 |
| Semantic Versioning 2.0.0 | https://semver.org/ | rel01, dat03 |
| SPDX specification | https://spdx.dev/ | prv05 |
| Technical Debt (Fowler) | https://martinfowler.com/bliki/TechnicalDebt.html | sty05 |
| The C4 model | https://c4model.com/ | doc04 |
| The Practical Test Pyramid (Fowler) | https://martinfowler.com/articles/practical-test-pyramid.html | bld01, bld02 |
| W3C Internationalization | https://www.w3.org/International/ | ui03 |
| W3C WAI-ARIA Authoring Practices Guide | https://www.w3.org/WAI/ARIA/apg/ | ui02 |
| W3C WCAG 2.2 | https://www.w3.org/TR/WCAG22/ | ui01, ui05 |
| web.dev Learn | https://web.dev/learn | ui05 |
