import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "انضم لأسطول لطيف الخواجة",
  description:
    "انضم لفريق لطيف الخواجة للنقل — نبحث عن سائقين محترفين وأصحاب شاحنات ثقيلة. أجور عادلة، عمل مستمر، ودعم فني على مدار الساعة.",
  openGraph: {
    title: "انضم لأسطول لطيف الخواجة",
    description:
      "انضم لفريق لطيف الخواجة للنقل — نبحث عن سائقين محترفين وأصحاب شاحنات ثقيلة",
    url: "https://el-latif.vercel.app/ar/join",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function JoinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
