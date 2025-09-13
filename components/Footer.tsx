
export default function Footer(){
  return (
    <footer className="mt-16 border-t border-gray-100">
      <div className="container py-10 grid gap-8 md:grid-cols-4">
        <div>
          <h4 className="font-semibold">ARVDecor</h4>
          <p className="text-sm text-gray-600 mt-2">Celebrating every event with stunning balloon & theme décor.</p>
        </div>
        <div>
          <h5 className="text-sm font-semibold">Services</h5>
          <ul className="text-sm text-gray-600 mt-2 space-y-1">
            <li>Kids Birthday</li><li>Adult Birthday</li><li>Anniversary</li><li>Welcome Baby</li><li>Baby Shower</li><li>Office Decoration</li><li>Flower Themes</li><li>Romantic Themes</li>
          </ul>
        </div>
        <div>
          <h5 className="text-sm font-semibold">Contact</h5>
          <p className="text-sm text-gray-600 mt-2">Phone: <a className="underline" href={`tel:${process.env.NEXT_PUBLIC_PHONE||""}`}>{process.env.NEXT_PUBLIC_PHONE||""}</a></p>
          <p className="text-sm text-gray-600">WhatsApp: {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||""}</p>
        </div>
        <div>
          <h5 className="text-sm font-semibold">Cities</h5>
          <ul className="text-sm text-gray-600 mt-2 space-y-1">
            <li><a className="underline" href="/city/noida">Noida</a></li>
            <li><a className="underline" href="/city/greater-noida">Greater Noida</a></li>
            <li><a className="underline" href="/city/ghaziabad">Ghaziabad</a></li>
            <li><a className="underline" href="/city/gurgaon">Gurgaon</a></li>
            <li><a className="underline" href="/city/jaipur">Jaipur</a></li>
            <li><a className="underline" href="/city/faridabad">Faridabad</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 pb-8">© {new Date().getFullYear()} ARVDecor</div>
    </footer>
  );
}
