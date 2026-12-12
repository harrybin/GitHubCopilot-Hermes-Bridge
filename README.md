# GitHub Copilot–Hermes Bridge

**Status: blocked, not installed, not forwarding.** Version 0.1.3 is a
fail-closed configuration diagnostic, not a notification bridge. It does not
start a service, observe sessions, send data, or affect prompts. Selecting a
project does not enable forwarding.

## Intended scope

Only explicitly selected persistent projects and their verifiably coordinated
child sessions are intended to be eligible. `config.example.json` contains no
selected projects. Every other project is excluded; sharing a repository or working
directory is not proof of membership. Configuration expresses intent only.
No actual project or child session is authorized by this baseline. The root-ID
selection helper matches configured IDs only; it does not prove a runtime
event's identity, discover children, or enable forwarding.

## Why activation is blocked

The installed Copilot SDK documentation (`docs/extensions.md` and
`extension.d.ts`) describes `joinSession()` as joining the **current
foreground session**. Its `session.on` observes that session's events; the
SDK's `user_input.requested` and `user_input.completed` event shapes do not
establish persistent Desktop Project identity or guarantee observation of all
coordinated child questions. The app's session listing exposes
`coordinating_creator_session_id` for some children, but this observation does
not demonstrate a supported, non-interactive way for an extension to obtain and
continuously verify that relationship. A repo path or agent-generated claim
must not be substituted for an authoritative relationship.

SDK input events are transient, and it remains unverified whether a passive
subscription observes the Desktop's structured questions without affecting
their routing. An event may also originate from a sub-agent.

The Conduit implementation's `pulse_delivery.py` describes a
Pulse as a hidden Home-chat turn with tagged attempt reconciliation. The
`hermes conduit-push pulse probe` CLI requests a delivery check; it does not
accept a specific question. `conduit_notify` is a Hermes turn tool: it stages
text for that turn's final reply and explicitly does not send independently.
The plugin documents the authenticated relay `/v1/events` endpoint, which is
an alternative notification path, but it is not Pulse ingestion. Its gateway
credential is bound to the existing pairing, and the plugin's sender applies
profile privacy and encryption before posting. A separately supported
integration contract for safely reusing that pairing without exporting its
credentials or bypassing those protections has not been established.

The documented `hermes conduit-push test` command sends a fixed connectivity
message; its phone-visible title and body do not identify it explicitly as a
test. A general test notification or probe would not verify this bridge or
establish handset receipt. No arbitrary Pulse, fake dashboard session, private
database write, new public endpoint, or server restart is used.

Before implementing forwarding, establish supported contracts for authoritative
project membership and complete request/resolution observation, safe filtering
of sensitive questions, and authenticated request submission plus delivery
reconciliation. Verify them against the running app and server. An ambiguous
send must not be blindly retried. Phone receipt requires independent evidence;
server acceptance or a Hermes reply alone is not handset delivery.

## Android / AllFather prerequisites

The AllFather Android implementation uses Firebase Cloud Messaging (FCM), not the
standard Conduit relay's iOS/APNs-only path. Its README and
`relay/README.md` document a Firebase-configured Android build and its
FCM-capable relay. `PushState.configured` checks the build's FCM application
ID; `NotificationsPage` does not offer push enablement when it is absent.
The relay requires a service account configured through `FCM_SERVICE_ACCOUNT`.
The Google Play publishing account must not be assumed to have FCM access.

The next setup steps are:

1. Verify the installed Android build has the intended Firebase configuration
   and that the running FCM-capable relay can authenticate to Firebase. Keep
   credentials out of chat and source control.
2. Verify the device can reach the relay over its intended authenticated route.
   Do not substitute Play publishing credentials or open a public
   unauthenticated bridge endpoint.
3. In AllFather, open **Settings > Notifications**, configure the reachable
   relay and enable notifications. The app registers the phone and pairs the
   dashboard profile using its authenticated dashboard connection.
4. Verify pairing and encryption from the host, then perform one visibly
   marked notification test. Record relay acceptance separately from confirmed
   phone display. Do not retry an uncertain send blindly.

Notification setup alone does not establish the Copilot Project/session
identity and observation contracts required by the bridge.

## Windows diagnostic

Requires Node.js 22 or 24. In PowerShell, from a checkout of this repository:

```powershell
npm test
npm run check
npm start
npm run status -- config.example.json
```

The example may be copied to a local JSON file and edited without reinstalling.
Use only canonical project IDs, not repository IDs or paths. The diagnostic
reports the number selected and always reports `forwarding: disabled`; invalid
configuration fails without printing its contents. It does not check whether
IDs exist or relationships are valid. Do not put credentials in configuration.
Keep local project identifiers out of public commits.
The optional ID check reports only whether that literal root ID is configured;
it does not report the ID itself or establish an event's origin.

## Installation, authentication, and removal

There is **no global installation or background service** in this baseline:
installing an observer before the contracts are verified would be misleading.
No Hermes credentials are requested or stored. When a supported transport is
available, use only existing authorized credentials via a secure UI; never
paste secrets into chat or logs. Updates are source updates; rerun the
diagnostic and tests after updating. To remove this baseline, delete only your
own checkout or configuration copy. There is no global component to uninstall.

## Validation limits

Tests check configuration validation and that empty or selected lists remain
disabled. An isolated, in-memory correlation ledger is tested for duplicates,
resolution, timeouts and explicit outcomes; it has no observer, transport, or
question payload. It is not connected to the diagnostic and loses state at
process exit, so it is not sufficient for production deduplication. Tests do
**not** verify event delivery, child identity, redaction of live questions, or
an end-to-end notification. No claim is made about Hermes acceptance, Conduit
delivery, or handset receipt.

See [PLAN.md](PLAN.md) for the investigated alternatives and executable
acceptance gates.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md),
and [SECURITY.md](SECURITY.md). Do not include private logs, credentials,
personal data, or infrastructure-specific configuration in public contributions.

## License

[MIT](LICENSE).
