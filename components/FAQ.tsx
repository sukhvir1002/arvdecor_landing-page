
"use client";
import { useState } from "react";
const QA=[
  {q:"Do you offer same-day setup?",a:"Yes, subject to slot & location. WhatsApp us for availability."},
  {q:"Can I customize the colors?",a:"Absolutely! Share reference pictures and we’ll match the palette."},
  {q:"What about balloon quality?",a:"We use premium balloons and professional installation to last through the event."}
];
export default function FAQ(){
  const [open,setOpen]=useState(0);
  return (<section className="section">
    <h2 className="text-2xl md:text-3xl font-semibold text-center">FAQs</h2>
    <div className="mt-6 max-w-3xl mx-auto space-y-3">
      {QA.map((it,i)=>(<div key={i} className="card p-4"><button className="w-full text-left font-medium" onClick={()=>setOpen(open===i?-1:i)}>{it.q}</button>{open===i&&<p className="text-sm text-gray-700 mt-2">{it.a}</p>}</div>))}
    </div>
  </section>);
}
