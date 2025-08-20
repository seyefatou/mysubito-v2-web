"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import Image from "next/image";

export default function TestimonialsAndDownload() {
  return (
    <div className="w-fullpx-6 py-10 rounded-xl mt-0 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-7xl mx-auto">
        {/* Témoignages Swiper */}
        <div className="relative w-full md:w-1/2">
          <Swiper
            modules={[Autoplay, Pagination]}
            loop={true}
            autoplay={{ delay: 4000 }}
            // pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1.15} // affiche un peu du slide suivant
            className="w-full"
          >
            <SwiperSlide>
              <div className="flex items-start gap-1  p-3">
                <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-30 h-15"
                  width={100}
                  height={100}
                />
                <div className="flex flex-col border-l-2 pl-2 border-[#f24c74] ">
                  <p className="italic text-gray-700">
                    &quot;J&apos;ai réservé un transfert de Dakar à Saint-Louis,
                    tout s&apos;est déroulé parfaitement. Véhicule confortable,
                    chauffeur ponctuel et très professionnel.&quot;
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    Mme Ava Ndiaye (Dakar, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex items-start gap-1  p-3">
                <Image
                  src="/assets/logo/logo_subito.png"
                  alt="Logo"
                  className="w-30 h-15 "
                  width={100}
                  height={100}
                />
                <div className="flex flex-col border-l-2 pl-4 border-[#f24c74] ">
                  <p className="italic text-gray-700">
                    &quot;J&apos;ai réservé un transfert de Thies à Saint-Louis,
                    tout s&apos;est déroulé parfaitement. Véhicule confortable,
                    chauffeur ponctuel et très professionnel.&quot;
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    M. Ali Sow (Thiès, Sénégal)
                  </p>
                </div>
              </div>
            </SwiperSlide>

            {/* Ajouter d'autres témoignages ici */}
          </Swiper>
          {/* <div className="absolute bottom-0 left-0 px-4 pb-2 z-10 swiper-pagination text-right" /> */}
        </div>

        {/* Boutons App Store et Google Play */}
        <div className="flex gap-4 w-full md:w-auto justify-center md:justify-end">
          <motion.a
            whileTap={{ scale: 0.95, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300 }}
            href="#"
          >
            <Image
              src="/assets/images/google_app1.png"
              alt="Google Play"
              className="h-14 hover:opacity-80 transition duration-300"
              width={100}
              height={100}
              priority
              unoptimized
            />
          </motion.a>
        </div>
      </div>
    </div>
  );
}
