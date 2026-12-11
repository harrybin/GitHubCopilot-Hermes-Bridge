# RPI Plan: Public OSS baseline

## Task Metadata

* Task ID: `public-oss-baseline`
* Task slug: `public-oss-baseline`
* Plan date: `2026-12-12`
* Revision purpose: Plan the accepted `RV-001` follow-up.

## Executive Summary

* Bottom line: Complete the public OSS baseline by adding the explicitly requested root agent guidance while preserving the validated, non-operational project status.
* Why this matters: Repository agents need project-specific instructions that reinforce the safe scope already stated in the contributor documentation.
* Planning result: Revision complete and ready for implementation; `P04-T01` is the only pending task, addressing accepted finding `RV-001`.
* Confidence and uncertainty: The missing file and its original user requirement are established by the public-tree review; no design decision or additional research is needed.

### What You May Not Know

* The baseline remains intentionally non-operational. A live observer, transport, event contract, and installation as a service are explicitly out of scope.
* Review finding `RV-001` identified that the original explicit request for a root `AGENTS.md` was omitted from both the public tree and `P01-T01`.

## Phase Checklist

### After

```mermaid
flowchart LR
    accTitle: After: repository guidance and checks describe the disabled prototype
    accDescr: The public root contains governance and agent guidance, while tests and CI check the disabled status command.
    subgraph repo["`<code>.</code>`"]
        docs["`**<code>Governance docs</code>**
        Describe safe project scope
        new · P01`"]
        agent["`**<code>AGENTS.md</code>**
        Guides repository agents
        new · P04`"]
        status["`**<code>src/status.js</code>**
        Reports disabled state
        new · P02`"]
        tests["`**<code>test/status.test.js</code>**
        Checks the command
        new · P02`"]
        ci["`**<code>.github/workflows/ci.yml</code>**
        Runs focused checks
        new · P02`"]
    end
    docs -.->|describes| status
    tests -.->|checks| status
    ci -->|runs| tests
    classDef new stroke-dasharray: 6 4,stroke-width:2px
    class docs,agent,status,tests,ci new
```

Key: arrows point from a part to what it uses; dotted arrows, docs and tests; dashed border, new; each tag names the phase that adds the part.

The root `AGENTS.md` adds the previously omitted repository-specific instructions (P04) without changing existing code connections. Governance docs explain the disabled status, and CI runs tests that check it (P01, P02).

<!-- rpi:phase id=P01 -->
### [x] P01: Establish project governance

Goals:
* Give contributors accurate scope, safe guidance, and standard community policies.

Dependencies:
* None.

Changes in the map: Governance and guidance.

<!-- rpi:task id=P01-T01 -->
#### [x] P01-T01: Create English project and community guidance

Goals:
* Make the project's actual status, contribution process, security reporting, and MIT license clear.

Requirements:
* `FR-001`, `FR-002`, `NFR-001`, `NFR-002`.

Details:
* Create a README, neutral MIT license, contribution and security policies, code of conduct, and appropriate issue and pull request templates.
* Do not prescribe operational setup or imply that notifications work.

References:
* Assignment: required documentation, privacy, and scope.

Dependencies:
* None.

<!-- rpi:phase id=P02 -->
### [x] P02: Establish an executable baseline

Goals:
* Give contributors a safely executable status command and automated checks without implementing transport.

Dependencies:
* `P01`.

Changes in the map: Disabled status command, focused tests, CI checks.

<!-- rpi:task id=P02-T01 -->
#### [x] P02-T01: Add a disabled prototype and focused checks

Goals:
* Provide a minimal offline command that accurately reports the disabled prototype and tests its behavior.

Requirements:
* `FR-003`, `FR-004`, `NFR-001`, `NFR-002`, `NFR-003`.

Details:
* Use Node.js built-in features with no runtime dependencies. Add focused tests for the actual command output and non-operational state; use supported Node 22 and 24 in CI.
* Add quality scripts and a GitHub Actions workflow running those scripts. No observer, delivery, authentication, or service configuration.
* Test ownership: new tests cover the new command and failure/argument behavior; no existing tests or files require removal. Limit additions to one focused test file.

References:
* Assignment: disabled transport and CI requirements.

Dependencies:
* `P01-T01`.

<!-- rpi:phase id=P03 -->
### [x] P03: Validate and publish

Goals:
* Verify and publish the curated baseline on top of the existing empty public initial commit without rewriting history.

Dependencies:
* `P02`.

Changes in the map: P01 governance docs and P02 status, tests, and CI are validated and published; no additional components.

<!-- rpi:task id=P03-T01 -->
#### [x] P03-T01: Validate content and publish

Goals:
* Confirm the checks, content safety, commit, and public remote state.

Requirements:
* `FR-005`, `NFR-001`, `NFR-002`, `NFR-003`.
* Preserve the existing public initial commit and its metadata; do not import private repository history.

