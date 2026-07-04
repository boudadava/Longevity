import React from "react";
import { TbPhoneCall, TbMail, TbMapPin } from "react-icons/tb";

export default function Footer() {
  return (
    <footer className="bg-[#F4EFF7] text-[#1A1A1A] pt-16 pb-10 mt-20 border-t border-[#E5DFF0]">

      {/* OBSAH */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* LEVÁ SEKCE – O STUDIU */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-light text-[#C49A8B] mb-4">Longevity Studio</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Individuální péče, moderní přístup a klidné prostředí pro vaše zdraví a pohodu.
          </p>
        </div>

        {/* STŘED – KONTAKT */}
        <div className="text-center">
          <h3 className="text-xl font-light text-[#C49A8B] mb-4">Kontakt</h3>

          <p className="flex items-center justify-center gap-3 mb-2 text-gray-700">
            <TbPhoneCall className="text-xl" /> +420 000 000 000
          </p>

          <p className="flex items-center justify-center gap-3 mb-2 text-gray-700">
            <TbMail className="text-xl" /> info@longevity.cz
          </p>

          <p className="flex items-center justify-center gap-3 text-gray-700">
            <TbMapPin className="text-xl" /> Hlubočinka, Středočeský kraj
          </p>
        </div>

        {/* PRAVÁ SEKCE – ODKAZY */}
        <div className="text-center md:text-right">
          <h3 className="text-xl font-light text-[#C49A8B] mb-4">Odkazy</h3>

          <a href="/" className="block text-gray-700 hover:text-[#C49A8B] text-sm mb-2">
            Domů
          </a>
          <a href="/kontakt" className="block text-gray-700 hover:text-[#C49A8B] text-sm mb-2">
            Kontakt
          </a>
        </div>

      </div>

      {/* SPODNÍ LIŠTA */}
      <div className="text-center text-gray-500 mt-12 text-sm">
        © {new Date().getFullYear()} Longevity Studio. Všechna práva vyhrazena.
      </div>

    </footer>
  );
}
