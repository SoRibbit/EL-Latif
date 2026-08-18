// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error — no type declarations for this package
import { getGovernorates, getSubregions } from "subdivisions-of-egypt";

export interface LocationOption {
  value: string;
  label: string;
}

interface Governorate {
  id: number;
  name_ar: string;
  name_en: string;
}

interface Subregion {
  id: string;
  name_ar: string;
  name_long: string;
  name_en: string;
}

const governorates = getGovernorates() as Governorate[];

// Map Arabic name → id for subregion lookup
const govNameToId = new Map(governorates.map((g) => [g.name_ar, g.id]));

export function getGovernorateOptions(): LocationOption[] {
  return governorates.map((g) => ({
    value: g.name_ar,
    label: g.name_ar,
  }));
}

export function getCityOptions(governorateArabicName: string): LocationOption[] {
  const govId = govNameToId.get(governorateArabicName);
  if (govId == null) return [];

  const subs = getSubregions(govId) as Subregion[];
  return subs.map((s) => ({
    value: s.name_ar,
    label: s.name_ar,
  }));
}