Details:
* Run focused tests, CI-equivalent commands, secret scanning and a review of tracked files and public history.
* Commit the curated baseline on top of the existing empty public initial commit and push only after checks pass; independently verify the remote tree and commit. Record publication blockers without claiming success.

References:
* Assignment: public-only publication and exact commit reporting.

Dependencies:
* `P02-T01`.

<!-- rpi:phase id=P04 -->
### [ ] P04: Add the requested repository agent guidance

Goals:
* Give coding agents concise English instructions that reinforce the project's documented scope and safe non-operational status.

Dependencies:
* `P03`.

Changes in the map: Root `AGENTS.md` agent guidance.

<!-- rpi:task id=P04-T01 -->
#### [ ] P04-T01: Add English root agent instructions

Goals:
* Ensure repository agents can find accurate project-specific instructions at the repository root before making changes.

Requirements:
* `FR-005`, `FR-006`, `NFR-001`, `NFR-002`, `RV-001`.
* Add an English root `AGENTS.md` whose guidance is consistent with the non-operational baseline and does not imply unverified notification behavior.
* Publish only the validated update to the existing public feature branch, preserving its history.

Details:
* The public repository has a README and contributor guidance, but no root `AGENTS.md`; `RV-001` records the omission from the original user request and plan.
* Keep guidance concise and specific to this repository. Preserve the documented disabled state and established privacy and scope boundaries; do not introduce service installation, credentials, event observation, or delivery instructions.
* Test ownership: documentation-only; no test additions or removals, maximum test additions `0`, no generated targets, and semantic/regression test coverage is not applicable. Validate by reviewing the new guidance against the existing README and status command; no runtime behavior is changed.
* After the content review, commit and push the guide to the existing `harrybin-public-oss-baseline` branch; do not rewrite history.

References:
* [.copilot-tracking/reviews/logs/2026-12-12/public-oss-baseline-review.md](../../reviews/logs/2026-12-12/public-oss-baseline-review.md): `RV-001` records the accepted requirement and observed omission.
* [README.md](../../../README.md): authoritative current scope and disabled status.
* [CONTRIBUTING.md](../../../CONTRIBUTING.md): existing contribution and language conventions.
* [src/status.js](../../../src/status.js): current offline disabled-status behavior.

Dependencies:
* `P03-T01`.

## User Decisions and Requirements

### Confirmed User Direction

* Create an English public OSS baseline with MIT licensing, documentation, tests, and CI in the new repository.
* Include an English root `AGENTS.md` with repository-specific agent guidance; this was explicitly requested in the original task and accepted for follow-up under `RV-001`.
* Preserve the private repository and its history; do not copy private operational evidence or secrets.
* Keep live notification functionality disabled and describe its actual status honestly.
* Commit and push only after validation and content checks.
* Retain the existing public initial commit and its author metadata; do not rewrite history.

### Planning Decisions and Feedback

| Group | Decision | Status | Owner | Rationale | Evidence | Impact |
|---|---|---|---|---|---|---|
| D1 | Critique | Confirmed skipped | Coordinator | Preserve the existing skipped critique disposition; this accepted review follow-up does not start another critique. | Existing plan and `RV-001` | Ready without a new critique verdict. |
| D2 | Prototype | Confirmed | Agent | An offline status command is useful without asserting unverified contracts. | Originally empty public tree and explicit scope | `P02-T01` |
| D3 | Existing history | Confirmed | User | Retain the already-public initial commit and its metadata. | User-directed follow-up | `P03-T01` |
| D4 | Add the omitted `AGENTS.md` requirement | Confirmed | User | The original explicit request already determines the expected deliverable; this `/rpi-plan` invocation continues the accepted `RV-001` route. | Original user request; `RV-001` in the review record | Add `FR-006` and `P04-T01`; no unresolved choice. |

## Planning Readiness and Next Step

| Field | Record |
|---|---|
| Planning execution and readiness | Complete; ready for implementation. `P01`–`P03` remain complete and `P04-T01` is the only pending task. |
| Decision participation | `user-owned`; manual `/rpi-plan` invocation, continuing the user's original explicit `AGENTS.md` requirement and accepted `RV-001` route. |
| Blockers | None. |
| Latest critique | Skipped by coordinator direction in the existing plan; no new critique is started for this accepted review follow-up. |
| Relevant research | Not applicable; the review and repository evidence resolve the planning question without further research. |
| Plan | `.copilot-tracking/plans/2026-12-12/public-oss-baseline-plan.md` |
| Changes-record role | `.copilot-tracking/changes/2026-12-12/public-oss-baseline-changes.md` records implementation evidence. |
| Continuation owner | User; manual RPI. |
| Required gates or confirmations | The accepted review finding and explicit original requirement are confirmed; no unresolved planning choice. The existing critique remains skipped by coordinator direction. |
| Next action | User may invoke `/rpi-implement` for `P04-T01`; keep earlier completed tasks checked and record the documentation review in the existing changes log. |

