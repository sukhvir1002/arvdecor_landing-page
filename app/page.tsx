
"use client";
import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import CategoryCarousel from "@/components/CategoryCarousel";
import QuickQuote from "@/components/QuickQuote";
import CategoryNav from "@/components/CategoryNav";
import Pricing from "@/components/Pricing";
import Comparison from "@/components/Comparison";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import SkeletonRow from "@/components/SkeletonRow";
type Theme={id:string;name:string;slug:string;images:string[];priceFrom?:number;shortDesc?:string;isFeatured?:boolean;};
type Category={id:string;title:string;themes:Theme[];};
type Data={categories:Category[];offers?:any[]};
export default function Page(){
  const [data,setData]=useState<Data>({categories:[]});
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    fetch(`/api/themes?v=${Date.now()}`).then(r=>r.json()).then(d=>{ setData(d); setLoading(false); }).catch(()=>{ setData({categories:[]}); setLoading(false); });
  },[]);
  return (<main><Hero/><CategoryNav/><section className="section" aria-label="Trust Badges"><div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-center"><div className="card p-4">★ 4.8/5 Rating</div><div className="card p-4">1000+ Events</div><div className="card p-4">On-Time Setup</div><div className="card p-4">Custom Designs</div><div className="card p-4">GST Invoices</div><div className="card p-4">Pan-City Service</div></div></section>{loading && <section className="section"><SkeletonRow/></section>}{data.categories.map(cat=>(<div id={`c-${cat.id}`} key={cat.id}><CategoryCarousel category={cat}/></div>))}<section id="pricing"><Pricing/></section><Comparison/><QuickQuote/><Testimonials/><FAQ/><Footer/></main>);
}
