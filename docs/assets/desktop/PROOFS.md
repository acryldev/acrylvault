# acrylvault v0.1.10 desktop proof record

Date: 2026-12-21. Test hosts: AION (macOS 26.5, Apple Silicon), mbpi9win (Windows 10), z370n (Ubuntu Linux desktop session). All proofs were run from the downloaded GitHub release assets, not local builds. Live z370n vault services on ports 18443/14322 were left active and untouched during the Linux proof (fresh ports and app data were used).

## Release assets (v0.1.10)

| Asset | Size | SHA-256 |
| --- | --- | --- |
| acrylvault-mac-arm64.dmg | 324013556 | 374ddb5f9c5cf27485ef778814bf0d7f12f43877676fbb2922b2ae740d0ca25c |
| acrylvault-mac-x64.dmg | 166019587 | 2d524d4c96757928dda8e7e880ab5674973c1b091ac2dec701eeec3fbfae6449 |
| acrylvault-win-x64.exe | 132614007 | 077a256b711719f15da1d499dd0017e650891512115204b9bb17eaa18b1bfef1 |
| acrylvault-linux-x64.deb | 255376504 | 430c5b07762e8b892a94d1edf3744464be2c8113d47af78f1621f13d8ed988e3 |
| acrylvault-linux-x64.tar.gz | 302468107 | fe56d4f5e483d92397d78e7129071aa467c6e22bb3b793de6a0b92459a0b779f |

The release workflow ran `npm ci && npm run check` (89 tests) and a packed-app `--smoke` gate on every platform before uploading. npm `acrylvault@0.1.10` was published from the same commit with trusted publishing (provenance) and has bin `acrylvault` -> `bin/acrylvault.js`.

## macOS (AION, Apple Silicon)

- Installed `acrylvault.app` from the downloaded DMG (`codesign --verify --deep --strict` OK).
- Launch went to **Create your vault** with **no setup code field** (0 inputs).
- Created `owner@example.com`; added item **GitHub demo**; item row and copy buttons present.
- Isolation: **microVM on** (desktop log + `/local/status` `{"mode":"microvm"}`).
- AI agent access off by default: `/local/status` reported `agentAccess:false`, connection file `agentAccess:false`, broker port not listening.
- Settings switch **Let AI agents use selected keys**: turning it on restarted the microVM with vault + broker ports; `/local/status` reported `agentAccess:true`.
- Pairing `POST /local/agent` returned `desktop-agent` with `["vault-status"]`; the one-line MCP command (`ELECTRON_RUN_AS_NODE=1 "<app>" "<app>/mcp.mjs" ...`) verified `initialize`, `tools/list`, `list_services` (ok) and `call_service` `vault-status` `/api/alive` (HTTP 200, ok).
- Bitwarden CLI 2026.6: `bw config server`, `bw login`, `bw sync`, `bw list items` returned 1 item `GitHub demo` with decrypted password matching (used `NODE_EXTRA_CA_CERTS` because the headless test host cannot answer the keychain trust prompt).
- Quit via AppleScript closed vault, broker and microVM shim, removed `connection.json` and freed ports; relaunch restarted the microVM, showed **Welcome back**, login worked, `agentAccess:true` persisted and the item was present. Uninstall removed the app bundle and app-data folder; ports closed, no shim left.

## Windows (mbpi9win, Windows 10 x64)

- Installed silently from the downloaded NSIS exe; app launched as `acrylvault 0.1.10 (win32 x64)`.
- **Create your vault** with no setup code field; created account; added **GitHub demo**.
- Isolation: **microVM off** with the exact plain reason (ACRYL microVMs need Linux KVM or macOS Hypervisor.framework); vault + broker ran as loopback child processes.
- AI off by default (broker port closed); Settings switch on restarted services with broker open; `/local/status` `agentAccess:true`.
- Pairing `POST /local/agent` and one-line MCP command (`...\resources\app\mcp.cmd ...`) verified `list_services` (ok) and `call_service` `vault-status` (HTTP 200, ok).
- Bitwarden CLI via npm `@bitwarden/cli`: config server, login, sync, list returned 1 item `GitHub demo` with matching password (used `NODE_EXTRA_CA_CERTS`; see gaps).
- Quit/reopen: services and ports closed; relaunch restarted services, **Welcome back** login worked, `agentAccess:true` persisted, item present. Silent uninstall + app-data removal left no app, data or open ports.

