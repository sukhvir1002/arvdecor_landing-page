
"use client";
import { useState } from "react";
import Image from "next/image";
export default function ThemeGallery({ images, name }:{ images: string[]; name: string; }){
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const show = (i:number)=>{ setIndex(i); setOpen(true); };
  const close = ()=> setOpen(false);
  const prev = ()=> setIndex((i)=> (i-1+images.length)%images.length );
  const next = ()=> setIndex((i)=> (i+1)%images.length );
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {images.map((src, i)=>(
          <button key={i} className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl" onClick={()=>show(i)}>
            <Image src={src} alt={`${name} photo ${i+1}`} fill className="object-cover hover:scale-105 transition" sizes="(max-width:768px) 50vw, 33vw"/>
          </button>
        ))}
      </div>
      {open && (
        <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur flex items-center justify-center p-4">
          <button onClick={close} className="absolute top-4 right-4 text-white text-xl">✕</button>
          <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-2xl">◀</button>
          <div className="relative w-full max-w-3xl aspect-[4/3]">
            <Image src={images[index]} alt={`${name} lightbox`} fill className="object-contain" sizes="100vw"/>
          </div>
          <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-2xl">▶</button>
        </div>
      )}
    </div>
  );
}
