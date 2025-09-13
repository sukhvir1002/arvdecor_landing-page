
import type { Metadata } from "next";
import data from "@/data/themes.json";
import CategoryCarousel from "@/components/CategoryCarousel";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
export const dynamic = "force-static";
const CITIES=[{slug:"noida",name:"Noida"},{slug:"greater-noida",name:"Greater Noida"},{slug:"ghaziabad",name:"Ghaziabad"},{slug:"gurgaon",name:"Gurgaon"},{slug:"jaipur",name:"Jaipur"},{slug:"faridabad",name:"Faridabad"}];
export async function generateStaticParams(){return CITIES.map(c=>({slug:c.slug}))}
export async function generateMetadata({ params }:{ params:{slug:string} }):Promise<Metadata>{
  const city=CITIES.find(c=>c.slug===params.slug); const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";
  const title=city?`Event Decoration in ${city.name} | Book Now`:"Event Decoration";
  const description=city?`Luxury balloon & theme décor in ${city.name}. Kids & adult birthdays, anniversaries, baby shower, corporate. Same-day options.`:"Luxury balloon & theme décor.";
  const url=`${siteUrl}/city/${params.slug}`;
  return { title, description, alternates:{canonical:url}, openGraph:{ title, description, url, images:[{url:"/logo.png",width:1200,height:630}], type:"website" }, twitter:{ card:"summary_large_image", title, description, images:["/logo.png"] } };
}
export default function CityPage({ params }:{ params:{ slug:string } }){
  const city=CITIES.find(c=>c.slug===params.slug);
  const categories=(data as any).categories;
  const jsonLd={ "@context":"https://schema.org","@type":"LocalBusiness","name":`ARVDecor — Event Decoration in ${city?.name}`,"url":(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000")+`/city/${params.slug}`,"areaServed":city?.name,"telephone":process.env.NEXT_PUBLIC_PHONE||"","image":(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000")+"/logo.png","priceRange":"₹₹" };
  return (<main><section className="section"><div className="card p-8 bg-gradient-to-r from-purple-50 to-fuchsia-50"><h1 className="text-2xl md:text-4xl font-semibold">Event Decoration in {city?.name}</h1><p className="text-gray-700 mt-2">Designer backdrops, premium balloons, neon signs, props & more. Instant WhatsApp quote, reliable on-time setup.</p><div className="mt-4 flex gap-3"><a className="btn-primary" href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"0000000000"}?text=${encodeURIComponent("Hi! I want a quote in "+(city?.name||"your city"))}`}>WhatsApp Quote</a><a className="btn-outline" href={`tel:${process.env.NEXT_PUBLIC_PHONE||""}`}>Call Us</a></div></div></section>{categories.map((cat:any)=>(<div id={`c-${cat.id}`} key={cat.id}><CategoryCarousel category={cat}/></div>))}<section id="pricing"><Pricing/></section><Testimonials/><FAQ/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></main>);
}
