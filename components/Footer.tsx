"use client";

import { useTranslations } from "next-intl";
// Mengimpor ikon dari react-icons
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-slate-900 text-white py-12 mt-auto">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p className="font-bold text-lg mb-4">{t("agencyName")}</p>

        <div className="flex justify-center gap-6 text-sm text-slate-400 mb-8">
          <a href="/" className="hover:text-white transition">{t("home")}</a>
          <a href="/paket-wisata" className="hover:text-white transition">{t("packages")}</a>
          <a href="#" className="hover:text-white transition">{t("terms")}</a>
        </div>

        {/* Sosial Media menggunakan react-icons */}
        <div className="flex justify-center gap-6 mb-8">
          <a href="https://facebook.com/florestatour" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition">
            <FaFacebook className="w-6 h-6" />
          </a>
          <a href="https://instagram.com/florestatour" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition">
            <FaInstagram className="w-6 h-6" />
          </a>
          <a href="https://twitter.com/florestatour" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition">
            <FaTwitter className="w-6 h-6" />
          </a>
        </div>

        <p className="text-xs text-slate-600 border-t border-slate-800 pt-6">
          © {new Date().getFullYear()} Floresta Tour. All rights reserved.
        </p>
      </div>
    </footer>
  );
}