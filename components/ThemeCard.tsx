
"use client";
import Image from "next/image";
import Link from "next/link";
import { track } from "@/components/Analytics";
type Theme={id:string;name:string;slug:string;priceFrom?:number;images:string[];shortDesc?:string;isFeatured?:boolean;};
export default function ThemeCard({theme}:{theme:Theme}){
  const wa=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"0000000000";
  const first=theme.images?.[0]||"/placeholder.jpg";
  const msg=encodeURIComponent(`Hi! I'm interested in the "${theme.name}" theme. Can you share pricing & availability?`);
  const book = ()=> track('theme_book_click', { theme: theme.slug });
  return (
    <div className="min-w-[240px] w-[240px] mr-4 card overflow-hidden hover:shadow-xl transition-transform hover:-translate-y-0.5">
      <Link href={`/theme/${theme.slug}`} aria-label={`Open ${theme.name}`}>
        <div className="relative h-40 w-full">
          {theme?.isFeatured && <span className="absolute left-2 top-2 badge bg-fuchsia-600 text-white">Trending</span>}
          <Image src={first} alt={theme.name} fill className="object-cover" sizes="240px"/>
        </div>
      </Link>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-semibold line-clamp-1">{theme.name}</h4>
          {theme.priceFrom && <span className="text-sm text-brand font-semibold">₹{theme.priceFrom}</span>}
        </div>
        {theme.shortDesc && <p className="mt-1 text-sm text-gray-600 line-clamp-2">{theme.shortDesc}</p>}
        <div className="mt-2 flex items-center gap-2 text-[11px] text-gray-600">
          <span className="badge">⏱ 90 min</span>
          <span className="badge">🎈 Premium</span>
        </div>
        <div className="mt-3 flex gap-2">
          <a onClick={book} href={`https://wa.me/${wa}?text=${msg}`} className="btn-primary w-full text-center">Book Now</a>
        </div>
      </div>
    </div>
  );
}
