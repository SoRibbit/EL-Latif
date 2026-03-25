"use client";

import { useTranslations } from "next-intl";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ApplicationForm from "@/components/join/application-form";
import BenefitsSidebar from "@/components/join/benefits-sidebar";

export default function JoinPage() {
  const t = useTranslations("join");

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white py-12 sm:py-16 text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-black text-[#1e293b] leading-[97px] mb-4">
              {t("title")}
            </h1>
            <p className="text-[#475569] text-base leading-[30px] max-w-[592px] mx-auto">
              {t("subtitle")}
            </p>
          </div>
        </section>

        {/* Form + Sidebar */}
        <section className="max-w-[998px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_323px] gap-8">
            <ApplicationForm />
            <BenefitsSidebar />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
