"use client";
import { FaWhatsapp } from "react-icons/fa"; // Pastikan sudah install react-icons

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/+6282299715726" // Ganti dengan nomor WA Anda
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-transform hover:scale-110"
    >
      <FaWhatsapp className="w-8 h-8" />
    </a>
  );
}