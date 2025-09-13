
"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { track } from "@/components/Analytics";
const SLIDES = [
  {id:"a1",title:"Premium Balloon & Theme Décor",subtitle:"Same-day option • On-time setup • Transparent pricing",cta:"Book Now",bg:"/promos/promo1.jpg"},
  {id:"a2",title:"Kids to Corporate—We Do It All",subtitle:"Designer backdrops • Neon signs • Props",cta:"WhatsApp Now",bg:"/promos/promo2.jpg"},
  {id:"a3",title:"Stunning Décor for Any Celebration",subtitle:"Trusted by 1000+ families & offices",cta:"See Packages",bg:"/promos/promo3.jpg"}
];
export default function Hero(){
  const [index,setIndex]=useState(0);
  useEffect(()=>{ const id=setInterval(()=>setIndex(i=>(i+1)%SLIDES.length),6000); return ()=>clearInterval(id); },[]);
  const s=SLIDES[index];
  const handleCTA=()=>{
    track('hero_cta_click', { label: s.cta });
    if(s.cta.toLowerCase().includes("whatsapp")){
      const msg=encodeURIComponent("Hi! I came from your website. I'd like to discuss event decoration.");
      window.location.href=`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"0000000000"}?text=${msg}`;
    }else if(s.cta.toLowerCase().includes("book")){
      const msg=encodeURIComponent("Hi! I want to book a theme decoration package."); 
      window.location.href=`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"0000000000"}?text=${msg}`;
    }else{
      document.getElementById("pricing")?.scrollIntoView({behavior:"smooth"});
    }
  };
  return (
    <div className="relative h-[72vh] md:h-[78vh] w-full overflow-hidden">
      <link rel="preload" as="image" href="/promos/promo1.jpg"/>
      <AnimatePresence mode="wait">
        <motion.div key={s.id} className="absolute inset-0 bg-cover bg-center" style={{backgroundImage:`url(${s.bg})`}}
          initial={{opacity:0,scale:1.05}} animate={{opacity:1,scale:1}} exit={{opacity:0.6,scale:1.05}} transition={{duration:0.8}}/>
      </AnimatePresence>
      <div className="absolute inset-0 bg-black/40"/>
      <div className="container h-full flex items-center">
        <div className="max-w-2xl text-white drop-shadow-lg">
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight">{s.title}</h1>
          <p className="mt-4 text-lg md:text-xl">{s.subtitle}</p>
          <div className="mt-8 flex gap-3">
            <button onClick={handleCTA} className="btn-primary">{s.cta}</button>
            <a href={`tel:${process.env.NEXT_PUBLIC_PHONE||""}`} className="btn-outline text-white border-white/70 hover:bg-white/10">Call Us</a>
          </div>
          <p className="mt-3 text-sm opacity-95">Trusted by 1000+ families & offices • ★ 4.8/5</p>
        </div>
      </div>
    </div>
  );
}
