
"use client";
import { trackLead } from "@/components/Analytics";
export default function MobileRibbon(){
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "0000000000";
  const msg = encodeURIComponent("Hi! I want to book a decoration package.");
  const click = () => { trackLead('mobile_ribbon'); };
  return (
    <div className="fixed md:hidden bottom-0 left-0 right-0 z-[60]">
      <a href={`https://wa.me/${wa}?text=${msg}`} onClick={click} className="block text-center py-3 font-semibold text-white bg-gradient-to-r from-emerald-500 to-green-600 shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">WhatsApp Best Offer</a>
    </div>
  );
}
