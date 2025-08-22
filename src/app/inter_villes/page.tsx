"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import VillesDispo from "@/components/Villes-dispo";

interface SearchData {
  departureCity: string;
  arrivalCity: string;
  vehicleCategory: string;
  tripType: string;
  roundTrip: string;
  airportDirection: string;
  departureDate: string;
  returnDate: string;
  results?: TrajetResult[];
}

interface TrajetResult {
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
    description: string;
    image: string[];
    isAeroport: boolean;
    statut: string;
    pays: string;
    createdAt: string;
    updatedAt: string;
  };
  villeDepart: {
    id: number;
    name: string;
    description: string;
    image: string[];
    isAeroport: boolean;
    statut: string;
    pays: string;
    createdAt: string;
    updatedAt: string;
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

export default function InterVillesPage() {
  const router = useRouter();

  // États pour gérer la recherche et les résultats
  const [searchData, setSearchData] = useState<SearchData | null>(null);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [results, setResults] = useState<TrajetResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Fonction pour formater les prix
  const formatPrice = (price: number): string => {
    return price.toLocaleString("fr-FR") + " FCFA";
  };

  // Fonction pour gérer la réservation
  const handleReservation = (trajet: TrajetResult) => {
    // Préparer les données du trajet
    const tripInfo = {
      type: searchData?.roundTrip || "one_way",
      departure: searchData?.departureCity || "",
      arrival: searchData?.arrivalCity || "",
      departureDate: searchData?.departureDate || "",
      returnDate: searchData?.returnDate || "",
      basePrice: trajet.prixAllerSimple,
      fromAirport: false,
    };

    // Préparer les données du véhicule
    const vehicleData = {
      id: trajet.vehicule.id,
      marque: trajet.vehicule.marque,
      model: trajet.vehicule.model,
      transmission: trajet.vehicule.transmission,
      nombrePlace: trajet.vehicule.nombrePlace,
      petitBagage: trajet.vehicule.petitBagage,
      grandBagage: trajet.vehicule.grandBagage,
      statut: trajet.vehicule.statut,
      ordre: trajet.vehicule.ordre,
      image: trajet.vehicule.image,
      categorie: trajet.vehicule.categorie,
      climatisation: trajet.vehicule.climatisation,
    };

    // Encoder les données pour l'URL
    const queryParams = new URLSearchParams({
      vehicle: JSON.stringify(vehicleData),
      trip: JSON.stringify(tripInfo),
    });

    // Naviguer vers la page de finalisation
    router.push(`/inter_villes/reservation?${queryParams.toString()}`);
  };

  // Vérifier s'il y a des résultats de recherche dans localStorage
  React.useEffect(() => {
    const storedResults = localStorage.getItem("searchResults");
    const storedParams = localStorage.getItem("searchParams");

    if (storedResults && storedParams) {
      try {
        const results = JSON.parse(storedResults);
        const params = JSON.parse(storedParams);

        // Vérifier que c'est bien pour un trajet inter-villes
        if (params.tripType === "inter_city") {
          setSearchData({
            departureCity: params.departureCity,
            arrivalCity: params.arrivalCity,
            vehicleCategory: params.vehicleCategory,
            tripType: params.tripType,
            roundTrip: params.roundTrip,
            airportDirection: params.airportDirection,
            departureDate: params.departureDate || "",
            returnDate: params.returnDate || "",
          });
          setShowSearchResults(true);

          // Nettoyer localStorage après avoir récupéré les données
          localStorage.removeItem("searchResults");
          localStorage.removeItem("searchParams");

          // Scroll vers la section résultats
          setTimeout(() => {
            const section = document.getElementById("search-results-section");
            section?.scrollIntoView({ behavior: "smooth" });
          }, 100);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des résultats:", error);
      }
    }
  }, []);

  // Fonction appelée quand l'utilisateur fait une recherche
  const handleSearch = (searchDataObj: SearchData) => {
    setSearchData(searchDataObj);
    setShowSearchResults(true);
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
      <HeroSection />

      {/* Section des résultats de recherche - s'affiche après une recherche */}
      {showSearchResults && searchData && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Résultats de votre recherche
            </h2>

            {/* En-tête des résultats */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Véhicules disponibles
                </h2>
                {searchData && (
                  <p className="text-gray-600 mt-1">
                    {searchData.departureCity} → {searchData.arrivalCity} •{" "}
                    {searchData.departureDate &&
                      new Date(searchData.departureDate).toLocaleDateString(
                        "fr-FR",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }
                      )}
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
            {!isSearching && searchData.results && (
              <div className="space-y-4">
                {searchData.results.map((trajet: TrajetResult) => (
                  <div
                    key={trajet.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      {/* Photo de la voiture */}
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                          {trajet.vehicule.image &&
                          trajet.vehicule.image.length > 0 ? (
                            <img
                              src={trajet.vehicule.image[0]}
                              alt={`${trajet.vehicule.marque} ${trajet.vehicule.model}`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-400 text-xs">
                                Image
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium text-gray-800">
                            {trajet.villeDepart.name}
                          </span>
                          <span className="text-gray-400">→</span>
                          <span className="font-medium text-gray-800">
                            {trajet.villeArrivee.name}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                          <span>
                            {trajet.vehicule.marque} {trajet.vehicule.model}
                          </span>
                          <span>{trajet.vehicule.nombrePlace} places</span>
                          <span>{trajet.vehicule.categorie}</span>
                          {trajet.vehicule.climatisation && (
                            <span>Climatisé</span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#f24c74]">
                          {formatPrice(trajet.prixAllerSimple)}
                        </div>
                        <button
                          onClick={() => handleReservation(trajet)}
                          className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-6 py-2 rounded-full text-sm font-medium hover:from-[#e03e5c] hover:to-[#e55a59] transition-all mt-2"
                        >
                          Réserver
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Formulaire de recherche */}
      <VillesDispo />
      <Footer />
    </div>
  );
}
