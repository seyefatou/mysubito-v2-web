"use client";

import React from "react";
import Header from "./Header";
import BookingForm from "./BookingForm";
import TransferSearchComponent from "./ui/transfert-aeroport-search";
import TestimonialsAndDownload from "./TestimonialsAndDownload";
import Image from "next/image";

// Interface pour les véhicules
interface Vehicule {
  id: number;
  marque: string;
  model: string;
  transmission: string;
  nombrePlace: number;
  petitBagage: number;
  grandBagage: number;
  statut: string;
  ordre: number;
  image: string[];
  categorie: string;
  climatisation: boolean;
  createdAt: string;
  updatedAt: string;
}

// Interface pour les locations (villes/aéroports)
interface Location {
  id: number;
  name: string;
  description?: string;
  image?: string[];
  isAeroport: boolean;
  statut: string;
  pays?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Interface pour les trajets aéroport
interface TrajetAeroport {
  id: number;
  villeDepartId: number;
  villeArriveeId: number;
  vehiculeId: number;
  prixAllerSimple: number;
  prixAllerRetour: number;
  statut: string;
  prixAdresseSupplementaire: number;
  prixSiegeBebe: number;
  prixAnimalCompagnie: number;
  createdAt: string;
  updatedAt: string;
  villeArrivee: Location;
  villeDepart: Location;
  vehicule: Vehicule;
}

interface HeroSectionProps {
  typeSearch?: string;
  onSearchSubmit?: (data: {
    isValid: boolean;
    category: string;
    categoryName: string;
    vehiclesList?: TrajetAeroport[]; // LISTE DES VÉHICULES TROUVÉS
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

export default function HeroSection({
  typeSearch = "",
  onSearchSubmit,
}: HeroSectionProps) {
  return (
    <section
      className="relative min-h-screen bg-no-repeat bg-right-top bg-cover mt-auto"
      style={{
        backgroundImage: "url('/assets/images/header.png')",
        backgroundSize: "cover",
      }}
    >
      {/* Overlay avec dégradé */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-white/95 backdrop-blur-sm" />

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
          </div>

          {/* Description */}
          <p className="mt-6 text-base sm:text-lg text-gray-700 max-w-3xl leading-relaxed">
            Voyagez l&apos;esprit tranquille vers la ville de votre choix. Nous
            mettons à votre disposition un service de transfert haut de gamme,
            alliant confort, sécurité et ponctualité. Que ce soit pour un trajet
            court ou longue distance, laissez-vous conduire vers votre
            destination en toute sérénité.
          </p>

          {/* Badges de garantie (uniquement pour la recherche) */}

          {/* SVG décoratifs */}
          <div className="hidden md:block absolute right-10 top-1/3 z-10 space-y-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 100 100"
              className="rotate-45 opacity-60 animate-bounce"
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
              className="rotate-12 opacity-40 animate-bounce"
              style={{ animationDelay: "0.5s" }}
            >
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
          </div>
        </div>

        {/* Formulaire de recherche */}
        <div className="px-2 sm:px-4 md:px-6 lg:px-8 mt-8 sm:mt-10">
          {typeSearch === "" ? (
            <BookingForm />
          ) : (
            <TransferSearchComponent onSearchSubmit={onSearchSubmit} />
          )}
        </div>

        {/* Section témoignages - uniquement sur la page d'accueil */}
        {typeSearch === "" && (
          <div className="mt-16">
            <TestimonialsAndDownload />
          </div>
        )}
      </div>
    </section>
  );
}
