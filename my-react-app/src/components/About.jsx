export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

        {/* HLAVNÍ FOTO */}
        <div className="w-full h-[450px] rounded-2xl overflow-hidden shadow-lg">
          <img
            src="/images/about/onas.png"
            alt="Kosmetický salon Longevity"
            className="w-full h-full object-cover"
          />
        </div>

        {/* TEXT + MALÉ FOTKY */}
        <div>
          <h2 className="text-4xl font-light mb-8 tracking-wide text-[#C49A8B]">
            O nás
          </h2>

          <p className="text-gray-700 leading-relaxed text-lg mb-12">
            Longevity je místo, kde se snoubí profesionální péče, klid a harmonie.
            Vytváříme prostředí, ve kterém se každá žena může uvolnit, nadechnout
            a dopřát si chvíli jen pro sebe. Pracujeme s moderními kosmetickými
            technologiemi, kvalitními produkty a individuálním přístupem, díky
            kterému dokážeme podtrhnout přirozenou krásu a zdraví pleti.
            Naším cílem je, aby se každá klientka cítila výjimečně – nejen po
            ošetření, ale i během celé návštěvy.
          </p>

          {/* 3 MALÉ OBRÁZKY */}
          <div className="grid grid-cols-3 gap-6">

            <div className="text-center">
              <div className="w-full h-24 rounded-xl overflow-hidden mb-3 shadow-sm">
                <img
                  src="/images/about/natural.png"
                  alt="Přírodní péče"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-gray-600 text-sm">Přírodní péče</p>
            </div>

            <div className="text-center">
              <div className="w-full h-24 rounded-xl overflow-hidden mb-3 shadow-sm">
                <img
                  src="/images/about/technology.png"
                  alt="Moderní technologie"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-gray-600 text-sm">Moderní technologie</p>
            </div>

            <div className="text-center">
              <div className="w-full h-24 rounded-xl overflow-hidden mb-3 shadow-sm">
                <img
                  src="/images/about/individual.png"
                  alt="Individuální přístup"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-gray-600 text-sm">Individuální přístup</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
