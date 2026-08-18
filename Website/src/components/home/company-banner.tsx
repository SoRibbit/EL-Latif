"use client";

import Image from "next/image";

export default function CompanyBanner() {
  return (
    <section
      className="relative w-full py-20 px-12 overflow-hidden"
      style={{
        boxShadow:
          "0px 20px 25px -5px rgba(26, 95, 168, 0.2), 0px 8px 10px -6px rgba(26, 95, 168, 0.2)",
      }}
    >
      {/* Background truck image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner-bg.png"
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, rgba(13, 61, 114, 0.85), rgba(13, 61, 114, 0.85)), linear-gradient(180deg, rgba(13, 61, 114, 0) 0%, #2B5584 100%)",
        }}
      />

      <div className="relative flex flex-col items-center justify-center gap-4 max-w-[934px] mx-auto text-center">
        <Image
          src="/images/logo.svg"
          alt="لطيف الخواجة"
          width={362}
          height={95}
          className="w-90 h-auto"
          unoptimized
        />
        <p className="text-white/80 text-base leading-[30px] max-w-[362px]">
          نحن نعمل على مدار الساعة لتلبية احتياجاتكم اللوجستية فـــــــي
          جمـــــيـــــع المحــــافــــــظــــات
        </p>
      </div>
    </section>
  );
}
