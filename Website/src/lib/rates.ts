/**
 * Shared rate service — single source of truth for price/trend logic.
 *
 * Used by both the Next.js API routes and the standalone MCP server
 * (Website/mcp/server.ts). Imports are RELATIVE (not the `@/*` alias) on
 * purpose: the MCP server runs under `tsx` as a plain process, and relative
 * paths resolve identically there and inside Next.js without depending on
 * tsconfig `paths` resolution (which is unreliable under tsx on Windows).
 */
import type { HydratedDocument } from "mongoose";
import Material, { type IMaterial } from "../models/Material";
import TransportRate, { type ITransportRate } from "../models/TransportRate";
import { normalizeArabic, routeKey } from "./arabic";

export type TrendType = "up" | "down" | "stable";

export interface TrendResult {
  previousPrice?: number;
  trend: { type: TrendType; percentage?: string };
}

/**
 * Compute the price trend when a rate changes. Extracted verbatim from the
 * original inline logic in src/app/api/rates/[id]/route.ts so the API and the
 * MCP importer behave identically.
 */
export function computeTrend(oldPrice: number, newPrice: number): TrendResult {
  if (newPrice === oldPrice) {
    return { trend: { type: "stable" } };
  }
  const pct =
    Math.abs(((newPrice - oldPrice) / oldPrice) * 100).toFixed(0) + "%";
  return {
    previousPrice: oldPrice,
    trend: { type: newPrice > oldPrice ? "up" : "down", percentage: pct },
  };
}

/** One entry from a parsed price list. Optional fields drive skip decisions. */
export interface RateRow {
  material: string;
  from?: string;
  to?: string;
  pricePerTon?: number;
  region?: string;
  /** English slug for a NEW material's icon (e.g. "phosphate"). */
  materialIcon?: string;
  whatsappMessage?: string;
}

export type RowAction = "created" | "updated" | "unchanged" | "skipped";

export interface RowResult {
  action: RowAction;
  /** Present when action === "skipped". */
  reason?: string;
  material: string;
  from?: string;
  to?: string;
  pricePerTon?: number;
  previousPrice?: number;
  trend?: TrendType;
  /** True when this row caused a brand-new material to be created. */
  materialCreated?: boolean;
}

export interface BulkSummary {
  created: number;
  updated: number;
  unchanged: number;
  skipped: number;
  /** Names of materials that did not exist before and were created. */
  newMaterials: string[];
  results: RowResult[];
  /** True when this was a preview — the database was NOT touched. */
  dryRun: boolean;
}

type MaterialDoc = HydratedDocument<IMaterial>;
type RateDoc = HydratedDocument<ITransportRate>;

function rateCacheKey(materialId: string, from: string, to: string): string {
  return `${materialId}|${routeKey(from, to)}`;
}

/**
 * In-memory stand-ins used ONLY during a dry-run so that later rows in the same
 * batch resolve against an earlier row's "would-be-created" material/rate
 * without ever touching the database. They expose just the fields the matching
 * code reads (`_id.toString()`, `pricePerTon`, `route`).
 */
function syntheticMaterial(name: string, key: string): MaterialDoc {
  const id = `new:${key}`;
  return { _id: { toString: () => id }, name } as unknown as MaterialDoc;
}
function syntheticRate(
  from: string,
  to: string,
  pricePerTon: number
): RateDoc {
  return { route: { from, to }, pricePerTon } as unknown as RateDoc;
}

/**
 * Add-or-update a whole list of rates in one pass.
 *
 * Matching is done in memory on NORMALIZED Arabic keys (see ./arabic) so that
 * spelling variants resolve to the existing record instead of creating a
 * duplicate. The stored values always keep the caller's original Arabic text.
 *
 * Rows that can't be persisted (no material, no/invalid price, no route, or a
 * brand-new route with no region) are reported under `skipped` and written to
 * nothing — never guessed.
 *
 * Pass `{ dryRun: true }` to compute the exact same summary WITHOUT any write
 * (no `.save()`, no `Material.create`, no `TransportRate.create`) — used by the
 * MCP `preview_rates` tool to show the user what would change before approval.
 */
