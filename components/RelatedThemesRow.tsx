
"use client";
import ThemeCard from "@/components/ThemeCard";
export default function RelatedThemesRow({ title, themes }:{ title: string; themes: any[]; }){
  return (
    <section className="section">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl md:text-2xl font-semibold">{title}</h3>
      </div>
      <div className="flex overflow-x-auto scrollbar-hide">
        {themes.map((t:any)=>(<div key={t.id} className="snap-start"><ThemeCard theme={t}/></div>))}
      </div>
    </section>
  );
}
