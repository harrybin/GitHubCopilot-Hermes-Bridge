# GitHub Copilot–Hermes Bridge

An early research prototype exploring a possible bridge between GitHub Copilot and Hermes.

> **Status: not operational.** Notification observation, identity, event handling, and delivery are not implemented or verified. This repository does not send notifications or connect to either service.

## Scope

The project is a starting point for investigating the contracts needed for a future bridge. Those contracts and any security and privacy implications must be established before implementation. This repository currently provides only an offline status command and contributor infrastructure.

## Development

Install Node.js 22 or 24, clone this repository, and run from its root:

```shell
npm test
npm run check
npm start
```

No credentials, configuration, installation as a service, or third-party packages are required. The status command is informational only.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [SECURITY.md](SECURITY.md). Please do not include private logs, credentials, or personal data in public contributions.

## License

[MIT](LICENSE).
