"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQData {
  _id: string;
  question: string;
  answer: string;
}

export default function FAQSection() {
  const t = useTranslations("home");
  const [faqs, setFaqs] = useState<FAQData[]>([]);

  useEffect(() => {
    async function fetchFaqs() {
      try {
        const res = await fetch("/api/faqs");
        const data = await res.json();
        setFaqs(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch FAQs:", err);
      }
    }
    fetchFaqs();
  }, []);

  if (faqs.length === 0) return null;

  return (
    <section className="px-4 sm:px-6 lg:px-8 mb-16">
      <div className="max-w-[1202px] mx-auto">
        <h2 className="text-[36px] font-black text-[#0f172a] leading-[67px] text-start mb-8">
          {t("faqTitle")}
        </h2>
        <Accordion type="multiple" className="flex flex-col gap-4">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq._id}
              value={faq._id}
              className="not-last:border-b-transparent bg-white border border-[#f1f5f9] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] rounded-3xl px-6 data-[state=open]:bg-white"
            >
              <AccordionTrigger className="text-[0.75rem] font-bold leading-none text-[#0f172a] hover:no-underline py-6 justify-between text-start">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#64748b] text-[0.625rem] font-bold leading-none pb-6 text-start">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
