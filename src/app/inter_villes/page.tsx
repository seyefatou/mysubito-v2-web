"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import VillesDisponible from "@/components/Villes-disponible";
import VehicleListe from "@/components/VehicleListe";

// Interface pour les trajets inter-villes
interface TrajetInterVille {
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

export default function HomePage() {
  const router = useRouter();
  const vehicleListRef = useRef<HTMLDivElement | null>(null);
  
  const [searchData, setSearchData] = useState({
    isValid: false,
    category: "",
    categoryName: "",
    vehiclesList: [] as TrajetInterVille[],
    searchDetails: undefined as
      | {
          departure: string;
          arrival: string;
          departureDate: Date | null;
          returnDate?: Date | null;
          tripType: "one_way" | "round_trip";
          tripDirection: "aeroport" | "inter_city";
          fromAirport: boolean;
        }
      | undefined,
  });

  // Vérifier l'environnement
  useEffect(() => {
    const isMaintenance = process.env.NEXT_PUBLIC_ENV;
    if (isMaintenance === "development") {
      router.push("/maintenance");
    }
  }, [router]);

  // Fonction appelée quand l'utilisateur fait une recherche - Utiliser useCallback
  const handleSearch = useCallback((data: any) => {
    console.log("HomePage - handleSearch appelé avec:", data);
    
    // Vérifier les données reçues
    if (!data) {
      console.error("HomePage - Aucune donnée reçue dans handleSearch");
      return;
    }
    
    // Afficher les détails des données
    console.log("HomePage - Type de données:", typeof data);
    console.log("HomePage - Clés des données:", Object.keys(data));
    console.log("HomePage - vehiclesList:", data.vehiclesList);
    
    setSearchData({
      isValid: true,
      category: data.vehicle || "",
      categoryName: data.vehicle || "",
      vehiclesList: data.vehiclesList || [],
      searchDetails: {
        departure: data.departure,
        arrival: data.arrival,
        departureDate: data.departureDate,
        returnDate: data.returnDate,
        tripType: data.tripType,
        tripDirection: data.tripDirection,
        fromAirport: data.fromAirport,
      },
    });
    
    console.log("HomePage - searchData mis à jour avec:", {
      isValid: true,
      category: data.vehicle || "",
      categoryName: data.vehicle || "",
      vehiclesListLength: (data.vehiclesList || []).length,
      searchDetails: {
        departure: data.departure,
        arrival: data.arrival,
        departureDate: data.departureDate,
        returnDate: data.returnDate,
        tripType: data.tripType,
        tripDirection: data.tripDirection,
        fromAirport: data.fromAirport,
      },
    });
  }, []); // Tableau de dépendances vide car la fonction ne dépend d'aucune valeur externe

  // Vérifier que handleSearch est bien une fonction
  useEffect(() => {
    console.log("HomePage - handleSearch est-il une fonction?", typeof handleSearch === 'function');
    console.log("HomePage - handleSearch:", handleSearch);
  }, [handleSearch]);

  // Scroll automatique quand searchData devient valide
  useEffect(() => {
    if (searchData.isValid && vehicleListRef.current) {
      console.log("HomePage - Scroll vers les résultats");
      vehicleListRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [searchData.isValid]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section avec formulaire de recherche */}
      <HeroSection onSearch={handleSearch} />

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

          {/* Contenu VehicleList */}
          <div className="bg-white relative z-10">
            <VehicleListe
              categoryName={searchData.categoryName}
              vehiclesList={searchData.vehiclesList}
              searchData={searchData.searchDetails}
            />
          </div>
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
        <VillesDisponible />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}