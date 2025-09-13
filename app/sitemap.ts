
import { MetadataRoute } from "next";
import data from "@/data/themes.json";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const cats = (data as any).categories.map((c:any)=>({ url: `${base}/category/${c.id}`, lastModified: new Date() }));
  const themes = (data as any).categories.flatMap((c:any)=>c.themes.map((t:any)=>({ url: `${base}/theme/${t.slug}`, lastModified: new Date() })));
  const cityUrls = [
    { url: `${base}/city/noida`, lastModified: new Date() },
    { url: `${base}/city/greater-noida`, lastModified: new Date() },
    { url: `${base}/city/ghaziabad`, lastModified: new Date() },
    { url: `${base}/city/gurgaon`, lastModified: new Date() },
    { url: `${base}/city/jaipur`, lastModified: new Date() },
    { url: `${base}/city/faridabad`, lastModified: new Date() },
  ];
  return [{ url: base, lastModified: new Date() }, ...cityUrls, ...cats, ...themes];
}