## Linux (z370n, Ubuntu desktop session x64)

- Used the downloaded portable `acrylvault-linux-x64.tar.gz` (extracted and launched with the desktop session environment; `sudo` was not available for `dpkg -i`, and live services were untouched).
- **Create your vault** with no setup code field; created account; added **GitHub demo**. (The first automated create attempt returned a transient `Failed to fetch`; retry succeeded.)
- Isolation: **microVM on** (KVM accessible through `/dev/kvm` ACL); vault + broker ran inside the microVM on loopback ports chosen by the app.
- AI off by default; Settings switch on restarted the microVM with broker port open; `/local/status` `agentAccess:true`.
- Pairing `POST /local/agent`; one-line MCP command (`ELECTRON_RUN_AS_NODE=1 "<app>" "<app>/mcp.mjs" ...`) verified `list_services` and `call_service` (HTTP 200, ok).
- Bitwarden CLI (`/snap/bin/bw`) config server, login, sync, list returned 1 item `GitHub demo` with matching password (used `NODE_EXTRA_CA_CERTS`; see gaps).
- Quit (SIGTERM) closed vault, broker and microVM shim; relaunch restarted the microVM, **Welcome back** login worked, `agentAccess:true` persisted, item present. Removed app folder and `~/.config/acrylvault`; ports closed; live z370n services still active and answering.

## npm registry proof (AION)

`npx --yes acrylvault@0.1.10 --version` printed `0.1.10`; `--help` printed usage; `npx acrylvault@0.1.10 up --home /tmp/... --no-tailscale` exited 0, printed `acrylvault is ready.` and the URL, `/api/alive` answered; `npx acrylvault@0.1.10 uninstall ...` removed it and the port closed.

## Screenshots

- Desktop window captures (1200x840): `docs/assets/desktop/desktop-*.png` (macOS), `docs/assets/desktop/windows/` and `docs/assets/desktop/linux/`.
- Responsive web-client captures (1440 and 390, light and dark): `web-{create,items,agents,activity,settings}-{light,dark}-{1440,390}.png`.
- No live data was used; demo account is `owner@example.com` with test-only credentials.

## Known gaps / notes

- **Windows local CA trust:** `certutil -user -addstore Root` returned `ERROR_NOT_SUPPORTED (0x80070032)` on mbpi9win; the app logged `local CA trust: not trusted` but Settings does not yet show that trust failure/Retry in the UI. Bitwarden CLI proof used `NODE_EXTRA_CA_CERTS`; the copied server URL works for apps that trust the CA.
- **Linux local CA trust:** z370n has no `certutil`/libnss3-tools, so the app logged the plain next-step message and Bitwarden CLI used `NODE_EXTRA_CA_CERTS`.
- **macOS trust prompt** was not answerable on the headless AION session; Bitwarden CLI proof used `NODE_EXTRA_CA_CERTS` (the app window itself trusts its local origin via `certificate-error`).
- **Windows quit/reopen** was exercised by stopping the app and its child services (tray-menu Quit click is not automated on Windows).
- **Linux `.deb`** install was not exercised on z370n (no sudo); the portable tar.gz asset was used. The release workflow built the `.deb`.
- Earlier releases: v0.1.0-v0.1.5 installer notes are marked broken (missing `@acryldev/instance` module); v0.1.6 note lists create-screen/MCP/Bitwarden prelogin fixes; v0.1.8 fixed those; v0.1.9 fixed Windows MCP; v0.1.10 fixed POSIX MCP sandbox/stdio. Use v0.1.10 or later.
