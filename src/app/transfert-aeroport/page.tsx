"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import VehicleList from "@/components/VehiclesList";
import HeroSectionTransfertAeroport from "@/components/HeroSection-transfert-aeroport";
import VillesDispo from "@/components/Villes-disponible";
import FooterV2 from "@/components/FooterV2";

// Interface pour les locations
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

export default function TransfertAeroport() {
  const router = useRouter();
  const vehicleListRef = useRef<HTMLDivElement | null>(null);
  const [searchData, setSearchData] = useState({
    isValid: false, // CHANGER À FALSE POUR CACHER PAR DÉFAUT
    category: "",
    categoryName: "",
    vehiclesList: [] as TrajetAeroport[],
    searchDetails: undefined as
      | {
          departure: string;
          arrival: string;
          departureDate: Date | null;
          departureTime?: string;
          tripType: "one_way" | "round_trip";
          tripDirection: "aeroport";
          fromAirport: boolean;
          returnDeparture?: string;
          returnArrival?: string;
          returnDate?: Date;
          returnTime?: string;
        }
      | undefined,
  });

  // Vérifier s'il y a des résultats de recherche dans localStorage
  useEffect(() => {
    const storedResults = localStorage.getItem("searchResults");
    const storedParams = localStorage.getItem("searchParams");

    if (storedResults && storedParams) {
      try {
        const results = JSON.parse(storedResults);
        const params = JSON.parse(storedParams);

        // Vérifier que c'est bien pour un trajet aéroport (nouvelle logique: présence de airportDirection)
        if (params.airportDirection) {
          // Convertir l'ID de catégorie en nom
          const vehicleCategories = [
            { id: "sedan", name: "Standard" },
            { id: "monospace", name: "Monospace" },
            { id: "minivan", name: "Minivan" },
            { id: "van", name: "Van" },
          ];

          const selectedCategory = vehicleCategories.find(
            (cat) => cat.id === params.vehicleCategory
          );
          const categoryName = selectedCategory
            ? selectedCategory.name
            : "Standard";

          setSearchData({
            isValid: true,
            category: params.vehicleCategory || "",
            categoryName: categoryName,
            vehiclesList: results,
            searchDetails: {
              departure: params.departureCity,
              arrival: params.arrivalCity,
              departureDate: params.departureDate
                ? new Date(params.departureDate)
                : null,
              departureTime: params.departureTime,
              tripType:
                (params.tripType as "one_way" | "round_trip") || "one_way",
              tripDirection: "aeroport" as const,
              fromAirport: params.airportDirection === "from_airport",
              returnDeparture: params.returnDeparture,
              returnArrival: params.returnArrival,
              returnDate: params.returnDate ? new Date(params.returnDate) : undefined,
              returnTime: params.returnTime,
            },
          });

          // Nettoyer localStorage après avoir récupéré les données
          localStorage.removeItem("searchResults");
          localStorage.removeItem("searchParams");
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des résultats:", error);
      }
    }
  }, []);

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  // Fonction pour gérer la soumission de recherche
  const handleSearchSubmit = (data: {
    isValid: boolean;
    category: string;
    categoryName: string;
    vehiclesList: unknown[];
    searchDetails: {
      departure: string;
      arrival: string;
      departureDate: Date | null;
      departureTime?: string;
      tripType: "one_way" | "round_trip";
      tripDirection: "aeroport";
      fromAirport: boolean;
      // Informations de retour pour les aller-retour
      returnDeparture?: string;
      returnArrival?: string;
      returnDate?: Date;
      returnTime?: string;
    };
  }) => {
    setSearchData({
      isValid: data.isValid,
      category: data.category,
      categoryName: data.categoryName,
      vehiclesList: data.vehiclesList as TrajetAeroport[],
      searchDetails: {
        departure: data.searchDetails.departure,
        arrival: data.searchDetails.arrival,
        departureDate: data.searchDetails.departureDate,
        departureTime: data.searchDetails.departureTime,
        tripType: data.searchDetails.tripType,
        tripDirection: "aeroport" as const,
        fromAirport: data.searchDetails.fromAirport,
        returnDeparture: data.searchDetails.returnDeparture,
        returnArrival: data.searchDetails.returnArrival,
        returnDate: data.searchDetails.returnDate,
        returnTime: data.searchDetails.returnTime,
      },
    });
  };

  // Scroll automatique à chaque recherche
  useEffect(() => {
    if (
      searchData.isValid &&
      vehicleListRef.current &&
      searchData.vehiclesList.length > 0
    ) {
      // Petit délai pour s'assurer que le DOM est mis à jour
      setTimeout(() => {
        vehicleListRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [searchData.vehiclesList, searchData.isValid]); // Ajout de searchData.isValid pour capturer les changements depuis localStorage

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSectionTransfertAeroport onSearchSubmit={handleSearchSubmit} />

      {/* VehicleList avec vague décorative */}
      {searchData.isValid && (
        <div ref={vehicleListRef} className="relative">
          {/* Vague en haut */}
          <div className="absolute -top-10 left-0 flex justify-center w-full overflow-hidden leading-none">
            <svg
              width="1057"
              height="49"
              viewBox="0 0 1057 49"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 49C109.445 48.9999 81.8591 8.77383e-05 167.017 2.65388e-10L889.983 0C975.141 3.43323e-05 947.555 48.9999 1057 49L0 49Z"
                fill="#FFFFFFFF"
              />
            </svg>
          </div>

          {/* Contenu VehicleList - PASSER LA LISTE DES VÉHICULES */}
          <div className="bg-white relative z-10">
            <VehicleList
              categoryName={searchData.categoryName}
              vehiclesList={searchData.vehiclesList} // PASSER LA LISTE ICI
              searchData={searchData.searchDetails}
            />
          </div>
          {/* Stats Section */}
          {/* <StatSection /> */}
        </div>
      )}

      {/* Villes disponibles */}
      <div className="relative">
        {/* Vague en haut */}
        <div className="absolute -top-10 left-0 flex justify-center w-full overflow-hidden leading-none">
          <svg
            width="1057"
            height="49"
            viewBox="0 0 1057 49"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F15579FF" />
                <stop offset="100%" stopColor="#FF706BFF" />
              </linearGradient>
            </defs>
            <path
              d="M0 49C109.445 48.9999 81.8591 8.77383e-05 167.017 2.65388e-10L889.983 0C975.141 3.43323e-05 947.555 48.9999 1057 49L0 49Z"
              fill="url(#grad1)"
            ></path>
          </svg>
        </div>
        <VillesDispo />
      </div>

      {/* Footer */}
      <FooterV2 />
    </div>
  );
}
