"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  Package,
  TruckIcon,
  Users,
  HelpCircle,
  LayoutDashboard,
  Shield,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

const navItems = [
  { href: "/admin", icon: LayoutDashboard, labelKey: "dashboard" },
  { href: "/admin/materials", icon: Package, labelKey: "materials" },
  { href: "/admin/rates", icon: TruckIcon, labelKey: "rates" },
  { href: "/admin/applications", icon: Users, labelKey: "applications" },
  { href: "/admin/faqs", icon: HelpCircle, labelKey: "faqs" },
  { href: "/admin/admins", icon: Shield, labelKey: "admins" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const t = useTranslations("admin");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const tc = useTranslations("common");

  if (pathname.includes("/login")) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen">
      {/* Mobile header bar */}
      <div className="fixed top-0 start-0 end-0 z-50 flex items-center gap-3 bg-[#0d3d72] px-4 py-3 lg:hidden">
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
        <h2 className="text-white font-bold">{t("dashboard")}</h2>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 end-0 z-40 w-64 bg-[#0d3d72] text-white transition-transform duration-300 max-lg:top-14 ${
          sidebarOpen
            ? "translate-x-0"
            : "max-lg:translate-x-full rtl:max-lg:-translate-x-full"
        }`}
      >
        <div className="p-6 max-lg:hidden">
          <h2 className="text-xl font-bold">{t("dashboard")}</h2>
        </div>
        <nav className="flex flex-col gap-1 px-3 max-lg:pt-3">
          {navItems.map((item) => {
            const isActive =
              pathname === `/ar${item.href}` ||
              (item.href !== "/admin" &&
                pathname.startsWith(`/ar${item.href}`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon size={20} />
                <span>{t(item.labelKey)}</span>
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 start-0 end-0 p-3">
          <button
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/10 hover:text-white w-full transition-colors"
            onClick={() => setShowLogout(true)}
          >
            <LogOut size={20} />
            <span>{t("logout")}</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-[#f8fafc] min-h-screen">
        <div className="px-4 pb-4 pt-18 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8 lg:pt-8">{children}</div>
      </main>

      {/* Logout confirmation dialog */}
      <Dialog open={showLogout} onOpenChange={setShowLogout}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("logout")}</DialogTitle>
            <DialogDescription>{t("logoutConfirm")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{tc("cancel")}</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => signOut({ callbackUrl: "/ar/admin/login" })}
            >
              {tc("confirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
