import React from "react";
import { 
  TbShieldCheck, 
  TbHomeCheck, 
  TbToolsKitchen2, 
  TbPhoneCall 
} from "react-icons/tb";

export default function GuestsInfo() {
  return (
    <section className="py-20 bg-[#F7F5F0]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F2F3A] mb-12 text-center">
          Informace pro hosty
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Bezpečný pobyt */}
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <TbShieldCheck className="text-[#2C7DA0] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-[#0F2F3A]">Bezpečný a klidný pobyt</h3>
            <p className="text-gray-600">
              Soukromé apartmány v tiché části města, bezpečné okolí a pohodová atmosféra pro rodiny i páry. Slepá privátní ulice plná zeleně, bez provozu, přesto velmi blízko moře, centra i veškerých služeb
            </p>
          </div>

          {/* Komfortní vybavení */}
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <TbHomeCheck className="text-[#2C7DA0] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-[#0F2F3A]">Komfortní vybavení</h3>
            <p className="text-gray-600">
              Moderní interiér, klimatizace, rychlé Wi‑Fi a plně vybavená kuchyň pro bezstarostnou dovolenou.
            </p>
          </div>

          {/* Stravování */}
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <TbToolsKitchen2 className="text-[#2C7DA0] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-[#0F2F3A]">Stravování v okolí</h3>
            <p className="text-gray-600">
              Restaurace, kavárny i obchody v docházkové vzdálenosti - blízká nová rybárna a mesnica s čerstvými produkty. Možnost vaření i ochutnávání místní kuchyně.
            </p>
          </div>

          {/* Kontakt a podpora */}
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <TbPhoneCall className="text-[#2C7DA0] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-[#0F2F3A]">Kontakt a podpora</h3>
            <p className="text-gray-600">
              Jsme vám k dispozici během celého pobytu — poradíme s výlety, plážemi i doporučeními v okolí.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
