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
        {/* Boutons App Store et Google Play */}
        {/* <div className="flex gap-4 w-full md:w-auto justify-center md:justify-end">
          <motion.a
            whileTap={{ scale: 0.95, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300 }}
            href="#"
          >
            <img
              src="/assets/images/google_app1.png"
              alt="Google Play"
              className="h-14 hover:opacity-80 transition duration-300"
            />
          </motion.a>
        </div> */}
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
                <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-16 h-8 sm:w-20 sm:h-10 md:w-24 md:h-12 flex-shrink-0"
                  width={100}
                  height={100}
                />
                <div className="flex flex-col sm:border-l-2 sm:pl-3 border-[#f24c74] flex-1 text-center sm:text-left">
                  <p className="italic text-gray-700 text-sm sm:text-base leading-relaxed">
                    &quot;J&apos;ai réservé un transfert de Dakar à Saint-Louis,
                    tout s&apos;est déroulé parfaitement. Véhicule confortable,
                    chauffeur ponctuel et très professionnel.&quot;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 font-medium">
                    Mme Ava Ndiaye (Dakar, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-lg">
                <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-16 h-8 sm:w-20 sm:h-10 md:w-24 md:h-12 flex-shrink-0"
                  width={100}
                  height={100}
                />
                <div className="flex flex-col sm:border-l-2 sm:pl-3 border-[#f24c74] flex-1 text-center sm:text-left">
                  <p className="italic text-gray-700 text-sm sm:text-base leading-relaxed">
                    &quot;J&apos;ai réservé un transfert de Dakar à Saint-Louis,
                    tout s&apos;est déroulé parfaitement. Véhicule confortable,
                    chauffeur ponctuel et très professionnel.&quot;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 font-medium">
                    Mme Ava Ndiaye (Dakar, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>

            {/* Ajouter d'autres témoignages ici */}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
