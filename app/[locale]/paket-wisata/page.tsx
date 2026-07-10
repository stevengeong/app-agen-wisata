"use client";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Faq from "@/components/Faq"; // 1. Import komponen Faq

export default function PaketWisata() {
  const t = useTranslations("Packages");
  const tDetail = useTranslations("PackagesDetail");
  const locale = useLocale();
  const paketIds = ["1", "2", "3"];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="relative h-[40vh] flex items-center justify-center text-center overflow-hidden">
        <img 
          src="/kelimutu.jpg" 
          alt="Flores Landscape" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-white">
          <h1 className="text-5xl font-extrabold mb-4">{t("title")}</h1>
          <p className="text-lg opacity-90">{t("subtitle")}</p>
        </div>
      </div>

      {/* Grid Kartu Paket */}
      <div className="max-w-6xl mx-auto py-16 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {paketIds.map((id) => (
            <motion.div 
              key={id} 
              whileHover={{ scale: 1.03 }} 
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              <div className="h-48 w-full bg-gray-200">
                <img 
                  src={`/${id === "1" ? "labuan-bajo.jpg" : id === "2" ? "wae-rebo.jpg" : "kelimutu.jpg"}`} 
                  className="w-full h-full object-cover" 
                  alt={tDetail(`${id}.nama`)}
                />
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{tDetail(`${id}.nama`)}</h3>
                <p className="text-gray-600 text-sm mb-6 h-12 overflow-hidden">{tDetail(`${id}.deskripsi`)}</p>
                <div className="text-green-700 font-black text-lg mb-6">{tDetail(`${id}.harga`)}</div>
                
                <Link href={`/${locale}/paket-wisata/${id}`} className="w-full block text-center bg-green-900 text-white py-3 rounded-2xl font-bold hover:bg-yellow-600 transition">
                  {t("detail")}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2. Panggil FAQ di sini */}
      <Faq />
    </main>
  );
}