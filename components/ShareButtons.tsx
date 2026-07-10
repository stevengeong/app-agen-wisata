"use client";
import { FacebookShareButton, WhatsappShareButton, TwitterShareButton, FacebookIcon, WhatsappIcon } from 'react-share';

export default function ShareButtons({ url, title }: { url: string, title: string }) {
  return (
    <div className="flex gap-3 my-4">
      <WhatsappShareButton url={url} title={title}>
        <WhatsappIcon size={30} round />
      </WhatsappShareButton>
      <FacebookShareButton url={url}>
        <FacebookIcon size={30} round />
      </FacebookShareButton>
      
      {/* Tombol X menggunakan gambar kustom */}
      <TwitterShareButton url={url} title={title}>
        <img 
          src="/x-logo.png" 
          alt="Share on X" 
          className="w-[30px] h-[30px] rounded-full object-cover" 
        />
      </TwitterShareButton>
    </div>
  );
}