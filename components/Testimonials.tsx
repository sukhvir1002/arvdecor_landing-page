
export default function Testimonials(){
  const items=[
    {name:"Shruti",text:"Absolutely loved the décor! Team was on time and the setup looked premium.",rating:5},
    {name:"Rahul",text:"Booked for my parents' anniversary—great value and elegant design.",rating:5},
    {name:"Nisha",text:"Baby shower backdrop was gorgeous and matched the theme perfectly.",rating:4.5},
  ];
  return (<section className="section"><div className="text-center max-w-2xl mx-auto"><h2 className="text-2xl md:text-3xl font-semibold">Loved by Families & Corporates</h2><p className="text-gray-600 mt-2">Real feedback from recent events.</p></div><div className="grid md:grid-cols-3 gap-4 mt-8">{items.map((t,i)=>(<div key={i} className="card p-6"><div className="flex items-center gap-2"><span className="badge">★ {t.rating}</span><span className="text-sm text-gray-600">{t.name}</span></div><p className="mt-3 text-gray-700">{t.text}</p></div>))}</div></section>);
}
