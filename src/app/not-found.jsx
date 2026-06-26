
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute w-96 h-96 rounded-full bg-indigo-500 opacity-10 blur-3xl -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-72 h-72 rounded-full bg-pink-500 opacity-10 blur-3xl -bottom-16 -right-16 pointer-events-none" />

      {/* Badge */}
      <span className="inline-flex items-center gap-1 bg-indigo-100 text-indigo-600 text-xs font-medium px-4 py-1 rounded-full uppercase tracking-widest mb-8">
        ⚠ error 404
      </span>

      {/* 404 number */}
      <h1 className="text-[10rem] font-medium leading-none tracking-tighter text-gray-900">
        4<span className="text-indigo-500">0</span>4
      </h1>

      <h2 className="text-3xl font-medium mt-4 mb-3">পেজটা খুঁজে পাওয়া গেল না</h2>
      <p className="text-gray-500 max-w-sm mb-10 leading-relaxed">
        তুমি যে পেজটা খুঁজছ সেটা হয়তো সরিয়ে ফেলা হয়েছে বা কখনোই ছিল না।
      </p>

      {/* Buttons */}
      <div className="flex gap-3 flex-wrap justify-center mb-12">
        <Link href="/" className="flex items-center gap-2 bg-indigo-500 text-white px-6 py-3 rounded-xl font-medium hover:opacity-85 transition">
          🏠 হোমে যাও
        </Link>
        <Link href="/destinations" className="flex items-center gap-2 bg-gray-100 text-gray-800 px-6 py-3 rounded-xl font-medium border hover:bg-gray-200 transition">
          🗺 Destinations দেখো
        </Link>
      </div>

      {/* Quick links card */}
      <div className="bg-white border rounded-2xl p-8 w-full max-w-sm shadow-sm">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">দরকারি পেজ</p>
        <div className="flex flex-col gap-2">
          {[
            { href: "/", label: "Home", icon: "🏠" },
            { href: "/destinations", label: "Destinations", icon: "📍" },
            { href: "/my-bookings", label: "My Bookings", icon: "📅" },
            { href: "/login", label: "Login", icon: "🔑" },
          ].map((item) => (
            <Link key={item.href} href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg border hover:bg-gray-50 transition text-sm text-gray-800">
              <span>{item.icon}</span>
              {item.label}
              <span className="ml-auto text-gray-400">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}