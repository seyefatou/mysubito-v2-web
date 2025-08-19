"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const vehicleTypes = [
  { name: "Berline", image: "/assets/images/berline.png" },
  { name: "Van / Minivan", image: "/assets/images/van.png" },
  { name: "SUV", image: "/assets/images/suv.png" },
  { name: "Minibus", image: "/assets/images/mini_bus.png" },
  { name: "Taxi standard", image: "/assets/images/taxi.png" },
];

export default function Vehicule() {
  return (
    <section className="bg-gray-200 min-h-screen py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Bloc 1 : Titre + Texte + Depuis 2016 */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mb-16">
          <div className="flex-1 max-w-2xl">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 leading-tight">
              Parcourez selon le type de véhicule
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Vous pouvez facilement parcourir et filtrer votre recherche par
              type de véhicule. Cette fonctionnalité vous permet de choisir
              entre berlines, vans, SUV ou autres options, selon vos
              préférences, le nombre de passagers et vos besoins spécifiques
              pour chaque trajet.
            </p>
          </div>

          <div className="text-center lg:text-right">
            <p
              className="font-serif text-4xl italic text-gray-600 mb-1"
              style={{ fontFamily: '"Dancing Script", cursive' }}
            >
              Depuis
            </p>
            <p className="text-7xl font-extrabold text-gray-300">2016</p>
          </div>
        </div>

        {/* Bloc 2 : Swiper */}
        <div className="w-full">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={5}
            slidesPerView={5}
            navigation
            pagination={{ clickable: true }}
            loop={true}
            breakpoints={{
              320: { slidesPerView: 1.5, spaceBetween: 10 },
              640: { slidesPerView: 2.5, spaceBetween: 10 },
              768: { slidesPerView: 3.5, spaceBetween: 7 },
              1024: { slidesPerView: 5, spaceBetween: 5 },
            }}
            className="!pb-12"
          >
            {vehicleTypes.map((vehicle, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-center">
                  <h3 className="font-semibold text-gray-700 text-lg mb-3">
                    {vehicle.name}
                  </h3>
                  <div className="w-[220px] h-[470px] relative">
                    <Image
                      src={vehicle.image}
                      alt={`Image de ${vehicle.name}`}
                      fill
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Styles personnalisés */}
      <style jsx global>{`
        .swiper-pagination-bullet {
          background-color: #a0aec0;
        }
        .swiper-pagination-bullet-active {
          background-color: #2d3748;
        }
        .swiper-button-next,
        .swiper-button-prev {
          color: #000; /* flèches noires */
          background-color: white;
          border-radius: 50%;
          width: 25px; /* plus petit */
          height: 25px; /* plus petit */
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 12px; /* icône plus petite */
          font-weight: bold;
        }
      `}</style>
    </section>
  );
}
