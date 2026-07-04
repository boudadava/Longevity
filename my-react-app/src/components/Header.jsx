import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <a href="/" className="flex items-center gap-4">
          <img
            src="/logo.png"
            className="h-24 w-auto"
            alt="Longevity logo"
          />
        </a>

        {/* Desktop menu */}
        <nav className="hidden md:flex gap-6 text-gray-800 font-medium">
          <a href="/" className="hover:text-[#C49A8B]">Domů</a>
          <a href="/kontakt" className="hover:text-[#C49A8B]">Kontakt</a>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden bg-white/95 backdrop-blur-md px-6 py-4 flex flex-col gap-4 text-[#1A1A1A] shadow-lg">
          <a href="/" onClick={() => setOpen(false)} className="hover:text-[#C49A8B] transition">Domů</a>
          <a href="/kontakt" onClick={() => setOpen(false)} className="hover:text-[#C49A1A] transition">Kontakt</a>
        </nav>
      )}
    </header>
  );
}
