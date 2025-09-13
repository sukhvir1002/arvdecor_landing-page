
import Link from "next/link";
export default function Breadcrumbs({ items }:{ items:{ label:string; href?:string }[] }){
  return (
    <nav className="container text-sm text-gray-600 mt-4" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it,i)=>(
          <li key={i} className="flex items-center gap-2">
            {it.href ? <Link className="underline" href={it.href}>{it.label}</Link> : <span>{it.label}</span>}
            {i<items.length-1 && <span className="opacity-50">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
