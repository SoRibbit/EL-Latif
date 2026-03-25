"use client";

import { Clock, ShieldCheck, Truck, Landmark, Globe } from "lucide-react";

function WhyChooseUs() {
  const items = [
    {
      icon: Clock,
      title: "توافر على مدار الساعة",
      desc: "غرفة عمليات تعمل 24/7 لتأمين احتياجات المصانع والمحاجر دون توقف.",
    },
    {
      icon: ShieldCheck,
      title: "تسعير عادل وشفاف",
      desc: "لا توجد رسوم خفية. الأسعار المعلنة هي ما ستدفعه بالفعل، نحدثها وفقاً للسوق.",
    },
    {
      icon: Truck,
      title: "أسطول ضخم وحديث",
      desc: "نمتلك وندير أكبر شبكة من القلابات والتريلات",
    },
  ];

  return (
    <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-8 flex flex-col flex-1">
      <h3 className="text-sm font-bold text-[#0f172a] text-start mb-5">
        لماذا لطيف الخواجة؟
      </h3>
      <div className="flex flex-col gap-5 flex-1 justify-center">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="bg-white border border-[#e2e8f0] shadow-[0px_0.5px_1px_rgba(0,0,0,0.05)] rounded-lg w-[40px] h-[40px] flex items-center justify-center shrink-0">
              <item.icon size={22} className="text-[#1a5fa8]" />
            </div>
            <div className="flex flex-col items-start gap-0.5 flex-1">
              <span className="text-xs font-bold text-[#0f172a]">
                {item.title}
              </span>
              <span className="text-xs font-bold text-[#64748b] text-start leading-[19px]">
                {item.desc}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CoverageMap() {
  const routes = [
    {
      title: "خط البحر الأحمر",
      cities: "القصير، سفاجا، الغردقة، مرسى علم",
    },
    {
      title: "خط الصعيد",
      cities: "قنا، الأقصر، أسوان، سوهاج، أسيوط",
    },
    {
      title: "خط القناة والدلتا",
      cities: "السويس، الإسماعيلية، كفر الزيات، الإسكندرية",
    },
    {
      title: "خط القاهرة الكبرى",
      cities: "العاصمة الإدارية، أكتوبر، التجمع، حلوان",
    },
  ];

  return (
    <div className="bg-[#2563eb] rounded-[14px] p-8 flex flex-col relative overflow-hidden flex-1">
      {/* Decorative globe */}
      <div className="absolute -end-7 -bottom-32 opacity-10">
        <Globe size={260} className="text-white" />
      </div>

      <div className="relative flex items-center gap-2 mb-5">
        <span className="text-sm font-bold text-white">
          نطاق التغطية الجغرافية
        </span>
      </div>
      <div className="relative flex flex-col gap-5 flex-1 justify-center">
        <p className="text-[10px] font-bold text-white/70 text-start leading-[19px]">
          نغطي كافة محافظات الجمهورية بأعلى كفاءة
        </p>

        {/* Route chips grid */}
        <div className="grid grid-cols-2 gap-1.5">
          {routes.map((route, i) => (
            <div
              key={i}
              className="bg-white/15 border border-white/15 backdrop-blur-[4px] rounded-[9px] p-3"
            >
              <div className="flex items-center gap-1">
                <span className="w-[5px] h-[5px] rounded-full bg-white mt-1" />
                <span className="text-xs font-bold text-white">
                  {route.title}
                </span>
              </div>
              <p className="text-[8px] text-white/60 text-start leading-[15px]">
                {route.cities}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom stat */}
      <div className="relative bg-white rounded-[9px] py-2.5 px-4 text-center mt-5">
        <span className="text-xs font-bold text-[#1a5fa8]">
          أكثر من 500 رحلة نقل ثقيل شهرياً عبر جميع المحافظات
        </span>
      </div>
    </div>
  );
}

function Testimonials() {
  const reviews = [
    {
      text: "تعاملنا مع لطيف الخواجة في نقل الفوسفات لمصنع قفط، التزام تام بالمواعيد , الأسعار لم نجدها في مكان آخر",
      name: "مدير العمليات اللوجستية",
      company: "شركة أسمنت قنا والمناطق المجاورة",
      initial: "م",
    },
    {
      text: "أفضل خيار لنقل المواد الخام من المحاجر الوعرة، الأسطول مجهز وسرعة الاستجابة استثنائية حتى في الظروف الصعبة.",
      name: "صاحب مكتب توريدات",
      company: "محاجر البحر الأحمر للرخام والجرانيت",
      initial: "أ",
    },
  ];

  return (
    <div className="bg-[#0d3d72] border border-white/20 rounded-[14px] p-8 flex flex-col flex-1">
      <h3 className="text-sm font-bold text-white text-start mb-5">
        شركاء النجاح
      </h3>
      <div className="flex flex-col gap-4 flex-1 justify-center">
        {reviews.map((review, i) => (
          <div
            key={i}
            className="bg-white/5 border border-white/10 backdrop-blur-[1px] rounded-[10px] px-3.5 py-3 relative"
          >
            <span className="absolute end-3 top-2 text-3xl font-bold text-white/20 leading-none select-none pointer-events-none">
              99
            </span>
            <p className="text-[10px] font-bold text-white text-start leading-[19px] mb-3 pe-9">
              &ldquo;{review.text}&rdquo;
            </p>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-white font-black text-[10px]">
                  {review.initial}
                </span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-xs font-bold text-white">
                  {review.name}
                </span>
                <span className="text-[8px] font-bold text-white/60 leading-[15px]">
                  {review.company}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InfoRow() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1202px] mx-auto flex flex-col lg:flex-row gap-5">
        <Testimonials />
        <CoverageMap />
        <WhyChooseUs />
      </div>
    </section>
  );
}
