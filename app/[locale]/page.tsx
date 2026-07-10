"use client";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/routing";
// 1. Import komponen Faq yang sudah kita buat
import Faq from "@/components/Faq"; 

export default function HomePage() {
  const tDetail = useTranslations("PackagesDetail");
  const t = useTranslations("Home");
  const tPackages = useTranslations("Packages");
  
  const paketData = [
    { id: 1, img: "/labuan-bajo.jpg" },
    { id: 2, img: "/wae-rebo.jpg" },
    { id: 3, img: "/kelimutu.jpg" }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <img 
            src="/hero-flores-landscape.jpg" 
            alt="Exploration Flores" 
            className="w-full h-full object-cover opacity-60" 
          />
        </div>
        
        <div className="relative z-10 text-center px-4 -mt-80"> 
          <div className="mb-4 flex justify-center">
            <Image src="/wonderful-indonesia.png" alt="Wonderful Indonesia" width={200} height={80} className="object-contain" />
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
            {t("heroTitle")}
          </h1>
          <div className="h-1 w-20 bg-emerald-500 mx-auto"></div>
        </div>
      </section>

      {/* Slider Paket Wisata */}
      <div className="py-16 px-4 -mt-20 relative z-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {paketData.map((paket) => (
               <div key={paket.id} className="min-w-[300px] md:min-w-[350px] snap-center bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 hover:scale-105 transition-transform duration-300">
                  <div className="h-48 mb-6 overflow-hidden rounded-2xl">
                    <img 
                      src={paket.img} 
                      alt={tDetail(`${paket.id}.nama`)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-800">{tDetail(`${paket.id}.nama`)}</h3>
                  <p className="text-emerald-600 font-semibold mt-2">{tDetail(`${paket.id}.harga`)}</p>
                  
                  <Link 
                    href={`/paket-wisata/${paket.id}`}
                    className="mt-6 block text-center w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-emerald-600 transition"
                  >
                    {tPackages("detail")}
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* 2. Panggil komponen Faq di sini */}
      <Faq />
    </main>
  );
}