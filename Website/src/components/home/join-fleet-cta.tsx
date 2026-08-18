"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";

export default function JoinFleetCTA() {
  const t = useTranslations("home");

  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1202px] mx-auto">
        <div className="bg-[#0f172a] rounded-[25px] p-8 flex flex-col-reverse lg:flex-row items-center gap-6">
          {/* Content */}
          <div className="flex flex-col items-start gap-3 flex-1">
            <h2 className="text-[22px] font-bold text-white leading-[41px]">
              {t("joinFleetTitle")}
            </h2>
            <p className="text-[#94a3b8] text-base leading-[30px] text-start max-w-[466px]">
              {t("joinFleetDescription")}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <Link
                href="/join"
                className="bg-white text-[#0f172a] text-xs font-bold px-4 py-2 rounded-lg hover:bg-white/90 transition-colors"
              >
                قدم الآن كسائق
              </Link>
              <Link
                href="/join"
                className="bg-transparent border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                معرفة المزيد
              </Link>
            </div>
          </div>

          {/* Truck image card */}
          <div className="relative w-full lg:w-[356px] h-[200px] shrink-0 rounded-xl overflow-hidden border border-white/10">
            <Image
              src="/images/truck-bg.png"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 356px"
              priority
              className="object-cover opacity-60"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0) 100%)",
              }}
            />
            <div className="absolute bottom-3 end-3">
              <span className="bg-[#0d3d72] text-white text-xs font-bold px-2 py-1 rounded-md">
                نحن نوظف
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