export async function bulkUpsertRates(
  rows: RateRow[],
  opts: { dryRun?: boolean } = {}
): Promise<BulkSummary> {
  const dryRun = opts.dryRun ?? false;
  // Load existing catalog once and match against it in memory.
  const materials = (await Material.find({})) as MaterialDoc[];
  const materialByKey = new Map<string, MaterialDoc>();
  for (const m of materials) materialByKey.set(normalizeArabic(m.name), m);

  const rates = (await TransportRate.find({ isActive: true })) as RateDoc[];
  const rateByKey = new Map<string, RateDoc>();
  for (const r of rates) {
    rateByKey.set(
      rateCacheKey(r.materialId.toString(), r.route.from, r.route.to),
      r
    );
  }

  const summary: BulkSummary = {
    created: 0,
    updated: 0,
    unchanged: 0,
    skipped: 0,
    newMaterials: [],
    results: [],
    dryRun,
  };

  for (const row of rows) {
    const result = await upsertRow(row, materialByKey, rateByKey, summary, dryRun);
    summary.results.push(result);
    summary[result.action] += 1;
  }

  return summary;
}

/** Convenience wrapper to upsert a single row. */
export async function upsertRate(row: RateRow): Promise<RowResult> {
  const summary = await bulkUpsertRates([row]);
  return summary.results[0];
}

async function upsertRow(
  row: RateRow,
  materialByKey: Map<string, MaterialDoc>,
  rateByKey: Map<string, RateDoc>,
  summary: BulkSummary,
  dryRun: boolean
): Promise<RowResult> {
  const material = (row.material ?? "").trim();
  if (!material) {
    return { action: "skipped", reason: "missing material name", material: "" };
  }

  const price =
    typeof row.pricePerTon === "number"
      ? row.pricePerTon
      : Number(row.pricePerTon);
  if (!Number.isFinite(price) || price <= 0) {
    return {
      action: "skipped",
      reason: "missing or invalid price",
      material,
    };
  }

  const from = (row.from ?? "").trim();
  const to = (row.to ?? "").trim();
  if (!from || !to) {
    return {
      action: "skipped",
      reason: "missing route (from/to)",
      material,
      pricePerTon: price,
    };
  }

  const materialKey = normalizeArabic(material);
  let materialDoc = materialByKey.get(materialKey);

  // If the material already exists, check whether this exact route already has
  // a rate — that's the "update in place" path (no region needed).
  if (materialDoc) {
    const key = rateCacheKey(materialDoc._id.toString(), from, to);
    const existing = rateByKey.get(key);
    if (existing) {
      const oldPrice = existing.pricePerTon;
      if (oldPrice === price) {
        return { action: "unchanged", material, from, to, pricePerTon: price };
      }
      const t = computeTrend(oldPrice, price);
      if (!dryRun) {
        existing.pricePerTon = price;
        if (t.previousPrice !== undefined)
          existing.previousPrice = t.previousPrice;
        existing.trend = t.trend;
        await existing.save();
      }
      return {
        action: "updated",
        material,
        from,
        to,
        pricePerTon: price,
        previousPrice: t.previousPrice,
        trend: t.trend.type,
      };
    }
  }

  // Reaching here means a NEW rate must be created — region is required.
  const region = (row.region ?? "").trim();
  if (!region) {
    return {
      action: "skipped",
      reason: "missing region for new route",
      material,
      from,
      to,
      pricePerTon: price,
    };
  }

  // Create the material only now (avoids orphaning a material on a skip above).
  // On a dry-run, use an in-memory stand-in instead of writing.
  let materialCreated = false;
  if (!materialDoc) {
    materialDoc = dryRun
      ? syntheticMaterial(material, materialKey)
      : ((await Material.create({
          name: material,
          icon: (row.materialIcon ?? "").trim() || "package",
          isActive: true,
        })) as MaterialDoc);
    materialByKey.set(materialKey, materialDoc);
    materialCreated = true;
    summary.newMaterials.push(material);
  }

  const whatsappMessage =
    (row.whatsappMessage ?? "").trim() ||
    `أريد حجز نقل ${material} من ${from} إلى ${to}`;

  const created = dryRun
    ? syntheticRate(from, to, price)
    : ((await TransportRate.create({
        materialId: materialDoc._id,
        route: { from, to },
        pricePerTon: price,
        region,
        whatsappMessage,
        isActive: true,
      })) as RateDoc);

  rateByKey.set(rateCacheKey(materialDoc._id.toString(), from, to), created);

  return {
    action: "created",
    material,
    from,
    to,
    pricePerTon: price,
    materialCreated,
  };
}
