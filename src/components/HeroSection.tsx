"use client";

import React from "react";
import Header from "./Header";
import BookingForm from "./BookingForm";
import TestimonialsAndDownload from "./TestimonialsAndDownload";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen  bg-cover  bg-no-repeat bg-right-top  mt-auto"
      style={{
        backgroundImage: "url('/assets/images/header.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay clair */}
      {/* <div className="absolute inset-0 z-0 bg-gradient-to-b from-white/60 via-white/60 to-white/90" /> */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-white/10 " />

      {/* Contenu principal */}
      <div className="relative z-10">
        <Header />

        <div className="flex flex-col items-start px-4 sm:px-6 md:px-10 pt-24 sm:pt-32 md:pt-36">
          {/* Titre principal avec animation avion */}
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-bold leading-tight flex flex-wrap items-center gap-2">
              <span className="text-black">Découvrez votre</span>
              <Image
                src="/assets/images/avion.png"
                alt="avion"
                className="inline-block w-16 sm:w-20 md:w-28 lg:w-36 animate-pulse"
                width={100}
                height={100}
              />
            </h2>

            {/* Slogan */}
            <span className="text-[#f24c74] text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold block mt-2">
              destination <span className="text-black">de confort</span>
            </span>
            <Image
              src="/assets/images/avion.png"
              alt="avion"
              width={200}
              height={200}
              quality={100}
              className="inline-block w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28"
            />
          </div>

          {/* Slogan en-dessous */}
          <div className="text-[#F56D73] font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight">
            destination{" "}
            <span className="text-black drop-shadow-2xl">de confort</span>
          </div>

          {/* Texte d’intro */}
          <p className="mt-6  text-sm sm:text-lg font-light text-gray-700 max-w-3xl leading-relaxed">
            Voyagez l’esprit tranquille vers la ville de votre choix. Nous
            mettons à votre disposition un service de transfert haut de gamme,
            alliant confort, sécurité et ponctualité. Que ce soit pour un trajet
            court ou longue distance, laissez-vous conduire vers votre
            destination en toute sérénité.
          </p>

          {/* SVG décoratifs (masqués sur sm) */}
          <div className="hidden md:block absolute right-10 top-1/3 z-10 space-y-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 100 100"
              className="rotate-45 opacity-60"
            >
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
            <svg
              width="18"
              height="18"
              viewBox="0 0 100 100"
              className="-rotate-12 opacity-50"
            >
              <polygon points="0,0 100,50 0,100" fill="#f4f2f2ff" />
            </svg>
            <svg
              width="16"
              height="16"
              viewBox="0 0 100 100"
              className="rotate-12 opacity-40"
            >
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
          </div>
        </div>

        {/* Formulaire en bas */}
        <div className="px-2   w-full sm:px-4 md:px-6 lg:px-8 my-12">
          <BookingForm />
          {/* <TransferSearchComponent /> */}
        </div>
        <div>
          <TestimonialsAndDownload />
        </div>
      </div>
      <svg
        width="1057"
        className="absolute bottom-0 left-0 w-full  self-center"
        height="49"
        viewBox="0 0 1057 49"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 49C109.445 48.9999 81.8591 8.77383e-05 167.017 2.65388e-10L889.983 0C975.141 3.43323e-05 947.555 48.9999 1057 49L0 49Z"
          fill="#F0EFEF"
        />
      </svg>
    </section>
  );
}
