# Bridge implementation plan and evidence

This plan is ordered by the prerequisites that prevent a safe implementation.
Completed investigation is not an assertion that the bridge works.

## 1. Authoritative identity and observation — blocked

- [x] Inspect the installed SDK's foreground extension contract and typed
  session/event APIs.
- [x] Compare the app's session metadata with SDK metadata. The app session
  listing exposes `coordinating_creator_session_id` for some children, whereas
  SDK `SessionMetadata` contains session and workspace context but no
  persistent Project or coordinating-creator identifier. The SDK's
  `sessionManagement.list` is limited to opted-in live peers and exposes a
  creator `parentSessionId`, not a documented Desktop Project membership
  contract. AHP's host catalog contains resource, title, times and status,
  not this relationship.
- [x] Inspect the alternative
  `getClientMetadata` API. `ClientMetadata` is documented as client-owned
  strings that the runtime stores but never interprets, with a client update
  API; assigning a Project ID there would not establish authoritative
  membership. No documented persistent Project or coordinating-creator field
  was found in the SDK declaration search. The app's session tool is not
  documented as an extension RPC. Root-only forwarding still requires
  verifying that the subscribed runtime's ID is the selected app root ID,
  rather than trusting a supplied ID or its working directory. Generic
  metadata must not be used to manufacture that proof.
- [x] Inspect the installed SDK's passive event subscription implementation:
  `session.on` registers local callbacks and does not itself call
  `session.eventLog.registerInterest`. That experimental RPC's declaration
  warns that registering interest can switch runtime behavior and explicitly
  lists `user_input.requested` and `elicitation.requested`. The declarations
  do not prove passive event delivery for the Desktop's structured forms.
  `user_input.requested` is transient, may include a sub-agent `agentId`,
  and does not supply a sensitivity classification. An input responder is not
  a permissible substitute for a passive listener.
- [x] Inspect event types. `user_input.requested` and
  `user_input.completed` are transient and request-ID-correlated; their
  existence does not establish that all Desktop `ask_user`, form, permission
  and plan prompts are exposed to an extension or that the extension is
  loaded in every coordinated child. Completion can include an answer; it
  must not be forwarded.
- [ ] Obtain a documented, supported host API that maps each live Desktop
  session to the current persistent Project, including coordinated children,
  and distinguishes an unrelated session using the same repository. Establish
  whether extension connections may call it without changing host behavior.
  Verify selected Projects, a confirmed child and an unrelated session.
- [ ] Obtain a supported non-invasive subscription covering each intended
  question and withdrawal/resolution type. Verify restart and late-attach
  behavior and that subscribing does not register a responder or change prompt
  routing. Fail closed if identity, completeness or event state is unknown.

Evidence: installed `copilot-sdk/extension.d.ts` (`joinSession`),
`copilot-sdk/types.d.ts` (`SessionMetadata`), `copilot-sdk/host.d.ts`,
`copilot-sdk/generated/rpc.d.ts` (`ManagedSessionInfo`,
`SessionManagementListResult`, `HostSessionSummary`), and
`copilot-sdk/generated/session-events.d.ts` (input events).

## 2. Authenticated delivery — blocked

- [x] Inspect the AllFather Android push implementation. Its
  Android push implementation requires a Firebase-configured build and
  FCM-capable relay. `PushState.kt` checks `BuildConfig.FCM_APP_ID`, obtains
  a phone FCM token and pairs through the signed-in dashboard;
  `NotificationsPage.kt` gates enablement on that build configuration.
  `relay/src/server.mjs` requires notification-provider configuration, and
  `relay/src/fcm.mjs` uses the FCM service account for OAuth.
- [ ] Verify the installed Firebase-configured build and FCM authentication.
  Follow the fork's `README.md` and `relay/README.md`, then enable notifications
  in AllFather's Settings and verify authenticated profile pairing. Do not
  assume the existing Google Play publishing account has FCM access.
- [x] Inspect the Conduit plugin's documented CLI, notification tool,
  Pulse implementation, and relay handler.
- [x] Establish that `pulse probe` requests a dashboard delivery check rather
  than accepting arbitrary content. `conduit_notify` only stages a notification
  for its current Hermes turn. Neither provides an external Pulse-ingest API.
- [x] Identify the documented relay event endpoint as an alternative, not a
  Pulse API: `relay/src/server.mjs` authenticates a gateway bearer credential
  and deduplicates accepted events by installation, gateway and event ID.
  `client.py` applies profile redaction and encryption before sending.
  Acceptance, relay delivery and handset display are distinct outcomes.
- [x] Inspect the supported diagnostic: `hermes conduit-push test` has no
  title/body arguments; `cli.py` sends the fixed text “Push notifications are
  connected.” It does not visibly say “test”.
- [ ] Obtain a supported integration mechanism for a visibly marked, custom
  notification that retains the existing pairing's privacy and encryption
  guarantees without exporting a credential. Verify URL/deep-link behavior,
  safe content handling, delivery receipts, duplicate IDs and ambiguous
  outcome reconciliation. Do not equate relay acceptance with handset receipt.
- [ ] Evaluate a narrowly scoped SSH-invoked host adapter using the existing
  `conduit_push.events.push_event` and `client.send_now`, with no credential
  export or public listener. Those functions are installed implementation,
  not a published external interface; pin and verify their contract before
  reliance. `send_now` applies the existing redaction/sealing path and updates
  relay status. Any deployment must specify its exact owned files and removal
  procedure, avoid changing the plugin and existing server configuration,
  and preserve an unknown outcome without blind retry. Do not install an
  adapter before identity and delivery are verified.
- [ ] Send exactly one visibly marked test through that mechanism, if it
  exists. Record server acceptance separately from confirmed handset receipt.
  On an uncertain send, stop; do not blindly retry.

Evidence: Conduit `README.md` (Manage the
pairing and Relay API), `cli.py` (`register_cli`, `action == "test"`, and
`pulse` probe), `notify_tool.py`, `pulse_delivery.py`, `client.py`
(`send_now`, `build_outgoing`), and `relay/src/server.mjs` (`/v1/events`).
These are installed implementation observations, not a promise that internal
functions are stable external APIs.

## 3. Implement and verify — waiting on both gates

- [ ] Implement a non-blocking, default-deny observer and durable correlation
  only after both contracts above are verified. No answer, permission, merge,
  or prompt mutation is permitted.
- [ ] Filter secrets and unsupported content before any output; never export
  answers, prompts, source code, transcripts or hidden instructions. Handle
  explicit question content according to a verified safe disclosure policy;
  reject ambiguous or secret-bearing questions.
- [ ] Add focused tests for distinct Projects sharing a repo, confirmed and
  unconfirmed children, duplicate IDs, withdrawal, send failure, unknown
  delivery, secret redaction, and genuine app links.
- [ ] Install through the supported user-extension lifecycle only when safe;
  verify exact runtime scope, configuration changes without reinstall,
  rollback, and durable operation. No unnecessary daemon.

Until then, the current status command always reports forwarding disabled.
