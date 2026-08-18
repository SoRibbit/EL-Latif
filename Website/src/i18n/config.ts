export const locales = ["ar"] as const;
export const defaultLocale = "ar" as const;
export type Locale = (typeof locales)[number];

const rtlLocales = new Set(["ar", "he", "fa", "ur"]);
export function getDirection(locale: string): "rtl" | "ltr" {
  return rtlLocales.has(locale) ? "rtl" : "ltr";
}
