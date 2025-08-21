"use client";
import React, { useEffect, useCallback } from "react";
import Header from "./Header";
import BookingForm from "./BookingForm";
import TestimonialsAndDownload from "./TestimonialsAndDownload";
import InterCitySearchComponent from "./inter-villes-form";

interface HeroSectionProps {
  onSearch: (searchData: any) => void;
}

export default function HeroSection({ onSearch }: HeroSectionProps) {
  // Vérifier que onSearch est bien reçu
  useEffect(() => {
    console.log("HeroSection - Montage du composant");
    console.log("HeroSection - onSearch prop reçu:", onSearch);
    console.log("HeroSection - typeof onSearch:", typeof onSearch);
    console.log("HeroSection - onSearch est une fonction?", typeof onSearch === 'function');
    
    if (!onSearch) {
      console.error("HeroSection - ERREUR: onSearch est undefined ou null!");
    } else if (typeof onSearch !== 'function') {
      console.error("HeroSection - ERREUR: onSearch n'est pas une fonction! Type reçu:", typeof onSearch);
    } else {
      console.log("HeroSection - ✅ onSearch est une fonction valide");
    }
  }, [onSearch]);

  // Wrapper pour la fonction onSearch avec validation et gestion d'erreur
  const handleInterCitySearch = useCallback((searchData: any) => {
    console.log("HeroSection - handleInterCitySearch appelé");
    console.log("HeroSection - Données de recherche reçues:", searchData);
    console.log("HeroSection - État actuel de onSearch:", onSearch);
    console.log("HeroSection - Type actuel de onSearch:", typeof onSearch);
    
    try {
      if (!onSearch) {
        console.error("HeroSection - ERREUR: onSearch est undefined ou null");
        console.trace("Stack trace pour debug:");
        return;
      }
      
      if (typeof onSearch !== 'function') {
        console.error("HeroSection - ERREUR: onSearch n'est pas une fonction");
        console.error("Type reçu:", typeof onSearch);
        console.error("Valeur reçue:", onSearch);
        console.trace("Stack trace pour debug:");
        return;
      }
      
      console.log("HeroSection - ✅ Appel de onSearch avec les données...");
      onSearch(searchData);
      console.log("HeroSection - ✅ onSearch appelé avec succès!");
      
    } catch (error) {
      console.error("HeroSection - ❌ ERREUR lors de l'appel de onSearch:", error);
      console.error("Message d'erreur:", error instanceof Error ? error.message : 'Erreur inconnue');
      console.error("Stack trace:", error instanceof Error ? error.stack : 'Pas de stack trace');
    }
  }, [onSearch]);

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
          <span className="text-[#f24c74]  text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold">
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
        {/* Formulaire en bas */}
        <div className="px-2 sm:px-4 md:px-6 lg:px-8 mt-10">
          {/* Intégrer le formulaire de recherche avec la fonction wrapper */}
          <div className="flex justify-center">
            <InterCitySearchComponent onSearch={handleInterCitySearch} />
          </div>
        </div>
        <div>
          <TestimonialsAndDownload />
        </div>
      </div>
    </section>
  );
}