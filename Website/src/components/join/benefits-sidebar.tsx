"use client";

import { useTranslations } from "next-intl";
import {
  DollarSign,
  Calendar,
  Headphones,
  ShieldCheck,
} from "lucide-react";

export default function BenefitsSidebar() {
  const t = useTranslations("join.benefits");

  const benefits = [
    {
      icon: DollarSign,
      title: t("fairWages"),
      description: t("fairWagesDesc"),
    },
    {
      icon: Calendar,
      title: t("stableWork"),
      description: t("stableWorkDesc"),
    },
    {
      icon: Headphones,
      title: t("support"),
      description: t("supportDesc"),
    },
    {
      icon: ShieldCheck,
      title: t("safety"),
      description: t("safetyDesc"),
    },
  ];

  return (
    <div className="h-full">
      <div className="bg-white border border-[#f1f5f9] rounded-2xl p-7 shadow-[0px_9px_13px_-3px_rgba(0,0,0,0.1),0px_3.5px_5px_-3.5px_rgba(0,0,0,0.1)] h-full">
        {/* Title with right border */}
        <div className="border-s-4 border-[#0d3d72] ps-2.5 mb-16">
          <h3 className="text-xs font-bold text-[#0d3d72] text-start">
            {t("title")}
          </h3>
        </div>

        <div className="flex flex-col gap-5">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-5">
              <div className="w-[38px] h-[37px] bg-[#eff6ff] rounded-[10px] flex items-center justify-center shrink-0 p-2.5">
                <benefit.icon size={17} className="text-[#0d3d72]" />
              </div>
              <div className="flex flex-col items-start gap-1 flex-1">
                <h4 className="font-bold text-[#1e293b] text-xs">
                  {benefit.title}
                </h4>
                <p className="text-[#64748b] text-xs font-bold leading-[22px] text-start">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