## Goals

* Provide a safe public contributor baseline with meaningful automated checks.
* Provide repository-specific agent instructions that preserve the public project's documented scope.

## Scope and Non-Goals

* In scope: governance, documentation, an offline disabled-status command, tests, CI, and safe publication.
* In scope: an English root `AGENTS.md` that complements the existing contributor guidance without changing runtime behavior.
* Out of scope: live notification observation and transport, private repository changes, and importing private history.

## Functional Requirements

* `FR-001`: Explain current status, scope, and safe local development.
* `FR-002`: Provide MIT licensing and community, contribution, and security guidance.
* `FR-003`: Provide an offline command that reports the prototype is disabled.
* `FR-004`: Run focused tests and quality checks in CI.
* `FR-005`: Publish only the validated public tree to the authorized public repository.
* `FR-006`: Provide concise English repository-specific agent guidance at the public repository root, consistent with the non-operational project status.

## Non-Functional Requirements

* `NFR-001`: All public content is English and contains no private operational evidence or secrets, verified by content review and scanning.
* `NFR-002`: No live notification behavior or unsupported installation guidance is shipped.
* `NFR-003`: Checks run with supported Node releases and no third-party runtime dependencies.

## Risks and Open Questions

| Priority | Type | Risk | Affected work | Impact | Smallest action | Owner |
|---|---|---|---|---|---|---|
| H | Risk | Private data or unsupported claims could be published. | `P01-T01`, `P02-T01`, `P03-T01`, `P04-T01` | Disclosure or misleading documentation | Keep agent guidance within the reviewed public scope and scan the public tree before publication. | Agent |
| L | Accepted risk | The already-public initial commit retains its existing author metadata. | `P03-T01` | The metadata remains public. | User directed retention of the existing history. | User |

## Dependencies

* Node.js 22 or 24: runs development checks and CI.
* Authorized GitHub access: required for pushing and remote verification.

## Sources

* Assignment: confirmed user request and publication boundaries.
* Public repository history: the initial commit had an empty tracked tree and was retained by user direction while the baseline was published.
* [.copilot-tracking/reviews/logs/2026-12-12/public-oss-baseline-review.md](../../reviews/logs/2026-12-12/public-oss-baseline-review.md): `RV-001` confirms the explicit root `AGENTS.md` request is absent from the public tree and original plan.
* Business source search: Searched the repository for `.adr-config.yml`, Markdown `brd_id`/`prd_id` frontmatter, and Markdown references to `Copilot-Hermes bridge`, `agent instructions`, and `public OSS baseline`; no relevant business sources were found.

## Critique Disposition

* Critique setting and provenance: `skip`; coordinator direction in the original plan, preserved for this accepted review follow-up.
* Critique status: skipped; no verdict.
* Limitation: no independent critique was requested.

## Artifact Self-Check

* [x] Executive Summary, What You May Not Know, and the Phase Checklist present the full intended state and the `RV-001` addition.
* [x] Confirmed direction, decisions, readiness, goals, scope, requirements, risks, and dependencies are current and consistent.
* [x] Decision participation and provenance are recorded; no unresolved planning choice remains.
* [x] Every functional and non-functional requirement is cited by at least one task, including `FR-006` in `P04-T01`.
* [x] `P01`–`P04` have stable markers, Goals, Dependencies, and map lines; P03 publishes the P01–P02 parts without adding a component, and `P04-T01` has Goals, Requirements, Details, References, and Dependencies.
* [x] `P04-T01` sets documentation-only test ownership, no test changes, no generated targets, and a content-consistency review.
* [x] The After map covers the root guidance, existing docs, status command, tests, and CI; arrows are directional and labeled, and its tags match phase lines. Before is omitted because existing connections are unchanged.
* [x] Code, commands, symbols, and the not-yet-created `AGENTS.md` use backticks; existing files and artifacts use workspace-relative links.
* [x] Existing critique is preserved as skipped by coordinator direction; no new critique is started for this accepted review follow-up.
* [x] Follow-up research into live identity, event, and delivery contracts remains outside active acceptance scope.
* Checked sections: Executive Summary, After map, all phases and tasks, decisions, readiness, goals, scope, requirements, risks, dependencies, sources, critique disposition, follow-ups, and handoff.
* Missing or limited sections: The Mermaid map was checked against the textual rules but not rendered in light and dark themes; no relevant BRD, PRD, or ADR was found.

## Follow-Up Items

* Research and validate identity, event, and delivery contracts before implementing a live bridge; outside this baseline, owned by future project work.

## Handoff

* Authoritative implementation handoff: Planning Readiness and Next Step.
