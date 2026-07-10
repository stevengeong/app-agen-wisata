"use client";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Link } from "@/navigation";
import { useState, useEffect } from 'react';
import ShareButtons from "@/components/ShareButtons"; // Pastikan path benar
export default function BlogPost() {
  const [currentUrl, setCurrentUrl] = useState("");
  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);
  const t = useTranslations("Blog");
  const { id } = useParams();
  
  // Mengambil data posts dari i18n
  const posts: any = t.raw("posts");
  const post = posts.find((p: any) => p.id === id);
  
  if (!post) return <div className="p-10 text-center">Artikel tidak ditemukan.</div>;

  return (
        <main className="max-w-3xl mx-auto py-16 px-6">
              
        <article>
          <div className="text-emerald-600 font-semibold mb-2">{post.date}</div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-8">{post.title}</h1>
          <ShareButtons url={currentUrl} title={post.title} />
          {/* Gambar Utama */}
          <img 
            src={post.image} 
            className="w-full h-100 object-cover rounded-3xl mb-8 shadow-md"
          />
          
          {post.highlights && (
              <div className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-500 mb-8 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-emerald-600 uppercase font-bold">{t("highlight_labels.difficulty")}</p>
                  <p className="font-semibold text-emerald-900">{post.highlights.difficulty}</p>
                </div>
                <div>
                  <p className="text-xs text-emerald-600 uppercase font-bold">{t("highlight_labels.duration")}</p>
                  <p className="font-semibold text-emerald-900">{post.highlights.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-emerald-600 uppercase font-bold">{t("highlight_labels.altitude")}</p>
                  <p className="font-semibold text-emerald-900">{post.highlights.altitude}</p>
                </div>
                <div>
                  <p className="text-xs text-emerald-600 uppercase font-bold">{t("highlight_labels.best_time")}</p>
                  <p className="font-semibold text-emerald-900">{post.highlights.best_time}</p>
                </div>
              </div>
            )}
          <div className="prose prose-lg prose-slate max-w-none">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
    
        </article>
        <ShareButtons url={currentUrl} title={post.title} />
               {/* CTA Banner di akhir artikel */}
        <div className="mt-16 bg-blue-900 p-8 rounded-3xl text-center shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            {t("cta_text")} 
          </h2>
          <Link 
            href="/paket-wisata" 
            className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            {t("cta_button")}
          </Link>
        </div>
      </main>
      );
    }