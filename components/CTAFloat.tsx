
"use client";
export default function CTAFloat(){
  const wa=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"0000000000";
  const phone=process.env.NEXT_PUBLIC_PHONE||"0000000000";
  const msg=encodeURIComponent("Hi! I'm interested in your decoration services.");
  return (
    <div className="fixed bottom-20 md:bottom-4 right-4 z-50 flex gap-3">
      <a href={`https://wa.me/${wa}?text=${msg}`} className="rounded-full bg-green-500 text-white px-4 py-3 shadow-lg" aria-label="WhatsApp">WhatsApp</a>
      <a href={`tel:${phone}`} className="rounded-full bg-brand text-white px-4 py-3 shadow-lg" aria-label="Call">Call</a>
    </div>
  );
}
