"use client";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function DetailPaket({ id }: { id: string }) {
  const tDetail = useTranslations("PackagesDetail");
  
  // State untuk data pelanggan
  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [negaraAsal, setNegaraAsal] = useState("");
  const [jumlahOrang, setJumlahOrang] = useState(1);

  // Ambil data dari JSON
  const rawFasilitas = tDetail.raw(`${id}.fasilitas`);
  const fasilitas = Array.isArray(rawFasilitas) ? rawFasilitas : [];
  
  // Ambil harga dasar (pastikan di JSON menggunakan key "harga_dasar" berupa angka)
  const hargaDasar = Number(tDetail.raw(`${id}.harga_dasar`)) || 0;

  // Logika Perhitungan Harga Berjenjang
  const hitungTotal = (jumlah: number) => {
    let diskon = 0;
    if (jumlah >= 6) diskon = 0.10; // Diskon 10% untuk 6 orang ke atas
    else if (jumlah >= 3) diskon = 0.05; // Diskon 5% untuk 3-5 orang
    
    const hargaPerOrang = hargaDasar * (1 - diskon);
    return Math.round(hargaPerOrang * jumlah);
  };

  const totalHarga = hitungTotal(jumlahOrang);
  const formatRupiah = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

  const handleBooking = () => {
  if (!namaPelanggan || !negaraAsal) {
    alert(tDetail("error_pesan"));
    return;
  }

  const namaPaket = tDetail.has(`${id}.nama`) ? tDetail(`${id}.nama`) : "Paket Wisata";
  const hargaFinal = formatRupiah(totalHarga); 
  const phoneNumber = "+6282299715726"; 
  
  // Mengambil template pesan utama
  let message = tDetail("pesan_wa");
  
  // Mengambil label dinamis dari json
  const labelNegara = tDetail("pesan_wa_label_negara");
  const labelJumlah = tDetail("label_jumlah"); // Tambahkan ini
  const labelTotal = tDetail("label_total");   // Tambahkan ini
  
  // Membentuk pesan dengan label yang sudah diterjemahkan
  message = message
    .replace("%nama%", namaPelanggan)
    .replace("%paket%", namaPaket)
    .replace("%harga%", hargaFinal)
    + `\n\n${labelNegara} ${negaraAsal}`
    + `\n*${labelJumlah}:* ${jumlahOrang}`
    + `\n*${labelTotal}:* ${hargaFinal}`;
  
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
};

  const gambarPaket: Record<string, string> = {
    "1": "/labuan-bajo.jpg",
    "2": "/wae-rebo.jpg",
    "3": "/kelimutu.jpg"
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      {/* Header */}
      <div className="relative h-[400px] w-full flex items-center justify-center text-white overflow-hidden z-0">
        <div className="absolute inset-0">
           <img src={gambarPaket[id] || "/hero-flores-landscape.jpg"} alt="Destinasi Wisata" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {tDetail.has(`${id}.nama`) ? tDetail(`${id}.nama`) : "Paket Tidak Ditemukan"}
          </h1>
          <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
        </div>
      </div>

      {/* Konten Utama */}
      <div className="max-w-5xl mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Kolom Kiri: Deskripsi, Rute, Pickup, Fasilitas */}
          <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-slate-800">{tDetail("deskripsi_label")}</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              {tDetail.has(`${id}.deskripsi`) ? tDetail(`${id}.deskripsi`) : "Deskripsi tidak tersedia."}
            </p>

            <h2 className="text-2xl font-bold mb-4 text-slate-800">{tDetail("rute_label")}</h2>
            <ul className="list-decimal ml-5 space-y-2 mb-8 text-slate-600">
              {tDetail.raw(`${id}.rute`)?.map((step: string, index: number) => (
                <li key={index}>{step}</li>
              ))}
            </ul>

            <h2 className="text-2xl font-bold mb-4 text-slate-800">{tDetail("pickup_label")}</h2>
            <p className="bg-slate-50 p-4 rounded-xl mb-8 text-slate-700 border border-slate-100">
              {tDetail.has(`${id}.pickup`) ? tDetail(`${id}.pickup`) : "Data penjemputan belum tersedia."}
            </p>

            <h2 className="text-2xl font-bold mb-4 text-slate-800">{tDetail("fasilitas_label")}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fasilitas.map((item: any, index: number) => (
                <li key={index} className="flex items-center text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Kolom Kanan: Kartu Harga */}
          <div className="bg-white p-8 rounded-2xl shadow-lg h-fit border-t-4 border-blue-900">
            <div className="text-sm text-slate-500 mb-1">{tDetail("total_harga_label")}</div>
            <div className="text-3xl font-black text-blue-900 mb-6">
              {formatRupiah(totalHarga)}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">{tDetail("jumlah_orang_label")}</label>
              <input 
                type="number" min="1"
                value={jumlahOrang}
                onChange={(e) => setJumlahOrang(Number(e.target.value) || 1)}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">{tDetail("nama_label")}</label>
              <input 
                type="text" placeholder={tDetail("placeholder_nama")}
                value={namaPelanggan}
                onChange={(e) => setNamaPelanggan(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-1">{tDetail("negara_label")}</label>
              <input 
                type="text" placeholder={tDetail("placeholder_negara")}
                value={negaraAsal}
                onChange={(e) => setNegaraAsal(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <button 
              onClick={handleBooking}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold transition duration-300 shadow-md"
            >
              {tDetail("tombol_pesan")}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}