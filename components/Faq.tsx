"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function Faq() {
  const t = useTranslations("Faq");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Pastikan key q1, a1, dst ada di file .json Anda
  const faqs = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    { q: t("q3"), a: t("a3") },
    { q: t("q4"), a: t("a4") },
    { q: t("q5"), a: t("a5") },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-slate-800">
          {t("title")}
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <button 
                className="w-full text-left font-bold text-slate-800 p-6 flex justify-between items-center hover:bg-slate-50 transition"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                {faq.q}
                <span className="ml-4 text-emerald-600 font-bold">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-600 border-t border-slate-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}