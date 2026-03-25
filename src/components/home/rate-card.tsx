"use client";

import { useTranslations } from "next-intl";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

function TruckIcon() {
  return (
    <svg width="22" height="16" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.5 5H18.016V2.984C18.016 1.906 17.078 0.969 16 0.969H4C2.922 0.969 1.984 1.906 1.984 2.984V11.984C1.984 13.062 2.922 14 4 14C4 15.641 5.359 17 7 17C8.641 17 10 15.641 10 14H16C16 15.641 17.359 17 19 17C20.641 17 22 15.641 22 14H22.984C23.547 14 24.016 13.531 24.016 12.969V9.641C24.016 9.219 23.875 8.797 23.594 8.469L21.297 5.375C21.109 5.141 20.828 5 20.5 5ZM7 15C6.437 15 6.016 14.531 6.016 14C6.016 13.437 6.437 12.969 7 12.969C7.562 12.969 7.984 13.437 7.984 14C7.984 14.531 7.562 15 7 15ZM20.5 6.5L22.469 9H18.016V6.5H20.5ZM19 15C18.437 15 18.016 14.531 18.016 14C18.016 13.437 18.437 12.969 19 12.969C19.562 12.969 19.984 13.437 19.984 14C19.984 14.531 19.562 15 19 15Z" fill="#0D3D72"/>
    </svg>
  );
}

interface RateCardProps {
  material: { name: string; icon: string };
  route: { from: string; to: string };
  pricePerTon: number;
  whatsappMessage: string;
  trend?: { type: "up" | "down" | "stable"; percentage?: string };
}

export default function RateCard({
  material,
  route,
  pricePerTon,
  whatsappMessage,
  trend,
}: RateCardProps) {
  const t = useTranslations("home");
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="bg-white border border-[#f1f5f9] rounded-2xl p-4 shadow-[0px_4px_4px_rgba(0,0,0,0.1)] flex flex-col justify-between gap-4">
      {/* Top: Icon + Material */}
      <div className="flex items-start justify-between">
        {/* Icon - appears RIGHT in RTL (1st child) */}
        <div className="bg-[#eff6ff] rounded-[11px] p-2">
          <TruckIcon />
        </div>
        {/* Material info - appears LEFT in RTL (2nd child) */}
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-[#94a3b8] text-[10px] font-bold leading-[19px]">الخامة</span>
          <div className="bg-[#f1f5f9] rounded-full px-4 py-0.5">
            <span className="text-[#0f172a] text-xs font-bold leading-[22px]">{material.name}</span>
          </div>
        </div>
      </div>

      {/* Route */}
      <div className="flex flex-col items-center gap-0.5">
        <span className="text-[#94a3b8] text-[10px] font-bold leading-[19px] self-start">المسار الحالي</span>
        <div className="flex items-center justify-center gap-2 bg-[rgba(13,61,114,0.1)] rounded-md px-5 py-1 w-56">
          <span className="text-[#0f172a] text-base">{route.from}</span>
          <svg width="20" height="13" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.157 0.265C9.782 0.64 9.782 1.296 10.157 1.671L14.047 5.562H-1.14C-1.703 5.562 -2.124 5.983 -2.124 6.546C-2.124 7.108 -1.703 7.53 -1.14 7.53H14.047L10.157 11.421C9.782 11.796 9.782 12.452 10.157 12.827C10.532 13.249 11.188 13.249 11.563 12.827L17.141 7.249C17.563 6.874 17.563 6.218 17.141 5.843L11.563 0.265C11.188 -0.157 10.532 -0.157 10.157 0.265Z" fill="#1A5FA8"/>
          </svg>
          <span className="text-[#0f172a] text-base">{route.to}</span>
        </div>
      </div>

      {/* Price + Trend */}
      <div className="flex items-end justify-between pb-1">
        {/* Price */}
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-[#94a3b8] text-[10px] font-bold leading-[19px]">السعر للطن</span>
          <div className="flex items-baseline gap-1">
            <span className="font-[family-name:var(--font-inter)] text-[32px] font-black leading-[39px] text-[#0d3d72]">
              {pricePerTon}
            </span>
            <span className="text-[#64748b] text-[10px] font-bold leading-[19px]">ج.م</span>
          </div>
        </div>

        {/* Trend badge */}
        <div>
          {trend?.type === "up" && (
            <div className="flex items-center gap-0.5 bg-[#f0fdf4] rounded-[5px] px-2 py-0.5">
              <TrendingUp size={8} className="text-[#10b981]" />
              <span className="text-[#10b981] text-[10px] font-bold">{trend.percentage}</span>
            </div>
          )}
          {trend?.type === "down" && (
            <div className="flex items-center gap-0.5 bg-[#fef2f2] rounded-[5px] px-2 py-0.5">
              <TrendingDown size={8} className="text-[#ef4444]" />
              <span className="text-[#ef4444] text-[10px] font-bold">{trend.percentage}</span>
            </div>
          )}
          {(!trend || trend.type === "stable") && (
            <div className="flex items-center gap-0.5 bg-[#f8fafc] rounded-[5px] px-2 py-0.5">
              <Minus size={6} className="text-[#94a3b8]" />
              <span className="text-[#94a3b8] text-[10px] font-bold">ثابت</span>
            </div>
          )}
        </div>
      </div>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full bg-[#25d366] hover:bg-[#20bd5a] text-white py-3 rounded-[11px] transition-colors shadow-[0px_6.7px_10px_-2px_#BBF7D0,0px_2.7px_4px_-2.7px_#BBF7D0]"
      >
        <span className="text-base">{t("bookWhatsapp")}</span>
      </a>
    </div>
  );
}
