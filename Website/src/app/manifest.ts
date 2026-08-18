import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "لطيف الخواجة لخدمات النقل",
    short_name: "لطيف الخواجة",
    description:
      "الرائد في مجال النقل والتوريدات للمشروعات القومية والصناعية الكبرى في مصر",
    start_url: "/ar",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0D3D72",
    dir: "rtl",
    lang: "ar",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
