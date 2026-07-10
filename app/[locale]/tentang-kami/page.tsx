"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
export default function AboutPage() {
  const t = useTranslations("AboutUs");
  const values: any = t.raw("values");

  return (
    <main className="py-16 px-4 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-blue-900">{t("title")}</h1>
      
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">{t("visionTitle")}</h2>
          <p className="text-slate-700 leading-relaxed">{t("visionDesc")}</p>
        </section>

        <section className="bg-blue-50 p-8 rounded-2xl border-l-4 border-blue-600">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">{t("safetyTitle")}</h2>
          <p className="text-slate-700 leading-relaxed mb-6">{t("safetyDesc")}</p>
          
          <h3 className="font-bold text-lg mb-3">{t("valuesTitle")}</h3>
          <ul className="space-y-2 mb-8">
            {values.map((item: string, index: number) => (
              <li key={index} className="flex items-center gap-2 text-slate-700">
                <span>✨</span> {item}
              </li>
            ))}
          </ul>

          <Link 
            href="/paket-wisata" 
            className="inline-block bg-green-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-600 transition-colors"
          >
            {t("cta")}
          </Link>
        </section>
      </div>
    </main>
  );
}