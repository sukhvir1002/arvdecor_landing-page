
"use client";
import { useRef, useEffect, useState } from "react";
import ThemeCard from "@/components/ThemeCard";
type Theme={id:string;name:string;slug:string;images:string[];priceFrom?:number;shortDesc?:string;isFeatured?:boolean;};
type Category={id:string;title:string;themes:Theme[];};
export default function CategoryCarousel({category}:{category:Category}){
  const [ready,setReady]=useState(false);
  const ref=useRef<HTMLDivElement>(null);
  const scroll=(dx:number)=>ref.current?.scrollBy({left:dx,behavior:"smooth"});
  useEffect(()=>{ const el=ref.current; if(!el){setReady(true);return;} const io=new IntersectionObserver((en)=>{ if(en.some(e=>e.isIntersecting)){setReady(true); io.disconnect();}}, {rootMargin:"300px"}); io.observe(el); return ()=>io.disconnect(); },[]);
  return (
    <section className="section">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl md:text-2xl font-semibold">{category.title}</h3>
        <a href={`/category/${category.id}`} className="text-brand font-medium">View All</a>
      </div>
      <div className="relative">
        <div ref={ref} className="flex overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory">
          {ready && category.themes.map(t=>(<div key={t.id} className="snap-start"><ThemeCard theme={t}/></div>))}
        </div>
        <button onClick={()=>scroll(-320)} className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur rounded-full px-3 py-2 shadow hover:scale-105 transition">◀</button>
        <button onClick={()=>scroll(320)} className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur rounded-full px-3 py-2 shadow hover:scale-105 transition">▶</button>
      </div>
    </section>
  );
}
