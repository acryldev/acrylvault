# acrylvault

**Your passwords and keys, yours alone.** ACRYLVAULT is an all-in-one secrets server and secrets broker for agents: a Bitwarden-compatible vault, web client, local MCP server and desktop app for macOS, Windows and Linux.

Moved from `acryldev/acrylmicrovmts@1b1f6a9` (2026-12-21). See [NOTICE.md](NOTICE.md) for attributions.

## Specs

- [Spec 003: acrylvault desktop app](docs/specs/003-desktop-app.md)
- [Spec 002: broker and vault with Bitwarden](docs/specs/002-broker-vault-bitwarden.md)
- [Spec 004: agent secrets server Blend (planned, not started)](docs/specs/004-agent-secrets-server-plan.md)

## Set up with an AI agent

<!-- agent-setup-prompt:start -->
```text
Set up acrylvault for me. Read https://acryl.dev/acrylvault/install.md and follow it for this computer: download the acrylvault installer for my operating system and CPU, install and start it, and open the browser at the "Create your vault" page so I can choose my master password. After I have created the vault, ask me to turn on "Let AI agents use selected keys" in Settings (it is off by default), then connect yourself as an agent named "desktop-agent" with the scope the guide lists for a fresh vault, verify the MCP connection, and tell me the one-line MCP command. Do not ask me to run terminal commands, install Node, or paste any key; never print or store my master password.
```
<!-- agent-setup-prompt:end -->

Machine-readable guide: [docs/install.md](docs/install.md) and [docs/llms.txt](docs/llms.txt).
