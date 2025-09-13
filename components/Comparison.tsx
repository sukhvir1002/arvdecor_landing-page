
export default function Comparison(){
  const features=[
    { f: "Backdrop + balloons", b: true, p: true, pr: true },
    { f: "Premium balloons", b: false, p: true, pr: true },
    { f: "Props & cake table", b: true, p: true, pr: true },
    { f: "Entrance decor", b: false, p: false, pr: true },
    { f: "Neon text", b: false, p: true, pr: true },
    { f: "On-site stylist", b: false, p: false, pr: true }
  ];
  return (<section className="section"><div className="text-center max-w-2xl mx-auto"><h2 className="text-2xl md:text-3xl font-semibold">What’s Included</h2><p className="text-gray-600 mt-2">Compare packages at a glance.</p></div><div className="mt-6 overflow-x-auto"><table className="min-w-[720px] w-full text-sm card"><thead><tr className="text-left"><th className="p-4">Feature</th><th className="p-4">Budget</th><th className="p-4">Popular</th><th className="p-4">Premium</th></tr></thead><tbody>{features.map((r,i)=>(<tr key={i} className="border-t"><td className="p-4">{r.f}</td><td className="p-4">{r.b ? "✓" : "—"}</td><td className="p-4">{r.p ? "✓" : "—"}</td><td className="p-4">{r.pr ? "✓" : "—"}</td></tr>))}</tbody></table></div></section>);
}
