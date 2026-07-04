import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Kontakt() {
  return (
    <div className="bg-[#F4EFF7] min-h-screen">
      <Header />

      <div className="pt-40 pb-24 px-6 flex justify-center">
        <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-12">

          {/* Nadpis */}
          <h1 className="text-5xl font-light text-center text-[#C49A8B] tracking-wide mb-12">
            Kontakt
          </h1>

          {/* Kontakt box */}
          <div className="space-y-10 text-lg text-gray-700 leading-relaxed">

            <div>
              <h2 className="text-2xl font-light text-[#C49A8B] mb-3">
                Adresa
              </h2>
              <p>Longevity Studio<br />Hlubočinka, Středočeský kraj</p>
            </div>

            <div>
              <h2 className="text-2xl font-light text-[#C49A8B] mb-3">
                Telefon
              </h2>
              <p className="text-xl font-medium">+420 000 000 000</p>
            </div>

            <div>
              <h2 className="text-2xl font-light text-[#C49A8B] mb-3">
                E‑mail
              </h2>
              <p className="text-xl font-medium">info@longevity.cz</p>
            </div>

            <div>
              <h2 className="text-2xl font-light text-[#C49A8B] mb-3">
                Otevírací doba
              </h2>
              <p>Pondělí – Pátek: 9:00 – 18:00<br />Sobota: dle domluvy</p>
            </div>

          </div>

          {/* Oddělovač */}
          <div className="my-14 border-t border-[#E5DFF0]"></div>

          {/* Formulář */}
          <h2 className="text-3xl font-light text-center text-[#C49A8B] mb-10">
            Napište mi
          </h2>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="Vaše jméno"
              className="w-full p-4 rounded-xl border border-[#E5DFF0] bg-[#FAF7FC] focus:outline-none focus:border-[#C49A8B]"
            />

            <input
              type="email"
              placeholder="Váš e‑mail"
              className="w-full p-4 rounded-xl border border-[#E5DFF0] bg-[#FAF7FC] focus:outline-none focus:border-[#C49A8B]"
            />

            <textarea
              placeholder="Vaše zpráva"
              rows="5"
              className="w-full p-4 rounded-xl border border-[#E5DFF0] bg-[#FAF7FC] focus:outline-none focus:border-[#C49A8B]"
            ></textarea>

            <button
              type="submit"
              className="w-full py-4 bg-[#C49A8B] text-white rounded-xl text-lg font-medium hover:bg-[#b68a7c] transition shadow-md"
            >
              Odeslat zprávu
            </button>
          </form>

        </div>
      </div>

      <Footer />
    </div>
  );
}
