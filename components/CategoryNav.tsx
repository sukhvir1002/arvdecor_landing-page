
"use client";
import { useEffect, useState } from "react";
type Cat = { id: string; title: string };
export default function CategoryNav(){
  const [cats, setCats] = useState<Cat[]>([]);
  useEffect(()=>{ fetch("/api/themes").then(r=>r.json()).then(d=>setCats(d.categories?.map((c:any)=>({id:c.id,title:c.title}))||[])); },[]);
  return (
    <div className="container mt-6 overflow-x-auto scrollbar-hide">
      <div className="inline-flex gap-2">
        {cats.map(c=>(<a key={c.id} href={`#c-${c.id}`} className="badge hover:bg-gray-200">{c.title}</a>))}
      </div>
    </div>
  );
}
