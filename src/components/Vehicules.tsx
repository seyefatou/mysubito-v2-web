'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const vehicleTypes = [
  { name: 'Berline', image: '/assets/images/berline.png', seats: 4, luggage: '2 petits' }, 
  { name: 'Van / Minivan', image: '/assets/images/van.png', seats: 7, luggage: '3 grands' },
  { name: 'SUV', image: '/assets/images/suv.png', seats: 5, luggage: '2 grands + 1 petit' },
  { name: 'Minibus', image: '/assets/images/mini_bus.png', seats: 15, luggage: '8 grands' },
  { name: 'Taxi standard', image: '/assets/images/taxi.png', seats: 4, luggage: '2 petits' },
];

export default function Vehicule() {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-14">
        
        {/* Bloc 1 : Titre + Texte */}
        <div className="flex flex-col items-center text-center max-w-2xl">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Parcourez nos types de véhicules
          </h2>
          <p className="text-gray-600">
            Choisissez le véhicule adapté à vos besoins : confort, espace ou capacité. 
            Nos options variées couvrent vos trajets professionnels, touristiques ou aéroportuaires.
          </p>
        </div>

        {/* Bloc 2 : Swiper */}
        <div className="w-full">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={4}
            navigation
            pagination={{ clickable: true }}
            loop={true}
            breakpoints={{
              320: { slidesPerView: 1.2, spaceBetween: 12 },
              640: { slidesPerView: 2, spaceBetween: 14 },
              768: { slidesPerView: 2.5, spaceBetween: 18 },
              1024: { slidesPerView: 4, spaceBetween: 5 },
            }}
            className="!pb-14"
          >
            {vehicleTypes.map((vehicle, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-5 flex flex-col h-full">
                  
                  {/* Image bien visible */}
                  <div className="relative w-full h-40 mb-4">
                    <Image
                        src={vehicle.image}
                        alt={`Image de ${vehicle.name}`}
                        fill
                        className="object-cover rounded-lg" // <-- cover au lieu de contain
                      />
                  </div>

                  {/* Nom véhicule */}
                  <h3 className="text-lg font-semibold text-gray-800 text-center mb-3">
                    {vehicle.name}
                  </h3>

                  {/* Infos en ligne */}
                  <div className="flex justify-around text-sm text-gray-600 mb-5">
                    <div className="flex items-center gap-1">
                      <span>🚘</span>
                      <span>{vehicle.seats} places</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>🧳</span>
                      <span>{vehicle.luggage}</span>
                    </div>
                  </div>

                  {/* Bouton réserver */}
                  <button className="mt-auto  bg-gradient-to-r from-[#f24c74] to-[#f67773] hover:bg-[#d83b60] text-white font-medium py-2 rounded-full transition">
                    Réserver
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Styles personnalisés Swiper */}
      <style jsx global>{`
        .swiper-pagination-bullet {
          background-color: #d1d5db;
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          background-color: #f24c74;
          width: 10px;
          height: 10px;
        }
        .swiper-button-next,
        .swiper-button-prev {
          color: #f24c74;
          background-color: white;
          border-radius: 50%;
          width: 38px;
          height: 38px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        }
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 16px;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
}
