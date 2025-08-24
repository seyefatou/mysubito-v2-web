"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import VillesDispo from "@/components/Villes-dispo";
import VehicleList from "@/components/VehicleList";

interface SearchData {
  tripType: "one_way" | "round_trip";
  departure: string;
  arrival: string;
  departureDate: Date | null;
  returnDate: Date | null;
  vehicle: string | null;
  tripDirection: "inter_city";
  fromAirport: boolean;
}

export default function HomePage() {
  const router = useRouter();

  // États pour gérer la recherche et les résultats
  const [searchData, setSearchData] = useState<SearchData | null>(null);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Fonction pour mapper les types de véhicules du formulaire avec les catégories des véhicules
  const mapVehicleType = (vehicleType: string) => {
    const mapping: { [key: string]: string } = {
      standard: "Standard",
      suv: "SUV",
      minibus: "Minivan",
      bus: "Van",
      utilitaire: "Utilitaire",
    };
    return mapping[vehicleType] || vehicleType;
  };

  // Fonction appelée quand l'utilisateur fait une recherche
  const handleSearch = (data: {
    isValid: boolean;
    category: string;
    categoryName: string;
    vehiclesList?: unknown[];
    searchDetails?: {
      departure: string;
      arrival: string;
      departureDate: Date | null;
      returnDate?: Date | null;
      tripType: "one_way" | "round_trip";
      tripDirection: "inter_city" | "aeroport";
      fromAirport: boolean;
    };
  }) => {
    if (data.isValid && data.searchDetails) {
      console.log("Recherche lancée:", data.searchDetails);
      setIsSearching(true);
      setSearchData(data.searchDetails as SearchData);
      setShowSearchResults(true);

      // Scroll vers la section résultats après un court délai
      setTimeout(() => {
        const section = document.getElementById("search-results-section");
        section?.scrollIntoView({ behavior: "smooth" });
        setIsSearching(false);
      }, 100);
    }
  };

  // Fonction pour réinitialiser la recherche
  const resetSearch = () => {
    setSearchData(null);
    setShowSearchResults(false);
    setIsSearching(false);
  };

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section avec formulaire de recherche */}
      <HeroSection onSearchSubmit={handleSearch} />

      {/* Section des résultats de recherche - s'affiche après une recherche */}
      {showSearchResults && (
        <div
          id="search-results-section"
          className="w-full max-w-6xl mx-auto mt-12 px-4"
        >
          <div className="bg-white rounded-3xl shadow-lg p-6">
            {/* En-tête des résultats */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Véhicules disponibles
                </h2>
                {searchData && (
                  <p className="text-gray-600 mt-1">
                    {searchData.departure} → {searchData.arrival} •{" "}
                    {searchData.departureDate &&
                      searchData.departureDate.toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                  </p>
                )}
              </div>

              {/* Bouton pour nouvelle recherche */}
              <button
                onClick={resetSearch}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                Nouvelle recherche
              </button>
            </div>

            {/* Loader pendant la recherche */}
            {isSearching && (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
              </div>
            )}

            {/* Liste des véhicules filtrés */}
            {!isSearching && searchData && (
              <VehicleList
                categoryName={
                  searchData.vehicle
                    ? mapVehicleType(searchData.vehicle)
                    : undefined
                }
                searchData={searchData}
              />
            )}
          </div>
        </div>
      )}

      <VillesDispo />
      <Footer />
    </div>
  );
}
