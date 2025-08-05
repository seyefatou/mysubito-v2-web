"use client";

import React from "react";
import Header from "./Header";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-right bg-no-repeat"
      style={{
        backgroundImage: "url('/assets/images/header.jpg')",
        backgroundSize: "100%",
      }}
    >
      {/* Overlay en fond */}
      <div className="absolute inset-0 bg-white opacity-85 z-0" />

      {/* Contenu */}
      <div className="relative z-10">
        <Header />

        <div className="flex flex-col items-start text-left w-full pl-3 md:pl-6 lg:pl-8 pr-4 pt-32">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight flex flex-wrap items-center gap-2">
            <span className="text-black">Découvrez votre</span>
            <img
              src="/assets/images/avion.png"
              alt="avion"
              width={135}
              height={135}
              className="inline-block mb-18 ml-15"
            />
            <br />
            <span className="text-[#f24c74] absolute mt-35">destination <span className="text-black">de confort</span></span>
            
          </h2>



          <p className="mt-6 text-lg text-gray-700 max-w-3xl">
            Voyagez l’esprit tranquille vers la ville de votre choix. Nous mettons à
            votre disposition un service de transfert haut de gamme, alliant confort,
            sécurité et ponctualité. Que ce soit pour un trajet court ou longue
            distance, laissez-vous conduire vers votre destination en toute sérénité.
          </p>
          {/* Triangles SVG flottants */}
          <div className="absolute right-70 top-1/3 z-10 hidden md:block">
            <svg width="20" height="20" viewBox="0 0 100 100" className="rotate-45 mb-4 opacity-60">
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 100 100" className="-rotate-12 mb-4 opacity-50">
              <polygon points="0,0 100,50 0,100" fill="#f4f2f2ff" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 100 100" className="rotate-12 opacity-40">
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
          </div>
          {/* Triangles SVG flottants */}
          <div className="absolute right-60 top-1/3 z-10 hidden md:block">
            <svg width="20" height="20" viewBox="0 0 100 100" className="rotate-45 mb-4 opacity-60">
              <polygon points="0,0 100,50 0,100" fill="#f7f6f6ff" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 100 100" className="-rotate-12 mb-4 opacity-50">
              <polygon points="0,0 100,50 0,100" fill="#b0adadff" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 100 100" className="rotate-12 opacity-40">
              <polygon points="0,0 100,50 0,100" fill="#fefefeff" />
            </svg>
          </div>
          {/* Triangles SVG flottants */}
          <div className="absolute right-50 top-1/3 z-10 hidden md:block">
            <svg width="20" height="20" viewBox="0 0 100 100" className="rotate-45 mb-4 opacity-60">
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 100 100" className="-rotate-12 mb-4 opacity-50">
              <polygon points="0,0 100,50 0,100" fill="#fcf9f9ff" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 100 100" className="rotate-12 opacity-40">
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
