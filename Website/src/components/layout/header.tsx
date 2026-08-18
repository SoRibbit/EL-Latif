"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import LastUpdatedBadge from "@/components/home/last-updated-badge";

export default function Header() {
  const t = useTranslations();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/#prices", label: t("nav.prices") },
    { href: "/join", label: t("nav.join") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-[6px] border-b border-[#e2e8f0]">
      <div className="max-w-[1010px] mx-auto px-4 sm:px-6 lg:px-0">
        <div className="flex items-center justify-between h-[82px]">
          {/* Logo - first in JSX = RIGHT in RTL */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.svg"
              alt={t("common.siteName")}
              width={156}
              height={41}
              style={{ width: "auto", height: "auto" }}
              unoptimized
              priority
            />
          </Link>

          {/* Nav Links - CENTER */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/ar" || pathname === "/"
                  : pathname?.includes(link.href.replace("/", ""));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-bold transition-colors ${
                    isActive
                      ? "text-[#1a5fa8]"
                      : "text-[#64748b] hover:text-[#0d3d72]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Status Badge - last in JSX = LEFT in RTL */}
          <div className="hidden md:block">
            <LastUpdatedBadge size="sm" />
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#e2e8f0] bg-white/95 backdrop-blur-[6px]">
          <nav className="flex flex-col px-4 py-4 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#64748b] hover:text-[#0d3d72] py-3 px-4 rounded-lg hover:bg-[#f8fafc] transition-colors text-sm font-bold"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <LastUpdatedBadge size="sm" className="mt-2" />
          </nav>
        </div>
      )}
    </header>
  );
}
