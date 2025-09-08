"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

export default function TestimonialsAndDownload() {
  return (
    <div className="w-full px-4 sm:px-6 md:px-10 rounded-xl mt-0 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 md:gap-8 mx-auto">
        {/* Témoignages Swiper */}
        <div className="relative w-full flex max-w-3xl">
          <Swiper
            modules={[Autoplay, Pagination]}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            direction="horizontal"
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1.15,
                direction: "vertical",
              },
            }}
            className="w-full h-auto sm:h-28 md:h-32"
          >
            <SwiperSlide>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-lg">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-12 h-12 flex-shrink-0"
                  width={100}
                  height={100}
                />
                </div>
                <div className="flex flex-col sm:border-l-2 sm:pl-3 border-[#f24c74] flex-1 text-center sm:text-left">
                  <p className="italic text-gray-700 text-sm sm:text-base leading-relaxed">
                    &quot;Service excellent ! Chauffeur très professionnel et ponctuel. 
                    Le véhicule était propre et confortable. Je recommande vivement Subito pour tous vos déplacements.&quot;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 font-medium">
                    Awa Diop (Dakar, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-lg">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-12 h-12 flex-shrink-0"
                  width={100}
                  height={100}
                />
                </div>
                <div className="flex flex-col sm:border-l-2 sm:pl-3 border-[#f24c74] flex-1 text-center sm:text-left">
                  <p className="italic text-gray-700 text-sm sm:text-base leading-relaxed">
                    &quot;J'ai utilisé Subito pour aller à l'aéroport et j'ai été très satisfait. 
                    Réservation facile, prix correct et service impeccable. Merci pour la qualité de service !&quot;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 font-medium">
                    Mamadou Fall (Dakar, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-lg">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-12 h-12 flex-shrink-0"
                  width={100}
                  height={100}
                />
                </div>
                <div className="flex flex-col sm:border-l-2 sm:pl-3 border-[#f24c74] flex-1 text-center sm:text-left">
                  <p className="italic text-gray-700 text-sm sm:text-base leading-relaxed">
                    &quot;Service de qualité supérieure ! Chauffeur courtois et véhicule très propre. 
                    Ponctualité remarquable. Je ne prendrai plus que Subito pour mes déplacements.&quot;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 font-medium">
                    Fatou Bâ (Dakar, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-lg">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-12 h-12 flex-shrink-0"
                  width={100}
                  height={100}
                />
                </div>
                <div className="flex flex-col sm:border-l-2 sm:pl-3 border-[#f24c74] flex-1 text-center sm:text-left">
                  <p className="italic text-gray-700 text-sm sm:text-base leading-relaxed">
                    &quot;Excellente expérience avec Subito ! Réservation simple et rapide, 
                    chauffeur très agréable et professionnel. Prix très compétitifs. Je recommande !&quot;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 font-medium">
                    Ibrahima Ndiaye (Dakar, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-lg">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-12 h-12 flex-shrink-0"
                  width={100}
                  height={100}
                />
                </div>
                <div className="flex flex-col sm:border-l-2 sm:pl-3 border-[#f24c74] flex-1 text-center sm:text-left">
                  <p className="italic text-gray-700 text-sm sm:text-base leading-relaxed">
                    &quot;Service impeccable ! Chauffeur ponctuel, véhicule confortable et propre. 
                    Communication facile avec le service client. Une expérience très positive.&quot;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 font-medium">
                    Aminata Sow (Dakar, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}