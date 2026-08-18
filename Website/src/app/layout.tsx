import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://el-latif.vercel.app"),
  title: {
    default: "لطيف الخواجة لخدمات النقل",
    template: "%s | لطيف الخواجة",
  },
  description:
    "الرائد في مجال النقل والتوريدات للمشروعات القومية والصناعية الكبرى في مصر — أسعار نقل المواد الخام والمحجرية محدثة يومياً",
  keywords: [
    "نقل",
    "توريدات",
    "مواد خام",
    "مواد محجرية",
    "نقل ثقيل",
    "شاحنات",
    "أسعار النقل",
    "مصر",
    "مشروعات قومية",
    "لطيف الخواجة",
    "نقل مواد بناء",
    "توريدات صناعية",
    "transport",
    "Egypt",
    "raw materials",
    "quarry materials",
  ],
  authors: [{ name: "لطيف الخواجة لخدمات النقل" }],
  creator: "لطيف الخواجة لخدمات النقل",
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "لطيف الخواجة لخدمات النقل",
    title: "لطيف الخواجة لخدمات النقل",
    description:
      "الرائد في مجال النقل والتوريدات للمشروعات القومية والصناعية الكبرى في مصر — أسعار نقل المواد الخام والمحجرية محدثة يومياً",
    url: "https://el-latif.vercel.app",
    images: [
      {
        url: "/images/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "لطيف الخواجة لخدمات النقل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "لطيف الخواجة لخدمات النقل",
    description:
      "الرائد في مجال النقل والتوريدات للمشروعات القومية والصناعية الكبرى في مصر",
    images: ["/images/hero-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://el-latif.vercel.app/ar",
    languages: {
      ar: "https://el-latif.vercel.app/ar",
    },
  },
  other: {
    "geo.region": "EG",
    "geo.placename": "مصر",
    "geo.position": "30.0444;31.2357",
    ICBM: "30.0444, 31.2357",
    "content-language": "ar",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
