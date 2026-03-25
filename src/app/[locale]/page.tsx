import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/home/hero-section";
import RateGrid from "@/components/home/rate-grid";
import CompanyBanner from "@/components/home/company-banner";
import InfoRow from "@/components/home/info-row";
import JoinFleetCTA from "@/components/home/join-fleet-cta";
import FAQSection from "@/components/home/faq-section";

export const revalidate = 60;

export default function HomePage() {
  return (
    <>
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
