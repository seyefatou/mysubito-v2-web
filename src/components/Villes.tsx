"use client";

import { Icon } from "@iconify/react/dist/iconify.js";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

const villes = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=400&h=300&fit=crop",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=400&h=300&fit=crop",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?w=400&h=300&fit=crop",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73c2e?w=400&h=300&fit=crop",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
];

export default function Villes() {
  const [currentIndex, setCurrentIndex] = useState(2);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % villes.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % villes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + villes.length) % villes.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const getVisibleSlides = () => {
    const slides = [];
    for (let i = -2; i <= 2; i++) {
      const index = (currentIndex + i + villes.length) % villes.length;
      slides.push({
        ville: villes[index],
        position: i,
        index: index,
      });
    }
    return slides;
  };

  const getSlideStyle = (position: number) => {
    const baseTransform = position * 350; // Réduit de 400 à 350 pour un espacement modéré

    if (position === 0) {
      // Slide central
      return {
        transform: `translateX(${baseTransform}px) scale(1)`,
        zIndex: 3,
        filter: "blur(0px)",
        opacity: 1,
      };
    } else if (Math.abs(position) === 1) {
      // Slides adjacents
      return {
        transform: `translateX(${baseTransform}px) scale(0.95)`, // Légèrement plus petit
        zIndex: 2,
        filter: "blur(0px)",
        opacity: 0.95,
      };
    } else {
      // Slides éloignés (plus petits et flous)
      return {
        transform: `translateX(${baseTransform}px) scale(0.75)`, // Plus petit
        zIndex: 1,
        filter: "blur(2px)",
        opacity: 0.6,
      };
    }
  };

  return (
    <section className="bg-[#F0EFEF] ">
      {/* Titre & description */}
      <div className="text-center max-w-3xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="rounded-full flex items-center justify-center">
            <Icon
              icon="mdi:airport-shuttle"
              className="text-[#F24B74] w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14"
            />
          </div>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
          Villes disponibles pour vos transferts
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed px-2 sm:px-0">
          Nous vous proposons des transferts confortables et sécurisés vers
          plusieurs villes. Que ce soit pour un déplacement professionnel, un
          voyage touristique ou un transfert aéroportuaire, choisissez la ville
          qui correspond à votre besoin et profitez d&apos;un service fiable,
          ponctuel et adapté à vos exigences.
        </p>
      </div>

      {/* Carrousel avec effet de profondeur */}
      <div
        className="relative h-64 sm:h-80 md:h-96 overflow-hidden px-4 sm:px-6"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Container des slides */}
        <div className="absolute inset-0 flex items-center gap-3 sm:gap-4 md:gap-6 justify-center">
          {getVisibleSlides().map(({ ville, position, index }) => (
            <div
              key={`${ville.id}-${index}`}
              className="absolute w-64 sm:w-72 md:w-80 transition-all duration-700 ease-out cursor-pointer"
              style={getSlideStyle(position)}
              onClick={() => goToSlide(index)}
            >
              <div
                className="w-full h-full rounded-3xl shadow-xl overflow-hidden"
                style={{
                  backgroundImage: `url('${ville.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="relative h-48 sm:h-56 md:h-64">
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-white/90 text-gray-800 text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full shadow font-semibold flex items-center gap-1">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                    {ville.note}
                  </div>
                  <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                    <button className="w-8 h-8 sm:w-10 sm:h-10 bg-white/80 hover:bg-white text-[#F24B74] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 text-sm sm:text-base">
                      ♥
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between px-3 sm:px-4 py-1 shadow-2xl rounded-t-4xl border rounded-b-2xl bg-gray-300 border-gray-300">
                  <div className="px-2 sm:px-4">
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800">
                      {ville.titre}
                    </h3>
                    <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600">
                      <span className="font-medium flex items-center gap-1">
                        <Icon
                          icon="game-icons:path-distance"
                          className="w-3 h-3 sm:w-4 sm:h-4"
                        />
                        {ville.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon
                          icon="ant-design:field-time-outlined"
                          className="w-3 h-3 sm:w-4 sm:h-4"
                        />
                        {ville.duree}
                      </span>
                    </div>
                  </div>
                  <button className="bg-[#F24B74] hover:bg-[#d13d63] text-white w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-md transition-all duration-300 hover:scale-110 text-sm sm:text-base">
                    →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section inférieure */}
      <div className="bg-black text-white py-8 sm:py-12 md:py-16 mt-6 sm:mt-8 md:mt-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 text-center px-4 sm:px-6">
          <div>
            <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
              Voyagez partout
            </h4>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Des trajets locaux aux grandes destinations internationales,
              découvrez toutes les villes que nous desservons à travers le
              Sénégal et le monde.
            </p>
          </div>
          <div>
            <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
              Des trajets pour chaque destination
            </h4>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Que ce soit pour un déplacement local ou un voyage à
              l&apos;international, trouvez facilement les villes que nous
              desservons avec fiabilité et confort.
            </p>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
              Explorez toutes nos liaisons
            </h4>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Du Sénégal aux quatre coins du monde, profitez de notre réseau de
              transferts pour voyager sereinement d&apos;une ville à
              l&apos;autre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
