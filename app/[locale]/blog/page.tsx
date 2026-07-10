"use client";
import { useTranslations, useLocale } from 'next-intl';
import { Link } from "@/i18n/routing"; 

export default function BlogPage() {
  const t = useTranslations('Blog');
  const locale = useLocale();
  // Mengambil data dari JSON
  const posts: any = t.raw("posts");

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">{t("title")}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post: any, index: number) => (
          <div key={index} className="border border-slate-200 p-6 rounded-2xl">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">{post.title}</h2>
            <p className="text-slate-600 mb-4">{post.excerpt}</p>
            
            {/* SOLUSI: Gunakan format path yang menyertakan locale 
               Next-intl Link akan secara otomatis menangani prefix 
            */}
            <Link 
              href={`/blog/${post.id}`} 
              className="inline-block mt-4 text-blue-600 font-bold hover:underline"
            >
              {t("readMore")} →
            </Link>

            {/* Jika ingin link ke paket wisata, cukup panggil seperti ini */}
            <Link 
              href="/paket-wisata"
              className="block mt-4 text-emerald-600"
            >
              {t("pesan_paket")}
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}