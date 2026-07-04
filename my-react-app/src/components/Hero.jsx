export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-[90vh] flex items-center justify-center"
    >
      {/* Obrázek nahoře */}
      <img
        src="/images/hero.png"
        alt="Longevity salon"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Jemný tmavý overlay pro lepší čitelnost textu */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* FIALOVÝ OVERLAY NA SPODKU – odstraní zelený pruh */}
      <div className="absolute bottom-0 w-full h-40 bg-[#F4EFF7]/90"></div>

      {/* Text */}
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-light tracking-wide drop-shadow-lg">
          Longevity – Kosmetický salon
        </h1>

        <p className="mt-4 text-lg md:text-xl drop-shadow-md">
          Krása, péče a harmonie v každém doteku
        </p>

        <a
          href="/kontakt"
          className="mt-8 inline-block px-10 py-4 bg-[#C49A8B] text-white rounded-full 
                     hover:bg-[#b68a7c] transition shadow-lg"
        >
          Rezervovat termín
        </a>
      </div>
    </section>
  );
}
