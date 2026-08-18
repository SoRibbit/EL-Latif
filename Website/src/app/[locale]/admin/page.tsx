"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Package, TruckIcon, Users, HelpCircle } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Skeleton } from "@/components/ui/skeleton";

interface Stats {
  materials: number;
  rates: number;
  applications: number;
  faqs: number;
}

export default function AdminDashboard() {
  const t = useTranslations("admin");
  const [stats, setStats] = useState<Stats>({
    materials: 0,
    rates: 0,
    applications: 0,
    faqs: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [mRes, rRes, aRes, fRes] = await Promise.all([
          fetch("/api/materials"),
          fetch("/api/rates"),
          fetch("/api/applications"),
          fetch("/api/faqs"),
        ]);
        const [materials, rates, applications, faqs] = await Promise.all([
          mRes.json(),
          rRes.json(),
          aRes.json(),
          fRes.json(),
        ]);
        setStats({
          materials: materials.length,
          rates: rates.rates?.length ?? 0,
          applications: Array.isArray(applications) ? applications.length : 0,
          faqs: faqs.length,
        });
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const cards = [
    {
      icon: Package,
      label: t("totalMaterials"),
      value: stats.materials,
      color: "bg-blue-50 text-[#1a5fa8]",
      href: "/admin/materials",
    },
    {
      icon: TruckIcon,
      label: t("totalRates"),
      value: stats.rates,
      color: "bg-green-50 text-[#16a34a]",
      href: "/admin/rates",
    },
    {
      icon: Users,
      label: t("totalApplications"),
      value: stats.applications,
      color: "bg-orange-50 text-orange-600",
      href: "/admin/applications",
    },
    {
      icon: HelpCircle,
      label: t("totalFaqs"),
      value: stats.faqs,
      color: "bg-purple-50 text-purple-600",
      href: "/admin/faqs",
    },
  ];

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-[#0f172a] mb-6">
        {t("dashboard")}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-[#e2e8f0] p-6"
              >
                <Skeleton className="w-10 h-10 rounded-lg mb-3" />
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-8 w-16" />
              </div>
            ))
          : cards.map((card, i) => (
              <Link
                key={i}
                href={card.href}
                className="bg-white rounded-xl border border-[#e2e8f0] p-6 hover:shadow-md hover:border-[#cbd5e1] transition-all"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${card.color}`}
                >
                  <card.icon size={20} />
                </div>
                <p className="text-[#64748b] text-sm">{card.label}</p>
                <p className="text-2xl font-bold text-[#0f172a] mt-1">
                  {card.value}
                </p>
              </Link>
            ))}
      </div>
    </div>
  );
}
