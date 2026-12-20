# NOTICE and attributions

acrylvault is an all-in-one secrets server and secrets broker for agents: vault server, broker, web client, MCP server and desktop app. It is MIT licensed. See [LICENSE](LICENSE).

## Built on

- **acrylmicrovmts** (MIT, https://github.com/acryldev/acrylmicrovmts): its TypeScript microVM layer (`acrylmicrovmts/microvms`) and shared crypto, OPAQUE, audit and keyring primitives, used as a normal npm dependency (`acrylmicrovmts@0.3.0`).
- **acrylmicrovm** (Apache-2.0, https://github.com/acryldev/acrylmicrovm): the local microVM runtime that **acrylmicrovmts** depends on and uses for the desktop app's local microVM isolation; it ships transitively (acrylvault has no direct acrylmicrovm dependency). Its NOTICE and Apache-2.0 licence apply to the bundled runtime and guest components.
- **ACRYL Blends desktop shell** (MIT, copied as the supported desktop-shell copy inside `apps/desktop/plugins/desktop-shell`): window security options, startup log, shutdown and GitHub release updater.

## OPAQUE (RFC 9807)

The zero-knowledge password login implements the OPAQUE asymmetric PAKE protocol from RFC 9807 using the **@serenity-kit/opaque** JavaScript/WASM library, version 1.1.0, MIT licence (https://github.com/serenity-kit/opaque). The server never sees the master password or the OPAQUE export key.

## Cryptographic and runtime libraries shipped in the desktop binary

| Component | Version | Licence |
| --- | --- | --- |
| acrylvault | 0.1.1 | MIT |
| acrylmicrovmts | 0.3.0 | MIT |
| acrylmicrovm (runtime under acrylmicrovmts, transitive) | 0.13.4 | Apache-2.0 |
| @serenity-kit/opaque (OPAQUE, RFC 9807) | 1.1.0 | MIT |
| @noble/hashes (Argon2id, HKDF, SHA-256) | 1.8.0 | MIT |
| libsodium-wrappers-sumo and libsodium-sumo | 0.8.4 | ISC |
| canonicalize | 2.1.0 | Apache-2.0 |
| ws | 8.23.1 | MIT |
| zod | 4.6.7 | MIT |
| node-forge (local TLS CA and leaf certificate) | 1.4.5 | BSD-3-Clause (used under BSD-3-Clause; GPL-2.0 alternative not taken) |
| Electron (Chromium and Node runtime) | 44.9.3 | MIT; Electron bundles its own Chromium, Node and third-party notices in the installed app bundle |
| ACRYL Blends desktop shell copy | 0.2.1 | MIT |

The Electron distribution in the installer carries Electron's own `LICENSE` and `LICENSES.chromium.html` third-party notices. The bundled acrylmicrovm runtime carries its own NOTICE from the acryldev/acrylmicrovm repository.

## Bitwarden compatibility and trademarks

acrylvault speaks a compatible subset of the Bitwarden client API so standard Bitwarden apps and the Bitwarden CLI can use it as a self-hosted server. **Bitwarden is a trademark of Bitwarden, Inc. acrylvault is not affiliated with, endorsed by or sponsored by Bitwarden, Inc.**

## Prior art

**Vaultwarden** (https://github.com/dani-garcia/vaultwarden) is prior art for a lightweight, Bitwarden-compatible self-hosted server and served as inspiration for the problem. No Vaultwarden code is included in acrylvault; acrylvault's server and client are an independent implementation. If that ever changes, Vaultwarden's licence terms will be applied and recorded here.

## Protocol references

- OPAQUE: RFC 9807.
- Bitwarden client API formats are used for interoperability; all trademarks remain with their owners.
