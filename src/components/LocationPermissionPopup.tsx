"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle, AlertCircle } from "lucide-react";

interface Country {
  id: number;
  name: string;
  code: string;
  flag: string;
  description: string;
  isActive: boolean;
}

interface LocationPermissionPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onCountrySelected: (country: Country) => void;
  onPermissionDenied: () => void;
}

// Données mockées en attendant l'API
const MOCK_COUNTRIES: Country[] = [
  {
    id: 1,
    name: "Sénégal",
    code: "SN",
    flag: "🇸🇳",
    description: "Dakar et ses environs",
    isActive: true,
  },
  {
    id: 2,
    name: "Côte d'Ivoire",
    code: "CI",
    flag: "🇨🇮",
    description: "Abidjan et ses environs",
    isActive: true,
  },
];

export default function LocationPermissionPopup({
  isOpen,
  onClose,
  onCountrySelected,
  onPermissionDenied,
}: LocationPermissionPopupProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [countries, setCountries] = useState<Country[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  // Simuler l'appel API
  const fetchAvailableCountries = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulation d'un délai API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // TODO: Remplacer par l'appel API réel
      // const response = await fetch('https://api.mysubito.net/v1/countries');
      // const data = await response.json();

      // Pour l'instant, utiliser les données mockées
      setCountries(MOCK_COUNTRIES);
    } catch (error) {
      setError("Impossible de récupérer la liste des pays disponibles.");
      console.error("Erreur lors de la récupération des pays:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchAvailableCountries();
    }
  }, [isOpen]);

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    onCountrySelected(country);
  };

  const _handleDeny = () => {
    onPermissionDenied();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50   bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#f24c74] to-[#f67773] p-6 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
          >
            <X size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-bold">Sélectionner votre pays</h2>
              <p className="text-sm opacity-90">
                Pour une meilleure expérience
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-4">
            {/* <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800">
                  Trajets personnalisés
                </h3>
                <p className="text-sm text-gray-600">
                  Nous adaptons nos services selon votre pays pour vous proposer
                  les trajets les plus pertinents.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800">Prix optimisés</h3>
                <p className="text-sm text-gray-600">
                  Calcul précis des tarifs basé sur votre pays pour des
                  estimations plus justes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800">
                  Expérience améliorée
                </h3>
                <p className="text-sm text-gray-600">
                  Suggestions de destinations et services adaptés à votre
                  région.
                </p>
              </div>
            </div> */}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-red-800">
                      Erreur de connexion
                    </h4>
                    <p className="text-sm text-red-600 mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Liste des pays */}
            {!isLoading && !error && (
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800 mb-3">
                  Pays disponibles :
                </h4>
                <div className="flex  grid-cols-2 gap-3">
                  {countries.map((country) => (
                    <button
                      key={country.id}
                      onClick={() => handleCountrySelect(country)}
                      className={`w-full p-4 border rounded-lg text-left transition-all hover:shadow-md ${
                        selectedCountry?.id === country.id
                          ? "border-[#f24c74] bg-pink-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{country.flag}</span>
                        <div className="flex-1">
                          <h5 className="font-semibold text-gray-800">
                            {country.name}
                          </h5>
                          <p className="text-sm text-gray-600">
                            {country.description}
                          </p>
                        </div>
                        {selectedCountry?.id === country.id && (
                          <CheckCircle className="w-5 h-5 text-[#f24c74]" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex items-center justify-center py-8">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 border-2 border-[#f24c74] border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-gray-600">Chargement des pays...</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 bg-gray-50 flex gap-3">
          {/* <button
            onClick={handleDeny}
            className="flex-1 px-4 py-3 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Plus tard
          </button> */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-800">
              <strong>Note :</strong> Votre sélection nous aide à personnaliser
              votre expérience. Vous pourrez la modifier à tout moment dans les
              paramètres.
            </p>
          </div>
          {/* <button
            onClick={() =>
              selectedCountry && onCountrySelected(selectedCountry)
            }
            disabled={!selectedCountry || isLoading}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg hover:opacity-90 transition-opacity font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Chargement...
              </div>
            ) : (
              "Confirmer la sélection"
            )}
          </button> */}
        </div>
      </div>
    </div>
  );
}
