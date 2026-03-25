"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Package, Route, Clock } from "lucide-react";
import Image from "next/image";


export default function HeroSection() {
  const t = useTranslations("home");
  const [routesCount, setRoutesCount] = useState(6);
  const [materialsCount, setMaterialsCount] = useState(5);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/stats");
        const data = await res.json();
        if (data.routesCount) setRoutesCount(data.routesCount);
        if (data.materialsCount) setMaterialsCount(data.materialsCount);
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      }
    }
    fetchStats();
  }, []);

  const stats = [
    {
      icon: Clock,
      label: "خدمة مستمرة",
      value: "24",
      sublabel: "ساعة",
    },
    {
      icon: Route,
      label: "خطوط سير",
      value: String(routesCount),
      sublabel: "مسارات",
    },
    {
      icon: Package,
      label: "خامات متنوعة",
      value: String(materialsCount),
      sublabel: "خامات",
    },
  ];

  return (
    <section className="relative border-b border-[#e2e8f0] overflow-hidden bg-white">
      {/* Truck background image */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/hero-bg.png"
          alt="Hero Background"
          fill
          className="object-cover object-center sm:object-top opacity-[0.08] mix-blend-luminosity scale-100 sm:scale-90"
          priority
        />
      </div>
      {/* White fade gradient overlay */}
      <div
        className="absolute inset-x-0 bottom-0 h-[60%] pointer-events-none z-[1]"
        style={{
          background: "linear-gradient(0deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)",
        }}
      />
      {/* Background ambient glow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 w-[39.68vw] h-[39.68vw] rounded-full pointer-events-none z-0"
        style={{
          top: "-6.35vw",
          background: "rgba(26, 95, 168, 0.05)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-[2] flex flex-col items-center px-4 sm:px-8 pt-16 pb-14 max-w-[1512px] mx-auto">
        {/* Date badge */}
        <div className="flex justify-center mb-3">
          <div className="inline-flex items-center gap-2 bg-[#f0fdf4] border border-[#dcfce7] rounded-full px-4 py-2">
            <span className="text-[#16a34a] text-xs font-bold" suppressHydrationWarning>
              {new Date().toLocaleDateString("ar-EG", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-black text-center leading-tight sm:leading-[97px] mb-0">
          <span className="text-[#0f172a]">أسعار النقل</span>{" "}
          <span className="text-[#1a5fa8]">اليومية</span>
        </h1>

        {/* Description */}
        <div className="pt-3 pb-9 max-w-[512px]">
          <p className="text-[#64748b] text-center text-base leading-[30px]">
            {t("heroDescription")}
          </p>
        </div>

        {/* Stats bar */}
        <div className="bg-[#1a5fa8] border border-[#f1f5f9] rounded-3xl p-4 sm:p-8 lg:p-[50px] w-full max-w-[851px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 border border-white/20 backdrop-blur-[2px] rounded-2xl p-6 text-center last:col-span-2 sm:last:col-span-1"
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <stat.icon size={18} className="text-[#93c5fd]" />
                  <span className="text-[#dbeafe] text-xs font-bold">
                    {stat.label}
                  </span>
                </div>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-white text-4xl font-black leading-tight">
                    {stat.value} {stat.sublabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
