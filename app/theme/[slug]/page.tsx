
import { notFound } from "next/navigation";
import data from "@/data/themes.json";
import ThemeGallery from "@/components/ThemeGallery";
import Upgrades from "@/components/Upgrades";
import StickyThemeBar from "@/components/StickyThemeBar";
import RelatedThemesRow from "@/components/RelatedThemesRow";
import CrossCategoryRow from "@/components/CrossCategoryRow";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildWA } from "@/components/utm";
export const dynamic = "force-static";
export async function generateStaticParams(){ const all=(data as any).categories.flatMap((c:any)=>c.themes); return all.map((t:any)=>({slug:t.slug})); }
export default function ThemePage({ params }: { params: { slug: string } }){
  const categories=(data as any).categories;
  const cat=categories.find((c:any)=>c.themes.some((t:any)=>t.slug===params.slug));
  const theme=cat?.themes.find((t:any)=>t.slug===params.slug);
  if(!theme) return notFound();
  const name=theme.name; const price=theme.priceFrom; const images=theme.images?.length?theme.images:["/placeholder.jpg"];
  const defaultIncluded=["Backdrop with premium balloons","Cake table styling + props","On-time setup & teardown"];
  const whatsIncluded: string[]=(theme as any).whatsIncluded||defaultIncluded;
  const upgrades=(theme as any).upgrades||[{name:"Neon 'Happy Birthday'",price:999},{name:"Entrance decor",price:1499},{name:"Photo booth frame",price:1299}];
  const related=cat!.themes.filter((t:any)=>t.slug!==theme.slug).slice(0,6);
  const otherCat=categories.find((c:any)=>c.id!==cat!.id); const cross=otherCat?otherCat.themes.slice(0,6):[];
  const wa=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"0000000000"; const msg=encodeURIComponent(`Hi! I'm interested in the "${name}" theme. Can you share pricing & availability?`);
  return (<main><Breadcrumbs items={[{label:"Home",href:"/"},{label:cat?.title||"Themes",href:`/category/${cat?.id}`},{label:name}]} /><section className="section"><div className="grid md:grid-cols-3 gap-6 items-start"><div className="md:col-span-2"><ThemeGallery images={images} name={name}/></div><div className="md:col-span-1 card p-6 md:sticky md:top-20"><h1 className="text-2xl md:text-3xl font-semibold">{name}</h1><div className="mt-2 flex flex-wrap gap-2 text-xs"><span className="badge">Luxe</span><span className="badge">Neon</span><span className="badge">Pastel</span><span className="badge">Minimal</span></div><p className="text-gray-600 mt-2">Starting at {price?`₹${price}`:"Contact us"}</p><div className="mt-2 flex items-center gap-2"><span className="text-xs text-gray-600">Colorways:</span><button className="h-5 w-5 rounded-full bg-black border" title="Black/Gold" aria-label="Black/Gold"></button><button className="h-5 w-5 rounded-full bg-pink-300 border" title="Pastel Pink" aria-label="Pastel Pink"></button><button className="h-5 w-5 rounded-full bg-blue-400 border" title="Royal Blue" aria-label="Royal Blue"></button></div><a href={buildWA(`https://wa.me/${wa}?text=${msg}`, "Theme Detail")} className="btn-primary mt-4 inline-block w-full">WhatsApp to Book</a><h2 className="text-lg font-semibold mt-6">What’s included</h2><ul className="list-disc ml-6 mt-2 text-sm text-gray-700">{whatsIncluded.map((it,i)=>(<li key={i}>{it}</li>))}</ul><div className="mt-6"><Upgrades baseMessage={`I'm interested in the "${name}" theme with these upgrades:`} upgrades={upgrades}/></div></div></div></section><RelatedThemesRow title="You may also like" themes={related}/>{cross.length>0 && <CrossCategoryRow title="Explore more ideas" themes={cross}/>}<section id="pricing"><Pricing/></section><Testimonials/><FAQ/><StickyThemeBar name={name} priceFrom={price}/></main>);
}
