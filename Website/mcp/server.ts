/**
 * EL-Latif price-list MCP server (stdio).
 *
 * Lets Claude (Desktop / Code) reconcile a messy, free-form Arabic price list
 * into the live catalog: it parses the text into rows, then calls two tools —
 *   • list_catalog  → read existing materials + rates for context
 *   • upsert_rates  → add new items / routes and UPDATE existing prices in place
 *
 * Runs as a plain `tsx` process (see `npm run mcp`), reusing the same MongoDB
 * connection and Mongoose models as the Next.js app, exactly like scripts/seed.ts.
 *
 * NOTE: stdout is reserved for the MCP protocol. All logging goes to stderr.
 */
import { fileURLToPath } from "node:url";
import path from "node:path";
import dotenv from "dotenv";

// Resolve .env.local relative to THIS file, never the cwd — Claude launches the
// server with an unpredictable working directory (especially on Windows).
const here = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(here, "..", ".env.local") });

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  type Tool,
} from "@modelcontextprotocol/sdk/types.js";

import { connectDB } from "../src/lib/db";
import Material from "../src/models/Material";
import TransportRate from "../src/models/TransportRate";
import { bulkUpsertRates, type RateRow } from "../src/lib/rates";

// Shared shape for the parsed price-list rows — used identically by the
// no-write `preview_rates` tool and the writing `upsert_rates` tool.
const ROWS_PROPERTY = {
  type: "array" as const,
  description: "All parsed price-list entries.",
  items: {
    type: "object" as const,
    additionalProperties: false,
    required: ["material"],
    properties: {
      material: {
        type: "string",
        description: "Material / item name in Arabic (required).",
      },
      from: {
        type: "string",
        description: "Route origin in Arabic (e.g. سفاجا).",
      },
      to: {
        type: "string",
        description: "Route destination in Arabic (e.g. أسوان).",
      },
      pricePerTon: {
        type: "number",
        description: "Price per ton in EGP (positive number).",
      },
      region: {
        type: "string",
        description:
          "Region in Arabic — required only when creating a brand-new route (e.g. صعيد مصر، الوجه البحري، القاهرة الكبرى). Infer it from the destination governorate when not stated.",
      },
      materialIcon: {
        type: "string",
        description:
          "English slug for a NEW material's icon (e.g. 'phosphate', 'cement'). Optional; only used when the material does not exist yet.",
      },
      whatsappMessage: {
        type: "string",
        description:
          "Optional custom WhatsApp booking message; auto-generated in Arabic when omitted.",
      },
    },
  },
};

const TOOLS: Tool[] = [
  {
    name: "list_catalog",
    description:
      "List every existing material (item) and active transport rate. Call this FIRST so you can match a pasted price list against what already exists — same material + same from→to route means UPDATE the price, do not add a duplicate.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "preview_rates",
    description:
      "DRY RUN — computes EXACTLY what upsert_rates would do (per row: created / updated / unchanged / skipped, with old→new price and trend, plus any new materials) WITHOUT writing anything to the database. ALWAYS call this first, then show the result to the user and get their explicit approval before calling upsert_rates. Send the whole parsed list at once.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["rows"],
      properties: { rows: ROWS_PROPERTY },
    },
  },
  {
    name: "upsert_rates",
    description:
      "WRITES to the PRODUCTION catalog (changes appear on the live site immediately). Only call AFTER preview_rates AND after the user has explicitly approved the exact changes shown. Requires `confirm: true` — it refuses otherwise. For each row: material matched by normalized Arabic name (created if missing); rate matched by material + from→to route, price UPDATED in place (with trend) if the route exists or CREATED if new; rows missing price/route, or a new route with no region, are skipped and reported. Pass the same rows that were previewed.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["rows", "confirm"],
      properties: {
        rows: ROWS_PROPERTY,
        confirm: {
          type: "boolean",
          description:
            "Must be true. Set ONLY after the user has reviewed a preview and explicitly approved the production write.",
        },
      },
    },
  },
];

function text(payload: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text:
          typeof payload === "string"
            ? payload
            : JSON.stringify(payload, null, 2),
      },
    ],
  };
}

async function listCatalog() {
  const [materials, rates] = await Promise.all([
    Material.find({}).sort({ name: 1 }),
    TransportRate.find({ isActive: true }).sort({ updatedAt: -1 }),
  ]);

  const nameById = new Map(
    materials.map((m) => [m._id.toString(), m.name as string])
  );

  return text({
    materials: materials.map((m) => ({
      id: m._id.toString(),
      name: m.name,
      icon: m.icon,
    })),
    rates: rates.map((r) => ({
      material: nameById.get(r.materialId.toString()) ?? null,
      from: r.route.from,
      to: r.route.to,
      pricePerTon: r.pricePerTon,
      region: r.region,
    })),
  });
}

function rowsOrThrow(args: { rows?: unknown }): RateRow[] {
  if (!Array.isArray(args?.rows)) {
    throw new Error("`rows` must be an array of price-list entries.");
  }
  return args.rows as RateRow[];
}

/** DRY RUN — no database writes. Shows the user what upsert_rates would do. */
async function previewRates(args: { rows?: unknown }) {
  const summary = await bulkUpsertRates(rowsOrThrow(args), { dryRun: true });

  const headline =
    `معاينة (لن يتم الحفظ): سيتم إضافة ${summary.created}، تحديث ${summary.updated}، ` +
    `بدون تغيير ${summary.unchanged}، تخطّي ${summary.skipped}.` +
    (summary.newMaterials.length
      ? ` مواد جديدة: ${summary.newMaterials.join("، ")}.`
      : "") +
    " اعرض التفاصيل على المستخدم واطلب الموافقة قبل استدعاء upsert_rates.";

  return text({ headline, ...summary });
}

async function upsertRates(args: { rows?: unknown; confirm?: unknown }) {
  // Hard gate: never write to production without an explicit confirmation that
  // the user approved the previewed changes.
  if (args?.confirm !== true) {
    throw new Error(
      "لم تتم الموافقة على الكتابة. اعرض المعاينة عبر preview_rates واحصل على موافقة المستخدم الصريحة، ثم استدعِ upsert_rates مع confirm: true."
    );
  }

  const summary = await bulkUpsertRates(rowsOrThrow(args));

  // Readable Arabic headline + the full structured details for Claude to relay.
  const headline =
    `تمّت المعالجة: إضافة ${summary.created}، تحديث ${summary.updated}، ` +
    `بدون تغيير ${summary.unchanged}، تخطّي ${summary.skipped}.` +
    (summary.newMaterials.length
      ? ` مواد جديدة: ${summary.newMaterials.join("، ")}.`
      : "");

  return text({ headline, ...summary });
}

async function main() {
  await connectDB();
  console.error("[el-latif-mcp] connected to MongoDB");

  const server = new Server(
    { name: "el-latif-prices", version: "1.0.0" },
    { capabilities: { tools: {} } }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: TOOLS,
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
      switch (name) {
        case "list_catalog":
          return await listCatalog();
        case "preview_rates":
          return await previewRates((args ?? {}) as { rows?: unknown });
        case "upsert_rates":
          return await upsertRates(
            (args ?? {}) as { rows?: unknown; confirm?: unknown }
          );
        default:
          throw new Error(`Unknown tool: ${name}`);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`[el-latif-mcp] tool "${name}" failed:`, message);
      return {
        isError: true,
        content: [{ type: "text" as const, text: `خطأ: ${message}` }],
      };
    }
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("[el-latif-mcp] ready on stdio");
}

main().catch((err) => {
  console.error("[el-latif-mcp] fatal:", err);
  process.exit(1);
});
