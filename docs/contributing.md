# Contributing

Developer guide for the F95 Zone plugin. For using the plugin, see the [README](../README.md).

## Requirements

| Item | Version |
|---|---|
| Bun | `1.4.4` (the version CI uses) |
| Git | Any recent version |

The [SDK](https://github.com/AzPepoze/light-launcher-plugin-sdk) comes from GitHub, at the commit in `bun.lock`.

## Setup

1. In the plugin folder, install packages:
   ```sh
   bun install
   ```
2. Run the tests:
   ```sh
   bun test
   ```

To move to the newest SDK commit:

```sh
bun update @light-launcher/plugin-sdk
```

To try a local SDK checkout beside this repo:

```sh
(cd ../light-launcher-plugin-sdk && bun install && bun link)
bun link @light-launcher/plugin-sdk
```

## Commands

| Command | What it does |
|---|---|
| `bun install` | Installs packages |
| `bun test` | Runs the tests |
| `bun run typecheck` | Checks types with `tsc`, without writing files |
| `bun run validate` | Checks `plugin.json` and the settings form with `llp` |
| `bun run build:linux` | Builds `bin/linux-x64/f95` |
| `bun run build:windows` | Builds `bin/windows-x64/f95.exe` |

Each build uses `bun build --compile`. The result is one program. Users do not need Bun to run it. The `bin/` folder is not committed.

## Run with Light Launcher dev mode

Dev mode runs the plugin from its source folder. You do not pack or install it after each change.

1. Link this folder with the launcher:
   ```sh
   light-launcher plugin dev /path/to/light-launcher-plugin-f95
   ```
   Or run `bun run dev` in the launcher repo. That script links every sibling `light-launcher-plugin-*` folder.
2. Check the plugin list. A linked plugin shows a **Dev** badge.
3. To remove the link:
   ```sh
   light-launcher plugin unlink f95
   ```

The folder needs a `plugin.json`. A linked plugin does not need a version bump.

## Layout

| Path | Contents |
|---|---|
| `src/main.ts` | Entry point. Starts the stdio server |
| `src/plugin.ts` | Method handlers and run state, passed to `servePlugin` |
| `src/host.ts` | `HostServices`: SDK services plus the browser, cookie and index |
| `src/settings.ts` | Reads, defaults and clamps the host settings |
| `src/transport.ts` | Adds the per-request debug line. The logger comes from the SDK |
| `src/credential.ts` | The cookie in the host secret store, cached in memory |
| `src/cache.ts` | The thread index, stored as `sitemap.json` in the data folder |
| `src/browser-assist.ts` | Opens the launcher's browser for download links |
| `src/providers/xenforo/` | Forum engine: parses threads, listings and accounts |
| `src/providers/f95/` | F95 Zone, built on the forum engine |
| `src/downloads/` | Host preferences, resolvers and MEGA link handling |
| `src/library/f95-index.ts` | Builds the thread index from the sitemap |
| `profiles/f95zone.json` | Selectors and host rules for F95 Zone |
| `settings.schema.json` | The settings form. Defaults must match `src/settings.ts` |
| `plugin.json` | The manifest: capabilities, settings, permissions and the account guide |
| `tests/` | Unit tests with fakes and HTML fixtures, plus a stdio test |

Protocol types, the stdio server and the helpers come from `@light-launcher/plugin-sdk`. For the full message list, see the SDK's [protocol.md](https://github.com/AzPepoze/light-launcher-plugin-sdk/blob/main/docs/protocol.md) and [manifest.md](https://github.com/AzPepoze/light-launcher-plugin-sdk/blob/main/docs/manifest.md).

## Protocol notes

- The plugin talks JSON-RPC 2.0 over stdio, one JSON object per line.
- Stdout carries only protocol messages. Write logs to stderr.
- Every HTTP request goes through the launcher's `http.request`, so the launcher's allow-list, rate limit and retries apply.
- The launcher never sends the cookie in `initialize`. The plugin reads it from the secret store.

## Tests

Tests use in-memory fakes from `tests/fakes.ts`. They do not contact F95 Zone or start a browser.

| Test file | Checks |
|---|---|
| `manifest.test.ts` | `plugin.json` against the SDK schema. Skipped when `ajv` is missing |
| `stdio.test.ts` | Runs the plugin over stdio: initialize, parseRef, authStatus, shutdown |
| `profile.test.ts` | The profile overlay in the data folder |
| `browser-assist.test.ts` | The launcher's browser route and its setting |
| `browse.test.ts` | Browse, index search, filters and cursors |
| `credential.test.ts` | The cookie read and write cache |
| `download-assist.test.ts` | Resolver selection, success and browser-assist fallback |
| `download-hosts.test.ts` | Header scoping and look-alike host rejection |
| `file-preferences.test.ts` | Preferred host order and platform filtering |
| `http-routing.test.ts` | Requests go through the host, never `fetch` |
| `mega.test.ts` | MEGA link parsing, key derivation and decrypt fields |
| `resolvers.test.ts` | The file-host resolver table |
| `settings.test.ts` | Schema defaults and settings parsing |
| `transport.test.ts` | Request logging and spacing |
| `update-interval.test.ts` | The minimum time between update checks |
| `xenforo.test.ts` | Thread, listing and account parsing, plus provider wiring |

To run the stdio test against a built binary:

```sh
F95_PLUGIN_BIN=$PWD/bin/linux-x64/f95 bun test tests/stdio.test.ts
```

## Built-in profile

The forum selectors live in `profiles/f95zone.json`. The compiled binary embeds this file, so rebuild after you edit it.

To fix a selector without a new build, add an overlay file in the plugin's data folder:

```text
<dataDir>/profiles/f95zone.local.json
```

| Rule | Effect |
|---|---|
| Objects merge | Only the keys you write are replaced |
| Arrays replace | `selectors.postBody: [".new"]` replaces the whole list |
| Missing file | The built-in profile is used |

The plugin reads the overlay at start. A change applies after a restart.

## New version

There are no release files. Light Launcher builds the plugin from the default branch.

1. Set the same new version in `plugin.json` and `package.json`. Light Launcher updates only when the version changes.
2. Run the checks:
   ```sh
   bun run validate
   bun test
   ```
3. Commit the bump:
   ```sh
   git commit -m "chore(release): <version>"
   ```

Use [semantic versioning](https://semver.org/). A new setting or capability is a minor bump. A fix is a patch bump.

## CI

CI (`.github/workflows/ci.yml`) installs from the lockfile, then runs the type check, the tests, both builds, the manifest check and a pack test.

## Fix a selector or add a feature

1. Change the code in `src/`, and add or update a test in `tests/`.
2. Run `bun test`, `bun run typecheck` and `bun run validate`.
3. Build the target you changed with `bun run build:linux` or `bun run build:windows`.
4. If you changed a setting, update `settings.schema.json` and `src/settings.ts` together, then update the [README](../README.md) settings table.
