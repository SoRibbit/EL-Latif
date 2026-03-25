"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect, useMemo } from "react";
import RateCard from "./rate-card";
import RateFilters from "./rate-filters";


interface MaterialData {
  _id: string;
  name: string;
  icon: string;
}

interface RateData {
  _id: string;
  materialId: MaterialData;
  route: { from: string; to: string };
  pricePerTon: number;
  trend?: { type: "up" | "down" | "stable"; percentage?: string };
  region: string;
  whatsappMessage: string;
}

export default function RateGrid() {
  const t = useTranslations("home");
  const [rates, setRates] = useState<RateData[]>([]);
  const [materials, setMaterials] = useState<MaterialData[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [ratesRes, materialsRes] = await Promise.all([
          fetch("/api/rates"),
          fetch("/api/materials"),
        ]);
        const ratesData = await ratesRes.json();
        const materialsData = await materialsRes.json();
        setRates(Array.isArray(ratesData.rates) ? ratesData.rates : []);
        setLastUpdated(ratesData.lastUpdated ?? null);
        setMaterials(Array.isArray(materialsData) ? materialsData : []);
      } catch (err) {
        console.error("Failed to fetch rates:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const regions = useMemo(
    () => [...new Set(rates.map((r) => r.region))],
    [rates]
  );

  const filteredRates = useMemo(() => {
    return rates.filter((rate) => {
      if (selectedMaterial && rate.materialId._id !== selectedMaterial)
        return false;
      if (selectedRegion && rate.region !== selectedRegion) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          rate.materialId.name.toLowerCase().includes(query) ||
          rate.route.from.toLowerCase().includes(query) ||
          rate.route.to.toLowerCase().includes(query) ||
          rate.region.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [rates, selectedMaterial, selectedRegion, searchQuery]);

  return (
    <section id="prices" className="py-[50px]">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-10">
          <RateFilters
            materials={materials}
            regions={regions}
            selectedMaterial={selectedMaterial}
            selectedRegion={selectedRegion}
            searchQuery={searchQuery}
            onMaterialChange={setSelectedMaterial}
            onRegionChange={setSelectedRegion}
            onSearchChange={setSearchQuery}
          />
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-[60px] gap-4">
          <div className="border-s-4 border-[#1a5fa8] ps-4">
            <h2 className="text-[36px] font-black text-[#0f172a] leading-[67px]">
              {t("rateTableTitle")}
            </h2>
            <p className="text-[#64748b] text-base leading-[30px]">
              {t("rateTableSubtitle")}
            </p>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-[#f8fafc] border border-[#f1f5f9] rounded-2xl h-[279px] animate-pulse"
              />
            ))}
          </div>
        ) : filteredRates.length === 0 ? (
          <div className="text-center py-16 text-[#94a3b8]">
            <p className="text-lg">لا توجد نتائج</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRates.map((rate) => (
              <RateCard
                key={rate._id}
                material={rate.materialId}
                route={rate.route}
                pricePerTon={rate.pricePerTon}
                whatsappMessage={rate.whatsappMessage}
                trend={rate.trend}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
