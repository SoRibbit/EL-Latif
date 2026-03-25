<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## RTL Convention
- JSX order = Arabic visual order (first child = rightmost in RTL flex)
- CSS logical properties: `text-start` = RIGHT in RTL, `text-end` = LEFT in RTL
- `items-start` on flex-col = RIGHT-aligned in RTL
- Use `start-*`/`end-*` for positioning, `ps-*`/`pe-*` for padding, `ms-*`/`me-*` for margin
- `dir` is dynamic via `getDirection(locale)` in `src/i18n/config.ts`
