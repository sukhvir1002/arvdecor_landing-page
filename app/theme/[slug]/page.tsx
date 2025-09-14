import data from "@/data/themes.json";
import ThemeGallery from "@/components/ThemeGallery";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const FALLBACK_IMG = "/placeholder.jpg";

function findTheme(slug: string) {
  const cats = (data as any).categories || [];
  for (const c of cats) {
    const t = c.themes.find((th: any) => th.slug === slug);
    if (t) return { theme: t, cat: c };
  }
  return { theme: null, cat: null };
}

export default function ThemePage({ params }: { params: { slug: string } }) {
  const { theme, cat } = findTheme(params.slug);
  if (!theme) return <div className="p-10 text-center">Theme not found.</div>;

  const images = (theme.images?.length ? theme.images : [FALLBACK_IMG]);
  const included = (theme as any).whatsIncluded || [
    "Backdrop with premium balloons",
    "Cake table styling + props",
    "On-time setup & teardown"
  ];
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "0000000000";
  const msg = encodeURIComponent(`Hi! I'm interested in the "${theme.name}" theme. Please share pricing & availability.`);

  return (
    <main className="section">
      <div className="grid md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2">
          <ThemeGallery images={images} name={theme.name} />
        </div>

        {/* Sticky info rail on desktop */}
        <aside className="md:col-span-1 card p-6 md:sticky md:top-20">
          <h1 className="text-2xl md:text-3xl font-semibold">{theme.name}</h1>
          <p className="text-gray-600 mt-2">{theme.shortDesc || "Premium décor package, customizable to your event."}</p>
          <p className="mt-2 font-medium">{theme.priceFrom ? `Starting at ₹${theme.priceFrom}` : "Contact for pricing"}</p>

          <a href={`https://wa.me/${wa}?text=${msg}`} className="btn-primary mt-4 inline-block w-full">
            WhatsApp to Book
          </a>

          <h2 className="text-lg font-semibold mt-6">What’s included</h2>
          <ul className="list-disc ml-6 mt-2 text-sm text-gray-700 space-y-1">
            {included.map((it: string, i: number) => <li key={i}>{it}</li>)}
          </ul>
        </aside>
      </div>

      {/* Related */}
      {cat && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">More in {cat.title}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {cat.themes
              .filter((t: any) => t.slug !== theme.slug)
              .slice(0, 8)
              .map((t: any) => (
                <a key={t.slug} href={`/theme/${t.slug}`} className="block card overflow-hidden">
                  <img src={t.images?.[0] || FALLBACK_IMG} alt={t.name} className="h-40 w-full object-cover" />
                  <div className="p-2 font-medium text-sm">{t.name}</div>
                </a>
              ))}
          </div>
        </section>
      )}
    </main>
  );
}
