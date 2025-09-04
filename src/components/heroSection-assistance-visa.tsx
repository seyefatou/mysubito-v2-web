"use client";

import React from "react";
import Header from "./Header";
import Image from "next/image";

export default function HeroSectionAssistanceVisa() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-no-repeat bg-right-top mt-auto"
      style={{
        backgroundImage: "url('/assets/images/Subito-Family.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay avec dégradé blanc transparent qui part du bas vers le haut */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-white via-white/80 to-transparent" />

      {/* Contenu principal */}
      <div className="relative z-10">
        <Header />

        <div className="flex flex-col items-start px-4 sm:px-6 md:px-10 pt-20 sm:pt-20 md:pt-36">
          {/* Titre principal avec animation avion */}
          <div className="relative">
            <h2 className="font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tightflex flex-wrap items-center gap-2">
              <span className="text-black">Demande</span>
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
          <div className="text-[#F56D73] font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight">
            Assistance{" "}
            <span className="text-black drop-shadow-2xl">voyage</span>
          </div>

          {/* Texte d'intro */}
          <div className="text-black text-start mb-6">
            <p>
              Vous préparez un dossier de voyage ? SUBITO vous accompagne pour
              obtenir rapidement :
            </p>
          </div>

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
      </div>
    </section>
  );
}
