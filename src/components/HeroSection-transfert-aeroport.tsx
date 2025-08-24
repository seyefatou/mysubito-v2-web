"use client";

import React from "react";
import Header from "./Header";

import Image from "next/image";
import TransferSearchComponent from "./ui/transfert-aeroport-search";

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
  villeArrivee: {
    id: number;
    name: string;
    description?: string;
    image?: string[];
    isAeroport: boolean;
    statut: string;
    pays?: string;
    createdAt?: string;
    updatedAt?: string;
  };
  villeDepart: {
    id: number;
    name: string;
    description?: string;
    image?: string[];
    isAeroport: boolean;
    statut: string;
    pays?: string;
    createdAt?: string;
    updatedAt?: string;
  };
  vehicule: {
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
  };
}

interface HeroSectionTransfertAeroportProps {
  onSearchSubmit?: (data: {
    isValid: boolean;
    category: string;
    categoryName: string;
    vehiclesList?: TrajetAeroport[];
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

export default function HeroSectionTransfertAeroport({
  onSearchSubmit,
}: HeroSectionTransfertAeroportProps) {
  return (
    <section
      className="relative min-h-screen  bg-cover  bg-no-repeat bg-right-top  mt-auto"
      style={{
        backgroundImage: "url('/assets/images/image-header.png')",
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

        <div className="flex flex-col items-start px-4 sm:px-6 md:px-10 pt-20 sm:pt-28 md:pt-36">
          {/* Titre + Avion */}
          <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight flex flex-wrap items-center gap-2 sm:gap-4 relative">
            <span className="text-black font-extrabold drop-shadow-2xl">
              Découvrez votre
            </span>
            <Image
              src="/assets/images/avion.png"
              alt="avion"
              width={200}
              height={200}
              quality={100}
              className="inline-block w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28"
            />
          </h2>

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
          {/* <BookingForm /> */}
          <TransferSearchComponent onSearchSubmit={onSearchSubmit} />
        </div>
      </div>
    </section>
  );
}
