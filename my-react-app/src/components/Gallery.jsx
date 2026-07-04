import { useState, useEffect } from "react";
import Header from "../components/Header";

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);

  // AUTOMATICKÉ NAČÍTÁNÍ FOTEK ZE SRC/IMAGES
  useEffect(() => {
    const images = import.meta.glob("/src/images/*.{jpg,jpeg,png,JPG,JPEG}", {
      eager: true,
    });

    const paths = Object.values(images).map((img) => img.default);
    setPhotos(paths);
  }, []);

  const nextPhoto = () => {
    setSelectedIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? photos.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (selectedIndex === null) return;

      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "Escape") setSelectedIndex(null);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, photos.length]);

  return (
    <>
      <Header />

      <section id="services" className="py-24 bg-[#F4EFF7]">
        <div className="max-w-6xl mx-auto px-4">

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {photos.map((src, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
                onClick={() => setSelectedIndex(index)}
              >
                <img
                  src={src}
                  alt={`Foto ${index + 1}`}
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          {/* LIGHTBOX */}
          {selectedIndex !== null && (
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
              onClick={() => setSelectedIndex(null)}
            >
              <div
                className="relative animate-[fadeZoom_0.3s_ease]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* SWIPE OVLÁDÁNÍ */}
                <img
                  src={photos[selectedIndex]}
                  className="max-w-[90vw] max-h-[90vh] rounded-xl shadow-2xl"
                  onTouchStart={(e) => (window.touchStartX = e.changedTouches[0].clientX)}
                  onTouchEnd={(e) => {
                    const endX = e.changedTouches[0].clientX;
                    const diff = endX - window.touchStartX;

                    if (diff > 50) prevPhoto();     // swipe doprava
                    if (diff < -50) nextPhoto();    // swipe doleva
                  }}
                />

                {/* ŠIPKY */}
                <button
                  onClick={prevPhoto}
                  className="absolute left-[-60px] top-1/2 -translate-y-1/2 text-white text-5xl font-light hover:scale-110 transition"
                >
                  ‹
                </button>

                <button
                  onClick={nextPhoto}
                  className="absolute right-[-60px] top-1/2 -translate-y-1/2 text-white text-5xl font-light hover:scale-110 transition"
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
