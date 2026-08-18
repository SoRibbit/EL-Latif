---
name: import-prices
description: Import or reconcile an Arabic transport price list into the EL-Latif catalog through the el-latif-prices MCP server, with a MANDATORY preview-and-approve gate before any production write. Use whenever the user pastes a price list or asks to import / update / reconcile prices (e.g. "استورد الأسعار دي", "حدّث الأسعار").
---

# Import prices (preview → approve → write)

The `el-latif-prices` MCP server writes to the **production** catalog — changes
go live on the site immediately and there is no undo. Therefore a human MUST
review and approve the exact changes before anything is written. Follow this
flow exactly; never skip the preview or the approval.

## Tools (from the `el-latif-prices` MCP server)

- `list_catalog` — read existing materials + active rates (no inputs).
- `preview_rates` — DRY RUN: returns exactly what would change, **writes nothing**.
- `upsert_rates` — WRITES to production. Refuses unless `confirm: true`.

## Required flow

1. **Read context.** Call `list_catalog` so you match against what already
   exists (same material + same from→to route = update, not a duplicate).

2. **Parse** the user's text into rows: `material`, `from`, `to`, `pricePerTon`,
   and `region` (infer from the destination governorate when unstated). Add a
   `materialIcon` English slug for any material that doesn't exist yet. Do not
   guess missing prices or routes — leave them out so they surface as skipped.

3. **Preview.** Call `preview_rates` with all rows. This does NOT write.

4. **Show the user and ask for approval.** Present the preview as a clear table,
   grouped by action, e.g.:

   - 🆕 **created**: material · from → to · price (+ region; note new materials)
   - 🔁 **updated**: material · from → to · old → new price (with ↑/↓ % trend)
   - ⏸️ **unchanged**: count (list only if asked)
   - ⏭️ **skipped**: material · the reason (missing price / missing route /
     missing region for a new route) — these need the user to complete them.

   Then ask explicitly, in Arabic, whether to apply these changes to production
   — e.g. *"تمام أطبّق التغييرات دي على الموقع؟"* — and **STOP**. Wait for a
   clear yes.

5. **Write only on explicit approval.** When (and only when) the user clearly
   approves, call `upsert_rates` with the **same rows** plus `confirm: true`.
   If the user did not clearly approve, or changed something, do NOT write —
   re-preview instead.

6. **Report** the result headline and list anything skipped so the user can fix
   those lines and re-run.

## Rules

- Never call `upsert_rates` before a `preview_rates` the user has approved.
- Never set `confirm: true` on the user's behalf without their explicit yes.
- If the user edits the list after a preview, run `preview_rates` again — the
  approval is only valid for the exact rows that were shown.
- Surface skipped rows every time; they are intentional, not errors to hide.
