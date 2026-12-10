# creelbox-mcp

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Lets local AI agents and scripts drive the [Creelbox](https://github.com/MFayizE/Creelbox) desktop app: add links, read the queue, wait for downloads, pause and resume. It is an [MCP](https://modelcontextprotocol.io) server on stdio and a command line in one binary, and it speaks the Creelbox **Control API** ([`creelbox-control`](../creelbox-control)) to the running app over a local socket (a named pipe on Windows).

Creelbox has to be running on the same machine, as the same user. The server starts and lists its tools while Creelbox is closed; a tool call then answers "Creelbox is not running. Open Creelbox and try again."

Node ≥ 20.

It is a private workspace package in the Creelbox repo, not published to npm; it will ship inside Creelbox. Until then, build it and `creelbox-control` from a checkout (`bun run --filter creelbox-control build && bun run --filter creelbox-mcp build`) and run `node <checkout>/packages/creelbox-mcp/dist/cli.js`, written `creelbox-mcp` below.

## Add it to an agent

Claude Code:

```bash
claude mcp add creelbox -- node <checkout>/packages/creelbox-mcp/dist/cli.js
```

Codex:

```bash
codex mcp add creelbox -- node <checkout>/packages/creelbox-mcp/dist/cli.js
```

VS Code:

```bash
code --add-mcp '{"name":"creelbox","command":"node","args":["<checkout>/packages/creelbox-mcp/dist/cli.js"]}'
```

Any other client: run `creelbox-mcp` (or `creelbox-mcp serve`) as a stdio server.

## Allow it in Creelbox

The first call asks Creelbox to allow `creelbox-mcp`, and the call answers:

```text
Creelbox is asking you to allow creelbox-mcp. Choose Allow in Creelbox, then try again.
```

Choose **Allow** in Creelbox and repeat the call. Creelbox then issues a client secret, which the bridge keeps and uses from then on. If you remove the client in Creelbox, the next call says so and forgets the secret; the call after that asks again.

## Tools

The names are permanent.

| Tool | Does | Input |
| --- | --- | --- |
| `creelbox_status` | Readiness, queue state, site cooldowns, and the download profiles | none |
| `creelbox_add_link` | Adds a link; returns an intake handle at once | `url`, optional `profile` (`{kind: "builtin" \| "custom", id}`), `playlistMode` (`video` \| `playlist`), `requestId` |
| `creelbox_get` | Reads one queue item or one intake | `itemId` or `intakeId` |
| `creelbox_list_queue` | Lists the queue a page at a time | optional `cursor`, `limit` |
| `creelbox_wait` | Waits until an item or intake settles or is done | `itemId` or `intakeId`, optional `until` (`settled` \| `done`, default `settled`), `timeoutMs` (default 50000, at most 240000) |
| `creelbox_item_action` | Pauses, resumes, cancels, retries or removes one item | `action`, `itemId` |
| `creelbox_queue_action` | Pauses or resumes the whole queue | `action` (`pauseAll` \| `resumeAll`) |
| `creelbox_answer_intake` | Chooses entries for an intake that needs a choice, retries a failed probe, or cancels it | `action` (`choose` \| `retry` \| `cancel`), `intakeId`, for choose `take` (`all` \| `first`) and `count` |

Results come back as JSON text and as `structuredContent`. Errors come back with `isError` and the Control API's message plus its next step. `creelbox_add_link` makes a fresh `requestId` for each call unless you pass one; resending the same one never queues twice.

## Command line

```bash
creelbox-mcp status
creelbox-mcp profiles
creelbox-mcp queue [--cursor <c>] [--limit <n>]
creelbox-mcp add <url> [--profile builtin:<id>|custom:<id>] [--playlist|--video] [--request-id <id>]
creelbox-mcp get <itemId>
creelbox-mcp get --intake <intakeId>
creelbox-mcp wait <itemId> [--until settled|done] [--timeout <ms>]
creelbox-mcp wait --intake <intakeId>
creelbox-mcp pause|resume|cancel|retry|remove <itemId>
creelbox-mcp pause-all
creelbox-mcp resume-all
creelbox-mcp serve
```

Results print as JSON on stdout. An error prints its message and next step on stderr and exits 1; "Creelbox is not running" exits 2. That is reserved for no `control.json` at all, or one whose socket is gone: when Creelbox's socket exists but cannot be used (permissions, an unsafe folder, no answer), the error says why and exits 1. With no command, `creelbox-mcp` serves MCP.

## Where it looks

Creelbox writes `control.json` (the socket path and a per-launch token) into its user data folder. The bridge reads it again on every call, so restarting Creelbox needs no restart here.

| OS | Creelbox user data |
| --- | --- |
| macOS | `~/Library/Application Support/creelbox` |
| Windows | `%APPDATA%\creelbox` |
| Linux | `${XDG_CONFIG_HOME:-~/.config}/creelbox`, then the Flatpak's `~/.var/app/io.github.MFayizE.Creelbox/config/creelbox`; in each place `Creelbox` is tried after `creelbox`, and the one whose socket answers wins |

The bridge refuses a Unix socket whose folder is not owned by you or is open to other users, and it checks that the app proves it holds the token before it sends any credential.

The client secrets live in `clients.json` (owner-only), one entry per Creelbox user data folder. Every change to it is made under a short-lived `clients.json.lock`, so the command line and an MCP server running at once never lose each other's entries:

| OS | Bridge config |
| --- | --- |
| macOS | `~/Library/Application Support/creelbox-mcp` |
| Windows | `%APPDATA%\creelbox-mcp` |
| Linux | `${XDG_CONFIG_HOME:-~/.config}/creelbox-mcp` |

## Environment

| Variable | Effect |
| --- | --- |
| `CREELBOX_USER_DATA` | Look for `control.json` only in this folder (a dev or test profile of Creelbox) |
| `CREELBOX_MCP_CONFIG_DIR` | Keep `clients.json` in this folder instead |

## License

MIT
