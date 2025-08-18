"use client";

import React from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";

// Import des styles Swiper
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Icône avion
const AirplaneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 flex-shrink-0 text-white"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3z" />
  </svg>
);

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
    titre: "DAKAR - TAMBACOUNDA",
    note: 4.85,
    distance: "462 km",
    duree: "7H",
  },
  {
    id: 3,
    image: "/assets/images/AIBD.jpg",
    titre: "DAKAR - ZIGUINCHOR",
    note: 4.91,
    distance: "450 km",
    duree: "6H30",
  },
  {
    id: 4,
    image: "/assets/images/saint_louis.png",
    titre: "DAKAR - KAOLACK",
    note: 4.88,
    distance: "192 km",
    duree: "3H",
  },
  {
    id: 5,
    image: "/assets/images/mosquee.jpg",
    titre: "DAKAR - TOUBA",
    note: 4.95,
    distance: "194 km",
    duree: "3H30",
  },
  {
    id: 6,
    image: "/assets/images/monument.jpg",
    titre: "DAKAR - THIÈS",
    note: 4.90,
    distance: "70 km",
    duree: "1H30",
  },
  {
    id: 7,
    image: "/assets/images/desert.jpg",
    titre: "DAKAR - MBOUR",
    note: 4.87,
    distance: "80 km",
    duree: "1H45",
  },
  {
    id: 8,
    image: "/assets/images/AIBD.jpg",
    titre: "DAKAR - RICHARD TOLL",
    note: 4.82,
    distance: "350 km",
    duree: "5H30",
  },
];

export default function VillesDispo() {
  // Couleur des vagues (le fond autour)
  const surroundingColor = "#FFFFFF";

  return (
    <div className="relative w-full bg-gradient-to-r from-[#f24c74] to-[#f67773]">
      <style jsx global>{`
        .villes-swiper {
          padding: 0 60px;
        }
        
        .villes-swiper .swiper-wrapper {
          transition-timing-function: linear;
        }
        
        .villes-swiper .swiper-slide {
          transition: all 0.3s ease;
          opacity: 0.6;
          transform: scale(0.85);
        }
        
        .villes-swiper .swiper-slide-active {
          opacity: 1;
          transform: scale(1);
        }
        
        .villes-swiper .swiper-slide-prev,
        .villes-swiper .swiper-slide-next {
          opacity: 0.8;
          transform: scale(0.9);
        }
        
        .villes-swiper .swiper-button-prev,
        .villes-swiper .swiper-button-next {
          color: #f24c74;
          background: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        
        .villes-swiper .swiper-button-prev:after,
        .villes-swiper .swiper-button-next:after {
          font-size: 20px;
          font-weight: bold;
        }
        
        .villes-swiper .swiper-button-prev {
          left: 0;
        }
        
        .villes-swiper .swiper-button-next {
          right: 0;
        }
        
        @media (max-width: 768px) {
          .villes-swiper {
            padding: 0 40px;
          }
          
          .villes-swiper .swiper-button-prev,
          .villes-swiper .swiper-button-next {
            width: 40px;
            height: 40px;
          }
          
          .villes-swiper .swiper-button-prev:after,
          .villes-swiper .swiper-button-next:after {
            font-size: 16px;
          }
        }
      `}</style>

      {/* Vague en haut */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[40px] w-full md:h-[60px]"
        >
          <path
            d="M0,80 L200,80 C260,80 280,70 300,50 C320,30 330,20 350,20 L1090,20 C1110,20 1120,30 1140,50 C1160,70 1180,80 1240,80 L1440,80 L1440,0 L0,0 Z"
            fill={surroundingColor}
          ></path>
        </svg>
      </div>

      {/* Contenu */}
      <div className="relative z-9 px-6 py-24 text-center text-white md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 flex items-center justify-center gap-x-3 md:gap-x-4">
            <AirplaneIcon />
            <h2 className="text-2xl font-bold md:text-4xl">
              Villes disponibles pour vos transferts
            </h2>
          </div>
          <p className="mx-auto max-w-2xl text-base md:text-lg">
            Nous vous proposons des transferts confortables et sécurisés vers
            plusieurs villes. Que ce soit pour un déplacement professionnel, un
            voyage touristique ou un transfert aéroportuaire, choisissez la
            ville qui correspond à votre besoin et profitez d&apos;un service fiable,
            ponctuel et adapté à vos exigences.
          </p>
        </div>
      </div>
      
      {/* Section Swiper avec espace en bas */}
      <div className="relative mt-1 pb-20">
        {/* Conteneur principal */}
        <div className="relative">
          {/* Zone des cartes (4/5 de la largeur) */}
          <div className="w-full mx-auto">
            <Swiper
              className="villes-swiper"
              modules={[Autoplay, Pagination, Navigation]}
              centeredSlides={true}
              loop={true}
              watchSlidesProgress={true}
              simulateTouch={true}
              grabCursor={true}
              allowSlideNext={true}
              allowSlidePrev={true}
              autoplay={{ 
                delay: 2500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
                stopOnLastSlide: false,
                reverseDirection: false
              }}
              navigation={true}
              spaceBetween={30}
              slidesPerView={3}
              speed={800}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                640: { 
                  slidesPerView: 3,
                  spaceBetween: 20,

                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 25,
                },
                1024: { 
                  slidesPerView: 5,
                  spaceBetween: 20,
                },
                1440: {
                  slidesPerView: 5,
                  spaceBetween: 30,
                }
              }}
            >
              {villes.map((ville) => (
                <SwiperSlide key={ville.id}>
                  <div className="transition-all duration-300 bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl">
                    <div className="relative h-48 w-full">
                      <Image
                        src={ville.image}
                        alt={ville.titre}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-sm px-3 py-1 rounded-full shadow font-semibold flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        {ville.note}
                      </div>
                      <div className="absolute top-3 right-3">
                        <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="p-4 bg-white">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        {ville.titre}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {ville.distance}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {ville.duree}
                        </span>
                        <button className="bg-[#f24c74] text-white px-4 py-1.5 rounded-full text-sm shadow hover:bg-[#e73c66] transition flex items-center gap-1">
                          <span>Voir</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
      
      {/* Vague en bas - symétrie de celle du haut */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[40px] w-full md:h-[60px]"
        >
          <path
            d="M0,40 L200,40 C260,40 280,50 300,70 C320,90 330,100 350,100 L1090,100 C1110,100 1120,90 1140,70 C1160,50 1180,40 1240,40 L1440,40 L1440,120 L0,120 Z"
            fill={surroundingColor}
          ></path>
        </svg>
      </div>
    </div>
  );
}