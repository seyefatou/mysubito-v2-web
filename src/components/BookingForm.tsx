"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { X, Calendar, MapPin, Users, ChevronDown } from "lucide-react";
import { Separator } from "@radix-ui/react-separator";

export default function BookingForm() {
  const [tripType, setTripType] = useState<"aeroport_shuttle" | "inter_city">(
    "aeroport_shuttle"
  );
  const [roundTrip, setRoundTrip] = useState<"one_way" | "round_trip">(
    "one_way"
  );

  // États pour la gestion des popups et suggestions
  const [showPopup, setShowPopup] = useState<number | null>(null);
  const [popupSearch, setPopupSearch] = useState<string>("");
  const [formData, setFormData] = useState<{
    [key: string]: string | Date | null;
  }>({
    departureCity: "Dakar",
    arrivalCity: "AIBD (Aéroport...)",
    dateTime: new Date(2026, 0, 2, 12, 0), // 2 janvier 2026, 12h00
    passengers: "3 adultes",
    // Champs pour le retour
    returnDepartureCity: "AIBD (Aéroport...)",
    returnArrivalCity: "Dakar",
    returnDateTime: new Date(2026, 0, 5, 12, 0), // 5 janvier 2026, 12h00
  });

  const fieldRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Données statiques pour les suggestions
  const cities = [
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
  ];

  const airports = [
    "AIBD (Aéroport Blaise Diagne)",
    "Casa",
    "Saint-Louis",
    "Ziguinchor",
  ];

  const passengerOptions = [
    "1 adulte",
    "2 adultes",
    "3 adultes",
    "4 adultes",
    "2 adultes, 1 enfant",
    "2 adultes, 2 enfants",
    "3 adultes, 1 enfant",
    "4 enfants",
  ];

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted", { formData, tripType, roundTrip });
  };

  const handleInputChange = (
    fieldName: string,
    value: string | Date | null
  ) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleFieldClick = (fieldIndex: number) => {
    setShowPopup(fieldIndex);
    setPopupSearch("");
  };

  const getSuggestions = (fieldIndex: number): string[] => {
    switch (fieldIndex) {
      case 0: // Point de départ
        return tripType === "aeroport_shuttle" ? cities : cities;
      case 1: // Point d'arrivée
        return tripType === "aeroport_shuttle" ? airports : cities;
      case 3: // Personnes
        return passengerOptions;
      case 4: // Retour - Point de départ
        return tripType === "aeroport_shuttle" ? airports : cities;
      case 5: // Retour - Point d'arrivée
        return tripType === "aeroport_shuttle" ? cities : cities;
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
    "Personnes",
  ];

  const returnFieldLabels = [
    "Point de départ",
    "Point d'arrivée",
    "Date et heure",
  ];

  const fieldKeys = ["departureCity", "arrivalCity", "dateTime", "passengers"];
  const returnFieldKeys = [
    "returnDepartureCity",
    "returnArrivalCity",
    "returnDateTime",
  ];

  const fieldIcons = [
    <MapPin key={0} className="w-4 h-4 text-gray-400" />,
    <MapPin key={1} className="w-4 h-4 text-gray-400" />,
    <Calendar key={2} className="w-4 h-4 text-gray-400" />,
    <Users key={3} className="w-4 h-4 text-gray-400" />,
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

    return (
      <div className="flex items-center">
        {fieldIndex !== 0 && (
          <div className="hidden md:block w-px h-5 mx-1.5 bg-gray-200" />
        )}

        {isDateField ? (
          <div className="field-container flex-1 flex items-center gap-1.5 px-1.5 py-1 min-w-[80px] relative">
            {icon}
            <div className="flex flex-col">
              <span className="mb-0 text-sm font-semibold text-gray-400">
                {label}
              </span>
              <div className="flex items-center gap-1">
                <input
                  type="datetime-local"
                  value={formatDateTime(formData[fieldKey] as Date)}
                  onChange={(e) =>
                    handleInputChange(fieldKey, parseDateTime(e.target.value))
                  }
                  className="p-0 m-0 w-full text-sm font-semibold text-gray-800 bg-transparent border-none outline-none"
                />
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>
        ) : (
          <div
            ref={(el) => {
              fieldRefs.current[adjustedFieldIndex] = el;
            }}
            className="field-container flex-1 flex items-center gap-1.5 px-1.5 py-1 min-w-[80px] relative cursor-pointer"
            onClick={() => handleFieldClick(adjustedFieldIndex)}
          >
            {icon}
            <div className="flex flex-col">
              <span className="mb-0 text-sm font-semibold text-gray-400">
                {label}
              </span>
              <div className="flex items-center gap-5 justify-between">
                <span className="text-sm font-semibold text-gray-800">
                  {formatDisplayValue(fieldKey, formData[fieldKey])}
                </span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            {showPopup === adjustedFieldIndex && (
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
                        className="px-2 py-1 w-full text-sm text-left text-gray-700 rounded transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        {suggestion}
                      </button>
                    )
                  )}
                  {getFilteredSuggestions(adjustedFieldIndex, popupSearch)
                    .length === 0 && (
                    <div className="px-2 py-1 text-sm text-gray-400">
                      Aucune suggestion
                    </div>
                  )}
                </div>

                <div className="flex sticky bottom-0 bg-gradient-to-r text-white from-[#F24B74] to-[#F67A73] p-2 justify-between items-center mt-2">
                  <span className="text-sm font-medium text-gray-100">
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
    <div className="w-full px-3 rounded-lg max-w-6xl ml-0 mt-10">
      {/* Blocs 1 et 2 (Haut) */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Bloc 1 : Transfert Aéroport / Inter-Villes */}
        <div className="bg-white rounded-t-4xl p-3">
          <div className="flex gap-4 justify-start">
            <button
              className={`px-4 py-2 flex text-sm items-center gap-2 whitespace-nowrap rounded-full font-semibold transition ${
                tripType === "aeroport_shuttle"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setTripType("aeroport_shuttle")}
            >
              <Icon icon="mdi:airport-shuttle" />
              Transfert Aéroport
            </button>
            <button
              className={`px-4 py-2 flex text-sm items-center gap-2 whitespace-nowrap rounded-full font-semibold transition ${
                tripType === "inter_city"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 bg-gray-50 shadow-xs text-black"
              }`}
              onClick={() => setTripType("inter_city")}
            >
              <Icon icon="lets-icons:road-fill" />
              Inter-Villes
            </button>
          </div>
        </div>

        {/* Bloc 2 : Aller simple / Aller Retour */}
        <div className="bg-white rounded-t-4xl mt-4 text-sm flex justify-end">
          <div className="flex gap-4">
            <button
              className={`p-3 px-10 font-semibold transition ${
                roundTrip === "one_way"
                  ? "bg-gradient-to-r rounded-tl-4xl rounded-br-4xl from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setRoundTrip("one_way")}
            >
              Aller - Simple
            </button>
            <button
              className={`p-3 px-10 font-semibold transition ${
                roundTrip === "round_trip"
                  ? "bg-gradient-to-r rounded-tr-4xl rounded-bl-4xl from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setRoundTrip("round_trip")}
            >
              Aller - Retour
            </button>
          </div>
        </div>
      </div>

      {/* Bloc 3 : Formulaire modernisé */}
      <div className="bg-white rounded-b-lg p-4 py-6 shadow-md">
        <form
          onSubmit={handleSubmit}
          className="flex relative justify-between flex-col gap-y-3 items-stretch px-2 w-full rounded-lg border-gray-200 transition-colors duration-300 bg-white/90"
        >
          {/* Première ligne - Aller */}
          <div className="flex flex-col   md:flex-row items-center justify-between gap-y-3 md:gap-y-0 md:gap-x-6">
            {fieldLabels.map((label, idx) => (
              <div key={`field-${idx}`}>
                {renderField(label, fieldKeys[idx], fieldIcons[idx], idx)}
              </div>
            ))}
            {/* Bouton de recherche */}
            <div className="flex justify-center md:justify-end ">
              <button
                type="submit"
                className="bg-gradient-to-r flex items-center gap-2 from-[#f24c74] to-[#f67773] text-white font-medium px-6 py-3 rounded-full hover:from-[#e03e5c] hover:to-[#e55a59] transition-all shadow-lg"
              >
                <Icon icon="si:search-line" />
                Rechercher
              </button>
            </div>
          </div>
          {/* Deuxième ligne - Retour (si Aller-Retour sélectionné) */}
          {roundTrip === "round_trip" && (
            <div className="flex flex-col border-t border-gray-200 pt-4 md:flex-row gap-y-3 md:gap-y-0 md:gap-x-6">
              {returnFieldLabels.map((label, idx) => (
                <div key={`return-field-${idx}`}>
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
