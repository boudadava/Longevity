import React from "react";
import { 
  TbBeach,
  TbSunset2,
  TbBuildingEstate,
  TbSailboat2
} from "react-icons/tb";

export default function Activities() {
  return (
    <section className="py-20 bg-[#F7F5F0]">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl md:text-4xl font-bold text-[#0F2F3A] mb-12 text-center">
      Co u nás zažijete
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Aktivita 1 */}
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <TbBeach className="text-[#2C7DA0] text-5xl mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-3 text-[#0F2F3A]">Prémiové pláže</h3>
        <p className="text-gray-600">
          Křišťálově čisté moře, azurové pobřeží, elegantní zátoky a klidné místo pro relax.
        </p>
      </div>

      {/* Aktivita 2 */}
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <TbSunset2 className="text-[#2C7DA0] text-5xl mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-3 text-[#0F2F3A]">Večery s atmosférou</h3>
        <p className="text-gray-600">
          Sklenka vína, západ slunce a luxusní klid na terase.
        </p>
      </div>

      {/* Aktivita 3 */}
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <TbBuildingEstate className="text-[#2C7DA0] text-5xl mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-3 text-[#0F2F3A]">Stylové okolí</h3>
        <p className="text-gray-600">
          Malebné promenády, kavárny, příroda, jedinečná a příjemná středomořská atmosféra.
        </p>
      </div>

      {/* Aktivita 4 */}
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <TbSailboat2 className="text-[#2C7DA0] text-5xl mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-3 text-[#0F2F3A]">Mořské zážitky</h3>
        <p className="text-gray-600">
          Lodní výlety, ostrovy, šnorchlování, nafukovací hrady pro děti na mělčinách, na severu ostrova úchvatné rudé útesy s prohlídkovým okruhem a soukromé zátoky.
        </p>
      </div>

    </div>
  </div>
</section>

  );
}
