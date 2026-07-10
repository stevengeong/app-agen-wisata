"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Testimonials() {
  const t = useTranslations("Testimonials");
  const list: any = t.raw("list");

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">{t("title")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {list.map((item: any, index: number) => (
            <div key={index} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
              {/* Foto Profil */}
              <div className="flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                />
              </div>
              
              {/* Teks Testimoni */}
              <div>
                <p className="text-slate-700 italic mb-3">"{item.comment}"</p>
                <p className="font-bold text-blue-900 text-sm">— {item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}