import { useState } from "react";

export default function OtherServices() {
  const [open, setOpen] = useState(null);

  const items = [
    {
      id: 1,
      name: "Mikromasáž očního okolí",
      detail: "Jemná masážní technika zaměřená na oblast kolem očí. Pomáhá redukovat otoky, zlepšuje mikrocirkulaci a podporuje svěží vzhled očního okolí."
    },
    {
      id: 2,
      name: "Trvalá na řasy",
      detail: "Ošetření, které dodá řasám přirozené natočení a zvýraznění. Vhodné pro klientky, které chtějí opticky otevřít pohled bez každodenního líčení."
    },
    {
      id: 3,
      name: "Barvení řas a obočí",
      detail: "Zvýraznění přirozené barvy řas a obočí. Dodává výraznější pohled a sjednocuje tón obočí."
    },
    {
      id: 4,
      name: "Líčení",
      detail: "Profesionální denní nebo večerní líčení přizpůsobené typu pleti, stylu a příležitosti."
    },
    {
      id: 5,
      name: "Líčení svatební",
      detail: "Luxusní svatební líčení, které vydrží celý den. Jemné, elegantní a přirozené zvýraznění krásy nevěsty."
    },
    {
      id: 6,
      name: "Depilace lýtek",
      detail: "Šetrné odstranění chloupků na lýtkách pro hladkou pokožku bez podráždění."
    },
    {
      id: 7,
      name: "Depilace celých nohou",
      detail: "Kompletní depilace nohou pro dlouhodobě hladký efekt."
    },
    {
      id: 8,
      name: "Depilace třísel",
      detail: "Citlivé ošetření oblasti třísel s důrazem na komfort a hygienu."
    },
    {
      id: 9,
      name: "Depilace rukou",
      detail: "Odstranění chloupků na rukou pro hladký a upravený vzhled."
    },
    {
      id: 10,
      name: "Depilace horního rtu",
      detail: "Rychlé a šetrné odstranění jemných chloupků nad horním rtem."
    },
    {
      id: 11,
      name: "Trhání obočí",
      detail: "Úprava tvaru obočí pro harmonický a přirozený vzhled."
    },
    {
      id: 12,
      name: "Maska na rty",
      detail: "Hydratační a vyživující maska pro jemné, hladké a plné rty."
    },
    {
      id: 13,
      name: "Zábal na ruce s maskou + ampule",
      detail: "Luxusní péče o ruce s intenzivní regenerací, hydratací a výživou."
    },
    {
      id: 14,
      name: "Anticelulitidní metoda",
      detail: "Ošetření zaměřené na zlepšení struktury pokožky, podporu cirkulace a redukci celulitidy."
    },
    {
      id: 15,
      name: "Ošetření ultrazvukem",
      detail: "Hloubkové čištění a zapracování aktivních látek pomocí ultrazvuku. Pleť je po ošetření hladká, projasněná a revitalizovaná."
    }
  ];

  return (
    <section id="others" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-light text-center mb-12 tracking-wide text-[#C49A8B]">
          Další služby
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {items.map(item => (
            <div
              key={item.id}
              className="bg-[#F7F3EE] border border-[#E8D9CF] rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col"
            >
              <p className="text-gray-700 text-lg mb-4">{item.name}</p>

              <button
                onClick={() => setOpen(item.id)}
                className="mt-auto px-5 py-2 text-sm font-medium text-white bg-[#C49A8B] rounded-full hover:bg-[#b68a7c] transition shadow-md"
              >
                Zjistit více
              </button>
            </div>
          ))}
        </div>

        {/* MODAL */}
        {open && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-xl relative">
              <button
                onClick={() => setOpen(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>

              <h3 className="text-2xl font-light text-[#C49A8B] mb-4">
                {items.find(x => x.id === open).name}
              </h3>

              <p className="text-gray-700 leading-relaxed">
                {items.find(x => x.id === open).detail}
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
