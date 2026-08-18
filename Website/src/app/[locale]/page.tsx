import type { Metadata } from "next";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/home/hero-section";
import RateGrid from "@/components/home/rate-grid";
import CompanyBanner from "@/components/home/company-banner";
import InfoRow from "@/components/home/info-row";
import JoinFleetCTA from "@/components/home/join-fleet-cta";
import FAQSection from "@/components/home/faq-section";
import JsonLd from "@/components/shared/json-ld";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "أسعار النقل اليومية | لطيف الخواجة لخدمات النقل",
  description:
    "تابع أسعار نقل المواد الخام والمحجرية في السوق المصري — نحدث الأسعار لحظة بلحظة. خدمة نقل مستمرة على مدار الساعة للمشروعات القومية والصناعية.",
  openGraph: {
    title: "أسعار النقل اليومية | لطيف الخواجة لخدمات النقل",
    description:
      "تابع أسعار نقل المواد الخام والمحجرية في السوق المصري — نحدث الأسعار لحظة بلحظة",
    url: "https://el-latif.vercel.app/ar",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Header />
      <main className="flex-1 flex flex-col gap-[50px]">
        <HeroSection />
        <RateGrid />
        <CompanyBanner />
        <InfoRow />
        <JoinFleetCTA />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
