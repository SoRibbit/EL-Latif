import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "لطيف الخواجة لخدمات النقل",
  description:
    "الرائد في مجال النقل والتوريدات للمشروعات القومية والصناعية الكبرى في مصر",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
