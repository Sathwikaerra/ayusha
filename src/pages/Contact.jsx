export default function Contact() {
  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
      <p>Address: 123, Back to Roots Lane</p>
      <p className="mt-2">WhatsApp: <a href="https://wa.me/919xxxxxxxxx" className="text-green-600">+91 xxxxx</a></p>
      <p className="mt-2">Instagram: <a href="https://instagram.com" className="text-pink-500">@backtoroots</a></p>

      <div className="mt-6">
        {/* Google Maps iframe */}
        <iframe title="map" src="https://www.google.com/maps/embed?..." className="w-full h-64 border-0 rounded"></iframe>
      </div>
    </div>
  );
}
