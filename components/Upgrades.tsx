
"use client";
import { useState } from "react";
import { trackLead } from "@/components/Analytics";
type Upgrade = { name: string; price: number; };
export default function Upgrades({ baseMessage, upgrades }:{ baseMessage: string; upgrades: Upgrade[]; }){
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "0000000000";
  const toggle = (u:Upgrade)=> setSelected(s=>({ ...s, [u.name]: !s[u.name] }));
  const selectedList = upgrades.filter(u => selected[u.name]);
  const total = selectedList.reduce((sum,u)=> sum + u.price, 0);
  const openWA = ()=>{
    const list = selectedList.map(u => `+ ${u.name} (₹${u.price})`).join("%0A");
    const txt = `${baseMessage}%0A%0AUpgrades:%0A${list || "None"}%0A%0ATotal add-on: ₹${total}`;
    trackLead('theme_upgrades');
    window.location.href = `https://wa.me/${wa}?text=${txt}`;
  };
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold">Popular Upgrades</h3>
      <ul className="mt-3 space-y-2">
        {upgrades.map((u,i)=>(
          <li key={i} className="flex items-center justify-between">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={!!selected[u.name]} onChange={()=>toggle(u)} />
              <span>{u.name}</span>
            </label>
            <span className="font-medium">₹{u.price}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 text-sm text-gray-700">Selected add-ons: ₹{total}</div>
      <button onClick={openWA} className="btn-primary mt-4 w-full">WhatsApp Selected</button>
    </div>
  );
}
