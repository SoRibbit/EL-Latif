"use client";

import { useTranslations } from "next-intl";
import { Search, ChevronDown } from "lucide-react";

interface RateFiltersProps {
  materials: { _id: string; name: string }[];
  regions: string[];
  selectedMaterial: string;
  selectedRegion: string;
  searchQuery: string;
  onMaterialChange: (value: string) => void;
  onRegionChange: (value: string) => void;
  onSearchChange: (value: string) => void;
}

export default function RateFilters({
  materials,
  regions,
  selectedMaterial,
  selectedRegion,
  searchQuery,
  onMaterialChange,
  onRegionChange,
  onSearchChange,
}: RateFiltersProps) {
  const t = useTranslations("home");

  return (
    <div className="bg-white border border-[#e2e8f0] rounded-3xl p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search - first in JSX = rightmost in RTL */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-transparent rounded-2xl ps-10 pe-4 py-3 text-sm text-[#0f172a] placeholder:text-[#6b7280] focus:outline-none"
          />
          <Search
            size={18}
            className="absolute top-1/2 -translate-y-1/2 start-3 text-[#64748b]"
          />
        </div>

        {/* Region filter */}
        <div className="relative">
          <select
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
            className="appearance-none bg-[#f8fafc] rounded-xl ps-4 pe-9 py-3 text-sm font-bold text-[#0f172a] w-full sm:w-auto min-w-[140px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1a5fa8]/20"
          >
            <option value="">{t("allRegions")}</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute top-1/2 -translate-y-1/2 end-3 text-[#6b7280] pointer-events-none"
          />
        </div>

        {/* Material filter - last in JSX = leftmost in RTL */}
        <div className="relative">
          <select
            value={selectedMaterial}
            onChange={(e) => onMaterialChange(e.target.value)}
            className="appearance-none bg-[#f8fafc] rounded-xl ps-4 pe-9 py-3 text-sm font-bold text-[#0f172a] w-full sm:w-auto min-w-[120px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1a5fa8]/20"
          >
            <option value="">{t("allMaterials")}</option>
            {materials.map((m) => (
              <option key={m._id} value={m._id}>
                {m.name}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute top-1/2 -translate-y-1/2 end-3 text-[#6b7280] pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
