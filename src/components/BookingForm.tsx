"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { X, Calendar, MapPin, Users, ChevronDown } from "lucide-react";
import { Separator } from "@radix-ui/react-separator";
import axios from "axios";

interface City {
  id: number;
  name: string;
  description: string;
  image: string[];
  isAeroport: boolean;
  statut: string;
  pays: string;
  createdAt: string;
  updatedAt: string;
}

interface Vehicle {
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
  villeArrivee: City;
  villeDepart: City;
  vehicule: Vehicle;
}

interface TrajetInterVille {
  id: number;
  villeDepartId: number;
  villeArriveeId: number;
  vehiculeId: number;
  prix: number;
  statut: string;
  prixAdresseSupplementaire: number;
  prixSiegeBebe: number;
  prixAnimalCompagnie: number;
  createdAt: string;
  updatedAt: string;
  villeArrivee: City;
  villeDepart: City;
  vehicule: Vehicle;
}

type Trajet = TrajetAeroport | TrajetInterVille;

export default function BookingForm() {
  const [tripType, setTripType] = useState<"aeroport_shuttle" | "inter_city">(
    "aeroport_shuttle"
  );
  const [roundTrip, setRoundTrip] = useState<"one_way" | "round_trip">(
    "one_way"
  );
  const [airportDirection, setAirportDirection] = useState<
    "to_airport" | "from_airport"
  >("to_airport");

  // Fonction pour mettre à jour les valeurs selon la direction
  const updateFormDataForDirection = (
    direction: "to_airport" | "from_airport"
  ) => {
    if (
      tripType === "aeroport_shuttle" &&
      cities.length > 0 &&
      airports.length > 0
    ) {
      const defaultCity = cities[0] || "Dakar";
      const defaultAirport = airports[0] || "AIBD (Aéroport Blaise Diagne)";

      if (direction === "to_airport") {
        // Vers l'aéroport : Ville → Aéroport
        setFormData((prev) => ({
          ...prev,
          departureCity: defaultCity,
          arrivalCity: defaultAirport,
          vehicleCategory: "Berline",
          returnDepartureCity: defaultAirport,
          returnArrivalCity: defaultCity,
        }));
      } else {
        // Depuis l'aéroport : Aéroport → Ville
        setFormData((prev) => ({
          ...prev,
          departureCity: defaultAirport,
          arrivalCity: defaultCity,
          vehicleCategory: "Berline",
          returnDepartureCity: defaultCity,
          returnArrivalCity: defaultAirport,
        }));
      }
    } else if (tripType === "inter_city" && cities.length > 1) {
      // Pour les trajets inter-villes, utiliser les deux premières villes
      const defaultCity1 = cities[0] || "Dakar";
      const defaultCity2 = cities[1] || "Touba";

      setFormData((prev) => ({
        ...prev,
        departureCity: defaultCity1,
        arrivalCity: defaultCity2,
        vehicleCategory: "Berline",
        returnDepartureCity: defaultCity2,
        returnArrivalCity: defaultCity1,
      }));
    }
  };

  // Fonction pour mettre à jour automatiquement les valeurs de retour
  const updateReturnValues = () => {
    setFormData((prev) => ({
      ...prev,
      returnDepartureCity: prev.arrivalCity,
      returnArrivalCity: prev.departureCity,
    }));
  };

  // États pour la gestion des popups et suggestions
  const [showPopup, setShowPopup] = useState<number | null>(null);
  const [popupSearch, setPopupSearch] = useState<string>("");
  const [formData, setFormData] = useState<{
    [key: string]: string | Date | null;
  }>({
    departureCity: "",
    arrivalCity: "",
    dateTime: new Date(2026, 0, 2, 12, 0), // 2 janvier 2026, 12h00
    vehicleCategory: "Berline",
    // Champs pour le retour
    returnDepartureCity: "",
    returnArrivalCity: "",
    returnDateTime: new Date(2026, 0, 5, 12, 0), // 5 janvier 2026, 12h00
  });

  const fieldRefs = useRef<(HTMLDivElement | null)[]>([]);

  // États pour les données dynamiques
  const [cities, setCities] = useState<string[]>([]);
  const [airports, setAirports] = useState<string[]>([]);
  const [citiesData, setCitiesData] = useState<City[]>([]);
  const [isLoadingCities, setIsLoadingCities] = useState(true);

  // États pour les résultats de recherche
  const [searchResults, setSearchResults] = useState<Trajet[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const vehicleCategories = ["Berline", "SUV", "Van", "Minibus", "Bus", "Luxe"];

  // Fonction helper pour obtenir le prix selon le type de trajet
  const getTrajetPrix = (
    trajet: Trajet,
    type: "aller" | "retour" = "aller"
  ) => {
    if ("prixAllerSimple" in trajet) {
      return type === "aller" ? trajet.prixAllerSimple : trajet.prixAllerRetour;
    } else {
      return trajet.prix;
    }
  };

  // Charger les villes et aéroports depuis l'API
  useEffect(() => {
    const fetchCities = async () => {
      try {
        setIsLoadingCities(true);
        const response = await axios.get("https://api.mysubito.net/v1/villes");

        if (response.data.status === 200) {
          const allCities = response.data.data.list;
          setCitiesData(allCities);

          const citiesList = allCities
            .filter((city: City) => !city.isAeroport)
            .map((city: City) => city.name);

          const airportsList = allCities
            .filter((city: City) => city.isAeroport)
            .map((city: City) => city.name);

          setCities(citiesList);
          setAirports(airportsList);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des villes:", error);
        // Fallback vers les données statiques en cas d'erreur
        setCities([
          "Dakar",
          "Touba",
          "Saint-Louis",
          "Ziguinchor",
          "Thiès",
          "Kaolack",
          "Mbour",
          "Rufisque",
          "Diourbel",
          "Saly Portudal",
        ]);
        setAirports([
          "AIBD (Aéroport Blaise Diagne)",
          "Casa",
          "Saint-Louis",
          "Ziguinchor",
        ]);
      } finally {
        setIsLoadingCities(false);
      }
    };

    fetchCities();
  }, []);

  // Fermer les popups quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showPopup !== null) {
        const target = event.target as Element;
        if (!target.closest(".field-container")) {
          setShowPopup(null);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showPopup]);

  // Mettre à jour les valeurs quand le type de trajet change
  useEffect(() => {
    if (!isLoadingCities) {
      if (tripType === "aeroport_shuttle") {
        updateFormDataForDirection(airportDirection);
      } else if (tripType === "inter_city") {
        updateFormDataForDirection(airportDirection);
      }
    }
  }, [tripType, airportDirection, isLoadingCities]);

  // Mettre à jour les valeurs de retour quand on change d'aller simple à aller-retour
  useEffect(() => {
    if (roundTrip === "round_trip") {
      updateReturnValues();
    }
  }, [roundTrip]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Préparer les paramètres de recherche
      const searchParams = new URLSearchParams();
      searchParams.append("page", "1");
      searchParams.append("pageSize", "10");

      console.log(
        "Paramètres de recherche avant API:",
        searchParams.toString()
      );

      // Trouver les IDs des villes sélectionnés
      const departureCityData = citiesData.find(
        (city) => city.name === (formData.departureCity as string)
      );
      const arrivalCityData = citiesData.find(
        (city) => city.name === (formData.arrivalCity as string)
      );

      // Ajouter les paramètres communs
      if (departureCityData) {
        searchParams.append("villeDepartId", departureCityData.id.toString());
      }
      if (arrivalCityData) {
        searchParams.append("villeArriveeId", arrivalCityData.id.toString());
      }

      // Ajouter la catégorie de véhicule
      if (formData.vehicleCategory) {
        searchParams.append(
          "vehiculeCategorie",
          formData.vehicleCategory as string
        );
      }

      // Construire l'URL de recherche selon le type de trajet
      let searchUrl = "";
      if (tripType === "aeroport_shuttle") {
        searchUrl = `https://api.mysubito.net/v1/trajet-aeroport?${searchParams.toString()}`;
      } else if (tripType === "inter_city") {
        searchUrl = `https://api.mysubito.net/v1/trajet-inter-ville?${searchParams.toString()}`;
      }

      console.log("URL de recherche:", searchUrl);
      console.log("Paramètres:", {
        formData,
        tripType,
        roundTrip,
        airportDirection,
        searchParams: searchParams.toString(),
      });

      // Appel API pour la recherche
      setIsSearching(true);
      const response = await axios.get(searchUrl);

      if (response.data.status === 200) {
        console.log("Résultats de recherche:", response.data);
        console.log("Liste des trajets:", response.data.data.list);
        console.log("Nombre de trajets:", response.data.data.list.length);
        const trajets = response.data.data.list;
        console.log(
          "Type de trajets:",
          typeof trajets,
          "Est un array:",
          Array.isArray(trajets)
        );
        setSearchResults(trajets);
        setShowResults(true);
        console.log("État searchResults mis à jour:", trajets);
      }
    } catch (error) {
      console.error("Erreur lors de la recherche:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleInputChange = (
    fieldName: string,
    value: string | Date | null
  ) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));

    // Mettre à jour automatiquement les valeurs de retour si c'est un aller-retour
    if (
      roundTrip === "round_trip" &&
      (fieldName === "departureCity" || fieldName === "arrivalCity")
    ) {
      setTimeout(() => {
        updateReturnValues();
      }, 0);
    }
  };

  const handleFieldClick = (fieldIndex: number) => {
    // Empêcher la modification des champs de retour si c'est un aller-retour
    if (roundTrip === "round_trip" && fieldIndex >= 4) {
      return;
    }
    setShowPopup(fieldIndex);
    setPopupSearch("");
  };

  const getSuggestions = (fieldIndex: number): string[] => {
    switch (fieldIndex) {
      case 0: // Point de départ
        if (tripType === "aeroport_shuttle") {
          return airportDirection === "to_airport" ? cities : airports;
        } else if (tripType === "inter_city") {
          return cities;
        }
        return cities;
      case 1: // Point d'arrivée
        if (tripType === "aeroport_shuttle") {
          return airportDirection === "to_airport" ? airports : cities;
        } else if (tripType === "inter_city") {
          return cities;
        }
        return cities;
      case 3: // Catégorie de véhicule
        return vehicleCategories;
      case 4: // Retour - Point de départ
        if (tripType === "aeroport_shuttle") {
          return airportDirection === "to_airport" ? airports : cities;
        } else if (tripType === "inter_city") {
          return cities;
        }
        return cities;
      case 5: // Retour - Point d'arrivée
        if (tripType === "aeroport_shuttle") {
          return airportDirection === "to_airport" ? cities : airports;
        } else if (tripType === "inter_city") {
          return cities;
        }
        return cities;
      default:
        return [];
    }
  };

  const getFilteredSuggestions = (
    fieldIndex: number,
    search: string
  ): string[] => {
    const all = getSuggestions(fieldIndex);
    if (!search) return all;
    return all.filter((s) => s.toLowerCase().includes(search.toLowerCase()));
  };

  const formatDateTime = (date: Date | null): string => {
    if (!date) return "2026-01-02T12:00";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const parseDateTime = (dateTimeString: string): Date => {
    return new Date(dateTimeString);
  };

  // Fonction pour formater les valeurs à afficher
  const formatDisplayValue = (
    fieldKey: string,
    value: string | Date | null
  ): string => {
    if (value === null || value === undefined) return "Sélectionner...";

    if (value instanceof Date) {
      // Formater la date pour l'affichage
      const options: Intl.DateTimeFormatOptions = {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      };
      return value.toLocaleDateString("fr-FR", options);
    }

    return value as string;
  };

  const fieldLabels = [
    "Point de départ",
    "Point d'arrivée",
    "Date et heure",
    "Véhicule",
  ];

  const returnFieldLabels = [
    "Point de départ",
    "Point d'arrivée",
    "Date et heure",
  ];

  const fieldKeys = [
    "departureCity",
    "arrivalCity",
    "dateTime",
    "vehicleCategory",
  ];
  const returnFieldKeys = [
    "returnDepartureCity",
    "returnArrivalCity",
    "returnDateTime",
  ];

  const fieldIcons = [
    <MapPin key={0} className="w-4 h-4 text-gray-400" />,
    <MapPin key={1} className="w-4 h-4 text-gray-400" />,
    <Calendar key={2} className="w-4 h-4 text-gray-400" />,
    <Icon key={3} icon="mdi:car" className="w-4 h-4 text-gray-400" />,
  ];

  const returnFieldIcons = [
    <MapPin key={4} className="w-4 h-4 text-gray-400" />,
    <MapPin key={5} className="w-4 h-4 text-gray-400" />,
    <Calendar key={6} className="w-4 h-4 text-gray-400" />,
  ];

  const renderField = (
    label: string,
    fieldKey: string,
    icon: React.ReactElement,
    fieldIndex: number,
    isReturn: boolean = false
  ) => {
    const isDateField = fieldKey.includes("dateTime");
    const adjustedFieldIndex = isReturn ? fieldIndex + 4 : fieldIndex;
    const isReturnField = isReturn && roundTrip === "round_trip";

    return (
      <div className="flex items-center">
        {fieldIndex !== 0 && (
          <div className="hidden lg:block w-px h-5 mx-1.5 bg-gray-200" />
        )}

        {isDateField ? (
          <div className="field-container flex-1 flex items-center gap-1 sm:gap-1.5 px-1 sm:px-1.5 py-1 min-w-[60px] sm:min-w-[80px] relative">
            <div className="hidden sm:block">{icon}</div>
            <div className="flex flex-col w-full">
              <span className="mb-0 text-xs sm:text-sm font-semibold text-gray-400 whitespace-nowrap">
                {label}
              </span>
              <div className="flex items-center gap-1">
                <input
                  type="datetime-local"
                  value={formatDateTime(formData[fieldKey] as Date)}
                  onChange={(e) =>
                    handleInputChange(fieldKey, parseDateTime(e.target.value))
                  }
                  className="p-0 m-0 w-full text-xs sm:text-sm font-semibold text-gray-800 bg-transparent border-none outline-none"
                />
                <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </div>
          </div>
        ) : (
          <div
            ref={(el) => {
              fieldRefs.current[adjustedFieldIndex] = el;
            }}
            className={`field-container flex-1 flex items-center gap-1 sm:gap-1.5 px-1 sm:px-1.5 py-1 min-w-[60px] sm:min-w-[80px] relative ${
              isReturnField ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            }`}
            onClick={() => handleFieldClick(adjustedFieldIndex)}
          >
            <div className="hidden sm:block">{icon}</div>
            <div className="flex flex-col w-full">
              <span className="mb-0 text-xs sm:text-sm font-semibold text-gray-400 whitespace-nowrap">
                {label}
              </span>
              <div className="flex items-center gap-2 sm:gap-5 justify-between">
                <span className="text-xs sm:text-sm font-semibold text-gray-800 whitespace-nowrap truncate">
                  {isLoadingCities &&
                  (fieldKey === "departureCity" ||
                    fieldKey === "arrivalCity") ? (
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 border-2 border-gray-300 border-t-[#f24c74] rounded-full animate-spin" />
                      <span className="text-xs sm:text-sm">Chargement...</span>
                    </div>
                  ) : (
                    formatDisplayValue(fieldKey, formData[fieldKey])
                  )}
                </span>
                {!isReturnField && (
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                )}
              </div>
            </div>

            {showPopup === adjustedFieldIndex && !isReturnField && (
              <div className="absolute z-50 bg-white left-0 right-0 border rounded-lg shadow-lg min-w-[200px] max-h-[250px] overflow-y-auto bottom-full mb-1 border-gray-200">
                <div className="space-y-1">
                  {getFilteredSuggestions(adjustedFieldIndex, popupSearch).map(
                    (suggestion, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleInputChange(fieldKey, suggestion);
                          setShowPopup(null);
                        }}
                        className="px-2 py-1 w-full text-sm text-left text-gray-700 rounded transition-colors hover:bg-red-50 hover:text-red-600 whitespace-nowrap"
                      >
                        {suggestion}
                      </button>
                    )
                  )}
                  {getFilteredSuggestions(adjustedFieldIndex, popupSearch)
                    .length === 0 && (
                    <div className="px-2 py-1 text-sm text-gray-400 whitespace-nowrap">
                      Aucune suggestion
                    </div>
                  )}
                </div>

                <div className="flex sticky bottom-0 bg-gradient-to-r text-white from-[#F24B74] to-[#F67A73] p-2 justify-between items-center mt-2">
                  <span className="text-sm font-medium text-gray-100 whitespace-nowrap">
                    Suggestions
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowPopup(null);
                    }}
                    className="text-gray-100 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full px-3 rounded-lg max-w-7xl ml-0 mt-0 sm:mt-10">
      {/* Modal des résultats de recherche */}
      {showResults && (
        <div className="fixed inset-0 bg-black/45 bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 rounded-t-lg">
              <div className="flex justify-between items-center">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                  Résultats de recherche ({searchResults.length} trajets
                  trouvés)
                </h3>
                <button
                  onClick={() => setShowResults(false)}
                  className="text-gray-500 hover:text-gray-700 p-1 sm:p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {isSearching ? (
                <div className="flex justify-center items-center py-8 sm:py-12">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 border-4 border-gray-300 border-t-[#f24c74] rounded-full animate-spin" />
                  <span className="ml-2 sm:ml-3 text-sm sm:text-base text-gray-600">
                    Recherche en cours...
                  </span>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-4 sm:space-y-6">
                  {searchResults.map((trajet) => (
                    <div
                      key={trajet.id}
                      className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition-all duration-200"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-6">
                        {/* Photo de la voiture */}
                        <div className="flex-shrink-0 self-center sm:self-start">
                          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                            {trajet.vehicule.image &&
                            trajet.vehicule.image.length > 0 ? (
                              <img
                                src={trajet.vehicule.image[0]}
                                alt={`${trajet.vehicule.marque} ${trajet.vehicule.model}`}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.src = "/images/voiture.png";
                                }}
                              />
                            ) : (
                              <img
                                src={"/assets/images/voiture.png"}
                                alt={`${trajet.vehicule.marque} ${trajet.vehicule.model}`}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.src = "/images/voiture.png";
                                }}
                              />
                            )}
                          </div>
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-4 mb-3 sm:mb-4">
                            <div className="flex items-center gap-2">
                              <Icon
                                icon="mdi:map-marker"
                                className="w-4 h-4 sm:w-5 sm:h-5 text-[#f24c74]"
                              />
                              <span className="font-medium text-gray-800 text-sm sm:text-lg">
                                {trajet.villeDepart.name}
                              </span>
                            </div>
                            <Icon
                              icon="mdi:arrow-right"
                              className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400"
                            />
                            <div className="flex items-center gap-2">
                              <Icon
                                icon="mdi:map-marker"
                                className="w-4 h-4 sm:w-5 sm:h-5 text-[#f24c74]"
                              />
                              <span className="font-medium text-gray-800 text-sm sm:text-lg">
                                {trajet.villeArrivee.name}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 sm:gap-8 text-xs sm:text-sm text-gray-600">
                            <div className="flex items-center gap-1 sm:gap-2">
                              <Icon
                                icon="mdi:car"
                                className="w-3 h-3 sm:w-4 sm:h-4"
                              />
                              <span>
                                {trajet.vehicule?.marque}{" "}
                                {trajet.vehicule?.model}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 sm:gap-2">
                              <Icon
                                icon="mdi:account-group"
                                className="w-3 h-3 sm:w-4 sm:h-4"
                              />
                              <span>
                                {trajet.vehicule?.nombrePlace || 4} places
                              </span>
                            </div>
                            <div className="flex items-center gap-1 sm:gap-2">
                              <Icon
                                icon="mdi:baggage-checked"
                                className="w-3 h-3 sm:w-4 sm:h-4"
                              />
                              <span>
                                {(trajet.vehicule?.petitBagage || 0) +
                                  (trajet.vehicule?.grandBagage || 0)}{" "}
                                bagages
                              </span>
                            </div>
                            {trajet.vehicule?.climatisation && (
                              <div className="flex items-center gap-1 sm:gap-2">
                                <Icon
                                  icon="mdi:snowflake"
                                  className="w-3 h-3 sm:w-4 sm:h-4"
                                />
                                <span>Climatisé</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="text-center sm:text-right w-full sm:w-auto">
                          <div className="text-2xl sm:text-3xl font-bold text-[#f24c74]">
                            {getTrajetPrix(trajet, "aller")} CFA
                          </div>
                          <div className="text-xs sm:text-sm text-gray-500">
                            Aller simple
                          </div>
                          {roundTrip === "round_trip" && (
                            <div className="text-lg sm:text-xl font-semibold text-gray-800 mt-1 sm:mt-2">
                              {getTrajetPrix(trajet, "retour")} CFA
                              <div className="text-xs text-gray-500">
                                Aller-retour
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-100">
                        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 text-xs sm:text-sm text-gray-600">
                          <div className="flex flex-wrap gap-3 sm:gap-6 justify-center sm:justify-start">
                            <span>Siège bébé: +{trajet.prixSiegeBebe} CFA</span>
                            <span>
                              Animal: +{trajet.prixAnimalCompagnie} CFA
                            </span>
                            <span>
                              Adresse suppl.: +
                              {trajet.prixAdresseSupplementaire} CFA
                            </span>
                          </div>
                          <button className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-medium hover:from-[#e03e5c] hover:to-[#e55a59] transition-all w-full sm:w-auto">
                            Réserver
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12 text-gray-500">
                  <Icon
                    icon="mdi:search-off"
                    className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 text-gray-300"
                  />
                  <p className="text-sm sm:text-lg">
                    Aucun trajet trouvé pour ces critères
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Blocs 1 et 2 (Haut) */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center ">
        {/* Bloc 1 : Transfert Aéroport / Inter-Villes */}

        <div className="bg-white rounded-t-4xl p-2 sm:p-3 w-full lg:w-auto">
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Type de trajet */}

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-start">
              <button
                className={`px-3 sm:px-4 py-2 flex text-xs sm:text-sm items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full font-semibold transition ${
                  tripType === "aeroport_shuttle"
                    ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                    : "bg-white-200 text-black"
                }`}
                onClick={() => setTripType("aeroport_shuttle")}
              >
                <Icon
                  icon="mdi:airport-shuttle"
                  className="w-4 h-4 sm:w-5 sm:h-5"
                />
                <span className="hidden sm:inline">Transfert Aéroport</span>
                <span className="sm:hidden">Aéroport</span>
              </button>
              <button
                className={`px-3 sm:px-4 py-2 flex text-xs sm:text-sm items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full font-semibold transition ${
                  tripType === "inter_city"
                    ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                    : "bg-white-200 bg-gray-100 shadow-xs text-black"
                }`}
                onClick={() => setTripType("inter_city")}
              >
                <Icon
                  icon="lets-icons:road-fill"
                  className="w-4 h-4 sm:w-5 sm:h-5"
                />
                <span className="hidden sm:inline">Inter-Villes</span>
                <span className="sm:hidden">Villes</span>
              </button>
            </div>
          </div>
        </div>
        {/* Direction aéroport (seulement si transfert aéroport sélectionné) */}
        {tripType === "aeroport_shuttle" && (
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 bg-white sm:rounded-t-4xl p-2 sm:p-3 justify-start w-full lg:w-auto">
            <button
              className={`px-3 sm:px-4 py-2 flex text-xs sm:text-sm items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full font-semibold transition ${
                airportDirection === "to_airport"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => {
                setAirportDirection("to_airport");
                updateFormDataForDirection("to_airport");
              }}
            >
              <Icon
                icon="mdi:airplane-takeoff"
                className="w-4 h-4 sm:w-5 sm:h-5"
              />
              <span className="hidden sm:inline">Vers l&apos;aéroport</span>
              <span className="sm:hidden">Vers</span>
            </button>
            <button
              className={`px-3 sm:px-4 py-2 flex text-xs sm:text-sm items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full font-semibold transition ${
                airportDirection === "from_airport"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => {
                setAirportDirection("from_airport");
                updateFormDataForDirection("from_airport");
              }}
            >
              <Icon
                icon="mdi:airplane-landing"
                className="w-4 h-4 sm:w-5 sm:h-5"
              />
              <span className="hidden sm:inline">Depuis l&apos;aéroport</span>
              <span className="sm:hidden">Depuis</span>
            </button>
          </div>
        )}

        {/* Bloc 2 : Aller simple / Aller Retour */}
        <div className="bg-white sm:rounded-t-4xl sm:mt-4 text-sm flex justify-center lg:justify-end w-full lg:w-auto">
          <div className="flex gap-2 sm:gap-4">
            <button
              className={`p-2 sm:p-3 px-4 sm:px-6 lg:px-10 text-xs sm:text-sm font-semibold transition ${
                roundTrip === "one_way"
                  ? "bg-gradient-to-r rounded-tl-4xl rounded-br-4xl from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setRoundTrip("one_way")}
            >
              <span className="hidden sm:inline">Aller - Simple</span>
              <span className="sm:hidden">Simple</span>
            </button>
            <button
              className={`p-2 sm:p-3 px-4 sm:px-6 lg:px-10 text-xs sm:text-sm font-semibold transition ${
                roundTrip === "round_trip"
                  ? "bg-gradient-to-r rounded-tr-4xl rounded-bl-4xl from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setRoundTrip("round_trip")}
            >
              <span className="hidden sm:inline">Aller - Retour</span>
              <span className="sm:hidden">Retour</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bloc 3 : Formulaire modernisé */}
      <div className="bg-white rounded-b-lg p-3 sm:p-4 py-4 sm:py-6 shadow-md">
        <form
          onSubmit={handleSubmit}
          className="flex relative justify-between flex-col gap-y-3 items-stretch px-2 w-full rounded-lg border-gray-200 transition-colors duration-300 bg-white/90"
        >
          {/* Première ligne - Aller */}
          <div className="flex flex-col lg:flex-row items-stretch justify-between gap-y-3 lg:gap-y-0 lg:gap-x-4 xl:gap-x-6">
            {fieldLabels.map((label, idx) => (
              <div key={`field-${idx}`} className="flex-1">
                {renderField(label, fieldKeys[idx], fieldIcons[idx], idx)}
              </div>
            ))}
            {/* Bouton de recherche */}
            <div className="flex justify-center lg:justify-end mt-4 lg:mt-0">
              <button
                type="submit"
                disabled={isSearching}
                className="bg-gradient-to-r flex items-center gap-2 from-[#f24c74] to-[#f67773] text-white font-medium px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:from-[#e03e5c] hover:to-[#e55a59] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base w-full sm:w-auto"
              >
                {isSearching ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span className="hidden sm:inline">Recherche...</span>
                    <span className="sm:hidden">...</span>
                  </>
                ) : (
                  <>
                    <Icon
                      icon="si:search-line"
                      className="w-4 h-4 sm:w-5 sm:h-5"
                    />
                    <span className="hidden sm:inline">Rechercher</span>
                    <span className="sm:hidden">Recherche</span>
                  </>
                )}
              </button>
            </div>
          </div>
          {/* Deuxième ligne - Retour (si Aller-Retour sélectionné) */}
          {roundTrip === "round_trip" && (
            <div className="flex flex-col border-t border-gray-200 pt-4 lg:flex-row gap-y-3 lg:gap-y-0 lg:gap-x-4 xl:gap-x-6">
              {returnFieldLabels.map((label, idx) => (
                <div key={`return-field-${idx}`} className="flex-1">
                  {renderField(
                    label,
                    returnFieldKeys[idx],
                    returnFieldIcons[idx],
                    idx,
                    true
                  )}
                </div>
              ))}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
