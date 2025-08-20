"use client";

import React from "react";
import Header from "./Header";
import BookingForm from "./BookingForm";
import TransferSearchComponent from "./ui/transfert-aeroport-search";
import TestimonialsAndDownload from "./TestimonialsAndDownload";

interface HeroSectionProps {
  typeSearch?: string;
  onSearchSubmit?: (data: {
    isValid: boolean;
    category: string;
    categoryName: string;
    searchDetails?: {
      departure: string;
      arrival: string;
      departureDate: Date | null;
      returnDate?: Date | null;
      tripType: "one_way" | "round_trip";
      tripDirection: "aeroport" | "inter_city";
      fromAirport: boolean;
    };
  }) => void;
}

export default function HeroSection({ typeSearch = "", onSearchSubmit }: HeroSectionProps) {
  return (
    <section
      className="relative min-h-screen bg-no-repeat bg-right-top bg-cover mt-auto"
      style={{
        backgroundImage: "url('/assets/images/header.jpg')",
        backgroundSize: "cover",
      }}
    >
      {/* Overlay clair */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-white/95 backdrop-blur-sm" />

      {/* Contenu principal */}
      <div className="relative z-10">
        <Header />

        <div className="flex flex-col items-start px-4 sm:px-6 md:px-10 pt-28 sm:pt-36">
          {/* Titre + Avion */}
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-bold leading-tight flex flex-wrap items-center gap-2 relative">
            <span className="text-black">Découvrez votre</span>
            <img
              src="/assets/images/avion.png"
              alt="avion"
              className="inline-block w-16 sm:w-20 md:w-28 lg:w-36"
            />
          </h2>

          {/* Slogan en-dessous */}
          <span className="text-[#f24c74] text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold">
            destination <span className="text-black">de confort</span>
          </span>

          {/* Texte d'intro */}
          <p className="mt-6 text-base sm:text-lg text-gray-700 max-w-3xl leading-relaxed">
            Voyagez l'esprit tranquille vers la ville de votre choix. Nous mettons à
            votre disposition un service de transfert haut de gamme, alliant confort,
            sécurité et ponctualité. Que ce soit pour un trajet court ou longue
            distance, laissez-vous conduire vers votre destination en toute sérénité.
          </p>

          {/* SVG décoratifs (masqués sur sm) */}
          <div className="hidden md:block absolute right-10 top-1/3 z-10 space-y-2">
            <svg width="20" height="20" viewBox="0 0 100 100" className="rotate-45 opacity-60">
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 100 100" className="-rotate-12 opacity-50">
              <polygon points="0,0 100,50 0,100" fill="#f4f2f2ff" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 100 100" className="rotate-12 opacity-40">
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
          </div>
        </div>

        {/* Formulaire conditionnel */}
        <div className="px-2 sm:px-4 md:px-6 lg:px-8 mt-10">
          {typeSearch === "" ? (
            <BookingForm />
          ) : (
            <TransferSearchComponent onSearchSubmit={onSearchSubmit} />
          )}
        </div>

        {/* Testimonials et Download - Affiché uniquement si pas de recherche */}
        {typeSearch === "" ? (
          <div>
            <TestimonialsAndDownload />
          </div>
        ) : null}
      </div>
    </section>
  );
}