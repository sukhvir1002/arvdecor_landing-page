
"use client";
import ThemeCard from "@/components/ThemeCard";
export default function CrossCategoryRow({ title, themes }:{ title: string; themes: any[]; }){
  return (
    <section className="section">
      <h3 className="text-xl md:text-2xl font-semibold mb-3">{title}</h3>
      <div className="flex overflow-x-auto scrollbar-hide">
        {themes.map((t:any)=>(<div key={t.id} className="snap-start"><ThemeCard theme={t}/></div>))}
      </div>
    </section>
  );
}
