"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const villes = [
  {
    id: 1,
    image: "/assets/images/monument.jpg",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 2,
    image: "/assets/images/desert.jpg",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 3,
    image: "/assets/images/AIBD.jpg",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 4,
    image: "/assets/images/saint_louis.png",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
  {
    id: 5,
    image: "/assets/images/mosquee.jpg",
    titre: "DAKAR - SAINT-LOUIS",
    note: 4.93,
    distance: "315 km",
    duree: "5H",
  },
];

export default function Villes() {
  return (
    <section className="bg-[#fefefe] py-16">
      {/* Titre & description */}
      <div className="text-center max-w-3xl mx-auto px-4">
        <div className="flex justify-center items-center gap-2 mb-4">
          <Image
            src="/assets/icons/car.png"
            alt="icone"
            width={24}
            height={24}
            className="bg-[#f24c74] text-white p-1 rounded-full"
          />
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
          Villes disponibles pour vos transferts
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Nous vous proposons des transferts confortables et sécurisés vers plusieurs villes.
          Que ce soit pour un déplacement professionnel, un voyage touristique ou un transfert
          aéroportuaire, choisissez la ville qui correspond à votre besoin et profitez d’un
          service fiable, ponctuel et adapté à vos exigences.
        </p>
      </div>

      {/* Swiper */}
      <div className="relative mt-12 px-14">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          loop
          autoplay={{ delay: 4000 }}
          navigation
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
         }}
        >
          {villes.map((ville) => (
            <SwiperSlide key={ville.id}>
              <div className="transition-transform duration-300  rounded-4xl shadow-md overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image
                    src={ville.image}
                    alt={ville.titre}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-gray-300 text-white text-sm px-3 py-1 rounded-full shadow font-semibold flex items-center gap-1">
                    {ville.note}
                  </div>
                  <div className="absolute top-2 right-2">
                    <button className=" text-white p-3 rounded-full ">
                      ♥
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-full border-1 ">
                  <h3 className="text-md font-semibold text-gray-800">
                    {ville.titre}
                  </h3>
                  <div className="flex items-center justify-between mt-3 text-sm text-gray-600">
                    <span>{ville.distance}</span>
                    <span>🕒 {ville.duree}</span>
                    <button className="bg-[#f24c74] text-white px-2 py-1 rounded-full text-sm shadow hover:bg-[#e73c66] transition">
                      →
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Section inférieure */}
      <div className="bg-black text-white py-16 mt-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h4 className="text-lg font-semibold mb-2">Voyagez partout</h4>
            <p className="text-sm text-gray-300">
              Des trajets locaux aux grandes destinations internationales, découvrez toutes les villes
              que nous desservons à travers le Sénégal et le monde.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2">Des trajets pour chaque destination</h4>
            <p className="text-sm text-gray-300">
              Que ce soit pour un déplacement local ou un voyage à l’international, trouvez facilement
              les villes que nous desservons avec fiabilité et confort.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2">Explorez toutes nos liaisons</h4>
            <p className="text-sm text-gray-300">
              Du Sénégal aux quatre coins du monde, profitez de notre réseau de transferts pour voyager
              sereinement d’une ville à l’autre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
