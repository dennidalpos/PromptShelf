# BLD11 — Scaffold new modules with structure, configuration and tests

Basis: GitHub Docs, Creating a template repository (https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository).

A template repository lets anyone with access create a new repository with the same directory structure and files as the default branch (optionally all branches). Branches created from a template have unrelated histories, and a template cannot include files stored with Git LFS.
1. Study two similar existing modules (or the template): layout, naming, dependency rules, test placement and configuration.
2. Propose the file tree and the public interface; ask for confirmation if it departs from the conventions.
3. Create the skeleton with minimal real code, one passing test and the registrations the build needs.
4. Run build, tests and linters; fix only what the scaffold causes.
5. If the scaffold will be reused, say whether it belongs in a template repository and what that implies (no Git LFS files, new history).

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "define the scaffolding of the new module"]
