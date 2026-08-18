# EL-Latif price-list MCP server

Lets Claude (Desktop or Code) take a **messy, free-form Arabic price list** and
reconcile it into the live catalog in two tool calls — **new items/routes are
created, existing prices are updated in place (never duplicated).**

Claude does the language-heavy parsing (pull out material / from→to / price,
infer the region); this server does the deterministic database work (normalize
Arabic for matching, find-or-create the material, upsert the rate with trend).

## How it works

| Tool | Purpose |
|------|---------|
| `list_catalog` | Read all existing materials + active rates so Claude can match against them first. |
| `preview_rates` | **DRY RUN** — computes exactly what `upsert_rates` would do (created / updated / unchanged / skipped, with old→new prices and trend) **without writing anything**. |
| `upsert_rates` | **WRITES to production.** Same matching/upsert logic as the preview. Refuses unless `confirm: true`, which must only be set after the user has reviewed a preview and approved. |

### Approval gate (writes are production)

This server writes to the **same MongoDB** as the live website (reuses
`src/lib/db.ts`, `src/models/*`, and `src/lib/rates.ts`), so imports appear
immediately on the live site and in `/ar/admin/rates`. There is no undo, so a
human must approve every write:

1. Claude calls `preview_rates` (no writes) and shows you the exact diff.
2. You explicitly approve.
3. Only then does Claude call `upsert_rates` with `confirm: true`.

The `/import-prices` skill (`.claude/skills/import-prices/`) drives this flow,
and `upsert_rates` itself rejects any call without `confirm: true` as a backstop.

## Prerequisites

- `Website/.env.local` must contain `MONGODB_URI` (already required by the app).
  The server resolves this file relative to itself, so it works no matter which
  directory Claude launches it from.
- Dependencies installed (`pnpm install`). `tsx` and the MCP SDK are included.

## Run it standalone (sanity check)

```bash
cd Website
npm run mcp
```

You should see on **stderr**: `[el-latif-mcp] connected to MongoDB` then
`[el-latif-mcp] ready on stdio`. It then waits for an MCP client; press Ctrl+C.

## Register with Claude (Windows)

Replace the path below with your actual absolute path to `server.ts`.

### Claude Code (CLI)

```bat
claude mcp add el-latif-prices -- cmd /c npx tsx "C:\path\to\EL-Latif\Website\mcp\server.ts"
```

(The `cmd /c` wrapper is the reliable form on Windows because `npx` is a `.cmd`
shim. On macOS/Linux you can drop it: `claude mcp add el-latif-prices -- npx tsx /abs/path/Website/mcp/server.ts`.)

### Claude Desktop

Edit `%APPDATA%\Claude\claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "el-latif-prices": {
      "command": "cmd",
      "args": ["/c", "npx", "tsx", "C:\\path\\to\\EL-Latif\\Website\\mcp\\server.ts"]
    }
  }
}
```

Restart Claude Desktop afterward.

## Usage

In a Claude session, paste your random Arabic list and ask, e.g.
*"استورد الأسعار دي"*. Claude will:

1. call `list_catalog` for context,
2. parse the text into rows (filling `region` from geography, adding an English
   `materialIcon` slug for any new material),
3. call `upsert_rates` once with all rows,
4. report a summary like *"إضافة 3، تحديث 7، بدون تغيير 2، تخطّي 1"* and list any
   skipped lines (e.g. a price with no route) for you to complete.
