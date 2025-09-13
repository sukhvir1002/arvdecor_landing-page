
import { notFound } from "next/navigation";
import data from "@/data/themes.json";
import Image from "next/image";
import Link from "next/link";
export const dynamic = "force-static";
export async function generateStaticParams(){ return (data as any).categories.map((c:any)=>({id:c.id})); }
export default function CategoryPage({ params }: { params: { id: string } }){
  const cat = (data as any).categories.find((c:any)=>c.id===params.id);
  if(!cat) return notFound();
  return (<main className="section"><h1 className="text-2xl md:text-3xl font-semibold mb-6">{cat.title}</h1><div className="columns-1 sm:columns-2 md:columns-3 gap-4 [column-fill:_balance]">{cat.themes.map((t:any)=>(<Link key={t.id} href={`/theme/${t.slug}`} className="inline-block w-full mb-4 break-inside-avoid"><div className="card overflow-hidden"><div className="relative w-full aspect-[4/3]"><Image src={t.images?.[0] || "/placeholder.jpg"} alt={t.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw"/></div><div className="p-3"><div className="flex items-center justify-between"><h3 className="font-semibold">{t.name}</h3>{t.priceFrom && <span className="text-sm text-brand font-semibold">₹{t.priceFrom}</span>}</div></div></div></Link>))}</div></main>);
}
