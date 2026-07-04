import { useState } from "react";

export default function Services() {
  const [open, setOpen] = useState(null);

  // HLAVNÍ SLUŽBY S FOTKAMI
  const main = [
        // ⭐ TVŮJ NOVÝ JEDINÝ BOX
    {
      id: "others",
      img: "/images/services/others.png", // můžeš dát jakoukoliv fotku
      title: "Nabídka služeb",
      text: "Kompletní nabídka procedur.",
      detail: `
Mikromasáž očního okolí  
Trvalá na řasy  
Barvení řas a obočí  
Líčení  
Líčení svatební  
Depilace lýtek  
Depilace celých nohou  
Depilace třísel  
Depilace rukou  
Depilace horního rtu  
Trhání obočí  
Maska na rty  
Zábal na ruce s maskou + ampule  
Anticelulitidní metoda  
Ošetření ultrazvukem
`
    },
    {
      id: "hahero",
      img: "/images/services/hahero.png",
      title: "HA HERO – Hydratace pro každý věk",
      text: "Intenzivní hydratace, vyplnění a anti‑age efekt.",
      detail: `
Hydratační ošetření se silným vyplňujícím a anti‑age efektem.
Pro všechny věkové skupiny a všechny typy pleti.

• Dodává hydrataci všem vrstvám pokožky  
• Zpomaluje proces stárnutí  
• Poskytuje úlevu a výživu dehydratované a suché pleti  
• Okamžitě zlepšuje komfort a pružnost pleti  
• Ideální pro unavenou, mdlou a vysušenou pleť
`
    },
    {
      id: "fillift",
      img: "/images/services/fillift.png",
      title: "FILLIFT – Remodelace tváře",
      text: "Lifting, vyhlazení a předefinování kontur obličeje.",
      detail: "FILLIFT aktivuje kolagen, remodeluje kontury a vyhlazuje pleť."
    },
    {
      id: "rvblab",
      img: "/images/services/rvblab.png",
      title: "RVB LAB – Anti‑age ošetření",
      text: "Echinacea, stříbro, zlato, platina.",
      detail: "Luxusní anti‑age péče s regeneračními účinky."
    },
    {
      id: "ultrazvuk",
      img: "/images/services/ultrazvuk.png",
      title: "Omlazující ultrazvuková kúra",
      text: "Hloubkové čištění a zapracování sér.",
      detail: "Ultrazvuk projasní pleť, vyhladí texturu a dodá svěžest."
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#F4EFF7]">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-light text-center mb-16 tracking-wide">
          Nabídka služeb
        </h2>

        {/* HLAVNÍ SLUŽBY + DOPLŇKOVÉ SLUŽBY */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {main.map(item => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col">
              <div className="h-48 w-full overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-light text-[#C49A8B] mb-3 tracking-wide">{item.title}</h3>
                <p className="text-gray-700 leading-relaxed mb-6">{item.text}</p>

                <button
                  onClick={() => setOpen(item)}
                  className="mt-auto px-6 py-2 text-sm font-medium text-white bg-[#C49A8B] rounded-full hover:bg-[#b68a7c] transition shadow-md"
                >
                  Zjistit více
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL */}
        {open && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-[9999]">
            <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-xl relative">
              <button
                onClick={() => setOpen(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>

              <h3 className="text-2xl font-light text-[#C49A8B] mb-4">
                {open.title}
              </h3>

              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {open.detail}
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
