# RPI Plan: Public OSS baseline

## Task Metadata

* Task ID: `public-oss-baseline`
* Task slug: `public-oss-baseline`
* Plan date: `2026-12-12`

## Executive Summary

* Bottom line: Establish an English open-source baseline and an explicitly non-operational status command in the new public repository.
* Why this matters: Contributors need a truthful starting point, governance, and reproducible checks before any bridge can be released.
* Planning result: Complete; the validated baseline was published on its feature branch.
* Confidence and uncertainty: The existing initial commit is retained as directed; the initial baseline commit passed hosted CI.

### What You May Not Know

* A live observer, transport, event contract, and installation as a service are explicitly out of scope.

## Phase Checklist

### After

```mermaid
flowchart LR
    accTitle: Public baseline
    accDescr: Contributors read project guidance and run checks against the disabled prototype.
    subgraph repo["Public repository"]
        docs["Governance and guidance<br/>new · P01"]
        status["Disabled status command<br/>new · P02"]
        tests["Focused tests<br/>new · P02"]
        ci["CI checks<br/>new · P02"]
    end
    docs -->|explains| status
    tests -->|checks| status
    ci -->|runs| tests
    classDef new stroke-dasharray: 6 4,stroke-width:2px
    class docs,status,tests,ci new
```

Key: arrows point from a part to what it acts on; dashed border means new. Guidance explains the disabled command, while CI runs its focused tests.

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

Changes in the map: Publication verifies all new parts.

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

## User Decisions and Requirements

### Confirmed User Direction

* Create an English public OSS baseline with MIT licensing, documentation, tests, and CI in the new repository.
* Preserve the private repository and its history; do not copy private operational evidence or secrets.
* Keep live notification functionality disabled and describe its actual status honestly.
* Commit and push only after validation and content checks.
* Retain the existing public initial commit and its author metadata; do not rewrite history.

### Planning Decisions and Feedback

| Group | Decision | Status | Owner | Rationale | Evidence | Impact |
|---|---|---|---|---|---|---|
| D1 | Critique | Confirmed skipped | Coordinator | No critique is required for this invocation. | Assignment | Ready without a critique verdict. |
| D2 | Prototype | Confirmed | Agent | An offline status command is useful without asserting unverified contracts. | Empty public tree and explicit scope | `P02-T01` |
| D3 | Existing history | Confirmed | User | Retain the already-public initial commit and its metadata. | User-directed follow-up | `P03-T01` |

## Planning Readiness and Next Step

* Planning execution and readiness: Complete and ready.
* Decision participation: Agent-owned under the automatic assignment.
* Blockers: None.
* Critique: Skipped by coordinator direction.
* Relevant research: Not applicable; no private data is necessary for a truthful disabled baseline.
* Plan: `.copilot-tracking/plans/2026-12-12/public-oss-baseline-plan.md`
* Changes-record role: `.copilot-tracking/changes/2026-12-12/public-oss-baseline-changes.md` records implementation evidence.
* Continuation owner: Assigned session; implement the full plan.

## Goals

* Provide a safe public contributor baseline with meaningful automated checks.

## Scope and Non-Goals

* In scope: governance, documentation, an offline disabled-status command, tests, CI, and safe publication.
* Out of scope: live notification observation and transport, private repository changes, and importing private history.

## Functional Requirements

* `FR-001`: Explain current status, scope, and safe local development.
* `FR-002`: Provide MIT licensing and community, contribution, and security guidance.
* `FR-003`: Provide an offline command that reports the prototype is disabled.
* `FR-004`: Run focused tests and quality checks in CI.
* `FR-005`: Publish only the validated public tree to the authorized public repository.

## Non-Functional Requirements

* `NFR-001`: All public content is English and contains no private operational evidence or secrets, verified by content review and scanning.
* `NFR-002`: No live notification behavior or unsupported installation guidance is shipped.
* `NFR-003`: Checks run with supported Node releases and no third-party runtime dependencies.

## Risks and Open Questions

| Priority | Type | Risk | Affected work | Impact | Smallest action | Owner |
|---|---|---|---|---|---|---|
| H | Risk | Private data or unsupported claims could be published. | `P01-T01`, `P02-T01`, `P03-T01` | Disclosure or misleading documentation | Curate and scan the public tree before publication. | Agent |
| L | Accepted risk | The already-public initial commit retains its existing author metadata. | `P03-T01` | The metadata remains public. | User directed retention of the existing history. | User |

## Dependencies

* Node.js 22 or 24: runs development checks and CI.
* Authorized GitHub access: required for pushing and remote verification.

## Sources

* Assignment: confirmed user request and publication boundaries.
* Current repository: an existing public initial commit with an empty tracked tree, retained by user direction.

## Critique Disposition

* Critique setting and provenance: skipped by coordinator direction.
* Critique status: skipped; no verdict.
* Limitation: no independent critique was requested.

## Artifact Self-Check

* Tasks have stable markers, goals, requirements, details, references, and dependencies.
* The change map has not been previewed in both light and dark themes.
* No BRD, PRD, or ADR exists in the empty public tree.

## Follow-Up Items

* Research and validate identity, event, and delivery contracts before implementing a live bridge; outside this baseline, owned by future project work.

## Handoff

* Authoritative implementation handoff: Planning Readiness and Next Step.
