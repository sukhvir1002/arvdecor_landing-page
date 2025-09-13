
import Link from "next/link";
const cities=[
  {slug:"noida",name:"Noida"},{slug:"greater-noida",name:"Greater Noida"},{slug:"ghaziabad",name:"Ghaziabad"},
  {slug:"gurgaon",name:"Gurgaon"},{slug:"jaipur",name:"Jaipur"},{slug:"faridabad",name:"Faridabad"}
];
export const dynamic="force-static";
export default function CitiesPage(){
  return (<main className="section"><h1 className="text-2xl md:text-3xl font-semibold">Cities We Serve</h1><p className="text-gray-600 mt-2">Fast setup, premium balloon & theme decoration across NCR & Jaipur.</p><div className="grid md:grid-cols-3 gap-4 mt-6">{cities.map(c=>(<Link key={c.slug} href={`/city/${c.slug}`} className="card p-6 hover:brightness-105 transition"><h2 className="text-xl font-semibold">{c.name}</h2><p className="text-sm text-gray-600 mt-1">Explore packages & recent themes in {c.name}.</p></Link>))}</div></main>);
}
