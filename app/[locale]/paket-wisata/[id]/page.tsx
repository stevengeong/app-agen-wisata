// File: app/[locale]/paket-wisata/[id]/page.tsx
import { getTranslations } from "next-intl/server";
import DetailPaket from "@/components/DetailPaket";
import Testimonials from "@/components/Testimonials"; // Impor komponen Testimonials

// 1. Fungsi SEO (Metadata)
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ id: string; locale: string }> 
}) {
  const { id } = await params;
  const t = await getTranslations("PackagesDetail");

  const title = t.has(`${id}.nama`) ? t(`${id}.nama`) : "Paket Wisata";
  const description = t.has(`${id}.deskripsi`) 
    ? t(`${id}.deskripsi`) 
    : "Jelajahi keindahan Flores bersama Floresta Tour.";

  return {
    title: `${title} | Floresta Tour`,
    description: description,
    openGraph: {
      title: `${title} | Floresta Tour`,
      description: description,
      type: "website",
    }
  };
}

// 2. Halaman Utama (Server Component)
export default async function Page({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;

  return (
    <>
      {/* Detail Paket */}
      <DetailPaket id={id} />
      
      {/* Testimoni Pelanggan */}
      <Testimonials />
    </>
  );
}