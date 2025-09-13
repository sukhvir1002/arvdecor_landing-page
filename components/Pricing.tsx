
export default function Pricing(){
  const tiers = [
    { name: "Budget", price: "₹4,999", items: ["Backdrop + balloons", "2 props", "Setup in 90 mins"], cta: "Book Budget" },
    { name: "Popular", price: "₹7,999", items: ["Backdrop + premium balloons", "4 props + cake table", "Neon text"], cta: "Book Popular", popular: true },
    { name: "Premium", price: "₹12,999", items: ["Designer backdrop", "6+ props + entrance decor", "On-site stylist"], cta: "Book Premium" },
  ];
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "0000000000";
  return (
    <section className="section" id="pricing">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold">Transparent Packages</h2>
        <p className="text-gray-600 mt-2">Pick a base package and customize in chat.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4 mt-8">
        {tiers.map((t,i)=>(
          <div key={i} className={"card p-6 " + (t.popular ? "ring-2 ring-fuchsia-500":"")}>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">{t.name}</h3>
              {t.popular && <span className="badge bg-fuchsia-100 text-fuchsia-700">Most Popular</span>}
            </div>
            <div className="text-3xl font-bold mt-2">{t.price}</div>
            <ul className="mt-4 text-sm text-gray-700 space-y-2 list-disc ml-5">
              {t.items.map((it,j)=>(<li key={j}>{it}</li>))}
            </ul>
            <a className="btn-primary mt-6 inline-block w-full text-center" href={`https://wa.me/${wa}?text=${encodeURIComponent("Hi! I want the "+t.name+" package.")}`}>{t.cta}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
