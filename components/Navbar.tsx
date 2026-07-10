"use client"; // Pastikan ini ada di paling atas jika menggunakan hooks/interaksi

import { Link } from '@/i18n/routing';
import LocaleSwitcher from './LocaleSwitcher';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Phone } from 'lucide-react'; // Mengimpor ikon telepon

export default function Navbar() {
  const t = useTranslations("Navbar");

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 h-32 flex items-center justify-between"> 
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-900 tracking-tight">
          <Image 
            src="/logo-floresta.png" 
            alt="Floresta Tour Logo" 
            width={120} 
            height={120} 
            className="rounded-lg object-contain" 
          />
        </Link>
        
        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors">
            {t("home")}
          </Link>

          <Link href="/paket-wisata" className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors">
            {t("packages")}
          </Link>

          <Link href="/blog" className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors">
            {t("blog")}
          </Link>

          <Link href="/tentang-kami" className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors">
            {t("about")}
          </Link>

          {/* Tombol WhatsApp */}
          <a 
            href="https://wa.me/+6282299715726" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full text-sm font-bold transition-all shadow-md"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>

          {/* Locale Switcher */}
          <div className="pl-2 border-l border-slate-200">
            <LocaleSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}