
"use client";
import Image from "next/image";
import Link from "next/link";
export default function Header(){
  return (
    <header className="w-full bg-white/80 backdrop-blur sticky top-0 z-40 border-b border-gray-100">
      <div className="container py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-10 h-10"><Image src="/logo.png" alt="ARVDecor" fill sizes="40px" className="object-contain" /></div>
          <span className="font-semibold">ARVDecor</span>
        </Link>
        <div className="flex gap-2">
          <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"0000000000"}?text=${encodeURIComponent("Hi! I came from your website.")}`} className="px-4 py-2 rounded-xl bg-green-500 text-white">WhatsApp</a>
          <a href={`tel:${process.env.NEXT_PUBLIC_PHONE||""}`} className="px-4 py-2 rounded-xl border border-gray-300">Call</a>
        </div>
      </div>
    </header>
  );
}
