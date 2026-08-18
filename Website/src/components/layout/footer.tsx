"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Phone, AtSign } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-white border-t border-[#f1f5f9]">
      <div className="max-w-[1280px] mx-auto px-4 py-12">
        {/* Logo + Description */}
        <div className="flex flex-col items-center text-center gap-6 mb-6">
          <Link href="/" className="flex items-center justify-center">
            <Image
              src="/images/logo.svg"
              alt={t("common.siteName")}
              width={156}
              height={41}
              style={{ width: "auto", height: "auto" }}
              unoptimized
            />
          </Link>
          <p className="text-[#64748b] text-base leading-[26px] w-full">
            {t("footer.description")}
          </p>
        </div>

        {/* Nav Links */}
        <div className="flex justify-center gap-6 mb-6">
          <Link
            href="/"
            className="text-[#1a5fa8] text-xs font-bold transition-colors"
          >
            {t("nav.home")}
          </Link>
          <Link
            href="/#prices"
            className="text-[#64748b] hover:text-[#0d3d72] text-xs font-bold transition-colors"
          >
            {t("nav.prices")}
          </Link>
          <Link
            href="/join"
            className="text-[#64748b] hover:text-[#0d3d72] text-xs font-bold transition-colors"
          >
            {t("nav.join")}
          </Link>
        </div>

        {/* Divider */}
        <div className="border-t border-[#f1f5f9] pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Social Icons - appears on RIGHT in RTL (first in JSX) */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61579335845848"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#f1f5f9] rounded-full flex items-center justify-center text-[#475569] hover:text-[#0d3d72] transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#f1f5f9] rounded-full flex items-center justify-center text-[#475569] hover:text-[#0d3d72] transition-colors"
              >
                <AtSign size={17} />
              </a>
              <a
                href="tel:+201271910210"
                className="w-10 h-10 bg-[#f1f5f9] rounded-full flex items-center justify-center text-[#475569] hover:text-[#0d3d72] transition-colors"
              >
                <Phone size={17} />
              </a>
            </div>

            {/* Copyright - appears on LEFT in RTL (last in JSX) */}
            <p className="text-[#64748b] text-sm leading-5">
              {t("footer.copyright")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
