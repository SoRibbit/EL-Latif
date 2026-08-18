/**
 * Arabic text utilities for fuzzy matching.
 *
 * `normalizeArabic` produces a stable "match key" so that materials and routes
 * that are spelled slightly differently (extra diacritics, alef/ya/ta-marbuta
 * variants, tatweel, doubled spaces) still resolve to the SAME existing record.
 *
 * IMPORTANT: this is only used to compare/look up records. The original Arabic
 * text is always what gets stored — never the normalized form.
 */

// Tashkeel (harakat) + tatweel ranges to strip.
// U+0610–U+061A: Arabic-script marks, U+064B–U+065F: harakat,
// U+0670: superscript alef, U+0640: tatweel (ـ).
const DIACRITICS_AND_TATWEEL = /[ؐ-ًؚ-ٰٟـ]/g;

export function normalizeArabic(input: string): string {
  if (!input) return "";

  return input
    .normalize("NFKC")
    .replace(DIACRITICS_AND_TATWEEL, "")
    // Unify alef forms: أ إ آ ٱ → ا
    .replace(/[أإآٱ]/g, "ا")
    // Alef maqsura ى → ya ي
    .replace(/ى/g, "ي")
    // Ta marbuta ة → ha ه
    .replace(/ة/g, "ه")
    // Collapse all whitespace runs to a single space
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Build a route match key from a `from`/`to` pair, direction-sensitive
 * (سفاجا→أسوان is a different rate from أسوان→سفاجا).
 */
export function routeKey(from: string, to: string): string {
  return `${normalizeArabic(from)}=>${normalizeArabic(to)}`;
}
