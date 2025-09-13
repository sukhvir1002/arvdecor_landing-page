
"use client";
type Props={name:string;priceFrom?:number};
export default function StickyThemeBar({name,priceFrom}:Props){
  const wa=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"0000000000";
  const msg=encodeURIComponent(`Hi! I want to book the "${name}" theme.`);
  return (<div className="fixed md:hidden bottom-12 left-0 right-0 z-40"><div className="mx-4 card p-3 flex items-center justify-between"><div className="text-sm"><div className="font-semibold">{name}</div><div className="text-gray-600">{priceFrom?`From ₹${priceFrom}`:'Get quote'}</div></div><a href={`https://wa.me/${wa}?text=${msg}`} className="btn-primary">Book</a></div></div>);
}
