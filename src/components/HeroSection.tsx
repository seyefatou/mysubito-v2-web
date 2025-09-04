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

        <div className="flex flex-col items-start px-4 sm:px-6 md:px-10 pt-20 sm:pt-20 md:pt-36">
          {/* Titre principal avec animation avion */}
          <div className="relative">
            <h2 className="font-bold text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl leading-tightflex flex-wrap items-center gap-2">
              <span className="text-black">Vos voyages simplifiés au</span>
              <Image
                src="/assets/images/avion.png"
                alt="avion"
                className="inline-block w-16 sm:w-20 md:w-28 lg:w-36 animate-pulse"
                width={100}
                height={100}
              />
            </h2>
          </div>

          {/* Slogan en-dessous */}
          <div className="text-[#F56D73] font-bold text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight">
            Sénégal <span className="text-black drop-shadow-2xl">et en </span>
            Côte d&apos;Ivoire.
          </div>

          {/* Texte d’intro */}
          <p className="mt-6  text-sm sm:text-lg font-light text-gray-700 max-w-3xl leading-relaxed">
            Bienvenue chez <span className="text-black font-bold">SUBITO</span>.
            Fini le stress des transports ! Nous offrons des navettes aéroports,
            des courses inter-villes, des visites découvertes et une assistance
            voyage. <br />
            Notre flotte moderne et nos chauffeurs professionnels garantissent
            un service de qualité supérieure. Prêt à voyager sans souci ?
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
    </section>
  );
}
