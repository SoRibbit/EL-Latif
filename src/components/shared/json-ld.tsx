interface FAQItem {
  question: string;
  answer: string;
}

function OrganizationSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "TransportationBusiness",
    name: "لطيف الخواجة لخدمات النقل",
    alternateName: "Latif Al-Khawaga Transport Services",
    url: "https://el-latif.vercel.app",
    logo: "https://el-latif.vercel.app/images/logo.svg",
    description:
      "الرائد في مجال النقل والتوريدات للمشروعات القومية والصناعية الكبرى في مصر",
    telephone: "+201271910210",
    address: {
      "@type": "PostalAddress",
      addressCountry: "EG",
      addressLocality: "القاهرة",
      addressRegion: "مصر",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.0444,
      longitude: 31.2357,
    },
    areaServed: {
      "@type": "Country",
      name: "مصر",
    },
    sameAs: [
      "https://www.facebook.com/profile.php?id=61579335845848",
    ],
    serviceType: [
      "نقل مواد خام",
      "نقل مواد محجرية",
      "توريدات مشروعات",
      "نقل ثقيل",
    ],
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function WebSiteSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "لطيف الخواجة لخدمات النقل",
    alternateName: "Latif Al-Khawaga Transport",
    url: "https://el-latif.vercel.app",
    inLanguage: "ar",
    publisher: {
      "@type": "Organization",
      name: "لطيف الخواجة لخدمات النقل",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FAQSchema({ faqs }: { faqs: FAQItem[] }) {
  if (faqs.length === 0) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function JsonLd() {
  return (
    <>
      <OrganizationSchema />
      <WebSiteSchema />
    </>
  );
}
