"use client";
import { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Calendar,
  Car,
  ChevronDown,
  Search,
  RotateCcw,
} from "lucide-react";

// Type pour identifier les dropdowns
type DropdownType = string | null;

// Interface pour la réponse de l'API des villes
interface VilleData {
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

interface VillesResponse {
  message: string;
  status: number;
  data: {
    list: VilleData[];
    active: number;
    total: number;
    page: number;
    pageSize: number;
  };
}

// Interfaces pour les véhicules et trajets
interface VehiculeData {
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

interface TrajetInterVilleData {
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
  villeArrivee: VilleData;
  villeDepart: VilleData;
  vehicule: VehiculeData;
}

// Interface pour les données de recherche
interface SearchData {
  tripType: "one_way" | "round_trip";
  departure: string;
  arrival: string;
  departureDate: Date | null;
  returnDate: Date | null;
  vehicle: string | null;
  tripDirection: "inter_city";
  fromAirport: boolean;
  vehiclesList?: TrajetInterVilleData[]; // Liste des véhicules disponibles
}

interface InterCitySearchProps {
  onSearch: (searchData: SearchData) => void;
}

// Icône personnalisée pour la voiture
const CarIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
  </svg>
);

// ------------------- CityDisplay (lecture seule) -------------------
function CityDisplay({
  label,
  city,
  required = false,
}: {
  label: string;
  city: string;
  required?: boolean;
}) {
  return (
    <div className="relative w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
        <span className="text-xs text-gray-500 ml-1">(automatique)</span>
      </label>
      <div className="relative w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm bg-gray-50 text-gray-900">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <span className="block truncate">
          {city || "Sélectionnez d'abord l'aller"}
        </span>
      </div>
    </div>
  );
}

// ------------------- CitySelect -------------------
function CitySelect({
  label,
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  required = false,
  selectedCity,
  onCityChange,
  excludeCity,
  cities,
}: {
  label: string;
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  required?: boolean;
  selectedCity?: string;
  onCityChange?: (city: string) => void;
  excludeCity?: string;
  cities: string[];
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(selectedCity || "");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Synchroniser l'état interne avec la prop selectedCity
  useEffect(() => {
    setSelected(selectedCity || "");
    setQuery(""); // Réinitialiser aussi la recherche
  }, [selectedCity]);

  const isOpen = activeDropdown === dropdownId;

  const filtered = cities.filter((city) =>
    city.toLowerCase().includes(query.toLowerCase())
  );

  // Fermer le dropdown si on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        if (isOpen) setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setActiveDropdown]);

  const handleToggle = () => {
    if (isOpen) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(dropdownId);
    }
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
        <span className="text-xs text-gray-500 ml-1">(Ville)</span>
      </label>
      <div
        onClick={handleToggle}
        className={`relative cursor-pointer w-full border rounded-lg pl-9 pr-8 py-2.5 text-sm bg-white hover:border-gray-300 ${
          required && !selected
            ? "border-red-300 bg-red-50"
            : "border-gray-200 text-gray-900"
        }`}
      >
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <span className="block truncate">
          {selected || "Sélectionner une ville"}
        </span>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full bg-white rounded-xl shadow-lg z-50">
          {/* Bandeau gradient */}
          <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-2 rounded-t-xl font-semibold">
            Choisir une ville
          </div>

          {/* Zone de recherche */}
          <div className="p-2 border-b flex items-center">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une ville..."
              className="w-full text-sm outline-none"
            />
          </div>

          {/* Résultats */}
          <ul className="max-h-48 overflow-y-auto">
            {filtered.map((city) => {
              const isExcluded = excludeCity === city;
              return (
                <li
                  key={city}
                  onClick={() => {
                    if (!isExcluded) {
                      setSelected(city);
                      onCityChange?.(city);
                      setActiveDropdown(null);
                    }
                  }}
                  className={`px-4 py-2 text-sm ${
                    isExcluded
                      ? "text-gray-400 cursor-not-allowed bg-gray-50"
                      : "hover:bg-gray-100 cursor-pointer"
                  }`}
                >
                  {city}
                  {isExcluded && (
                    <span className="ml-2 text-xs">(Déjà sélectionnée)</span>
                  )}
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="px-4 py-2 text-sm text-gray-400">
                Aucune ville trouvée
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

// ------------------- DateTimePicker -------------------
function DateTimePicker({
  label,
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  required = false,
  selectedDateTime,
  onDateTimeChange,
}: {
  label: string;
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  required?: boolean;
  selectedDateTime?: Date | null;
  onDateTimeChange?: (date: Date | null) => void;
}) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    selectedDateTime || null
  );
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Initialiser l'heure par défaut à 4h après maintenant
  const getDefaultHour = () => {
    const now = new Date();
    const minTime = new Date(now.getTime() + 4 * 60 * 60 * 1000);
    return minTime.getHours().toString().padStart(2, "0");
  };

  const getDefaultMinute = () => {
    const now = new Date();
    const minTime = new Date(now.getTime() + 4 * 60 * 60 * 1000);
    const minutes = minTime.getMinutes();
    // Arrondir aux quarts d'heure supérieurs
    if (minutes <= 15) return "15";
    if (minutes <= 30) return "30";
    if (minutes <= 45) return "45";
    return "00";
  };

  const [selectedHour, setSelectedHour] = useState(getDefaultHour());
  const [selectedMinute, setSelectedMinute] = useState(getDefaultMinute());

  // Synchroniser l'état interne avec la prop selectedDateTime
  useEffect(() => {
    setSelectedDate(selectedDateTime || null);
    // Réinitialiser l'heure si pas de date sélectionnée
    if (!selectedDateTime) {
      setSelectedHour(getDefaultHour());
      setSelectedMinute(getDefaultMinute());
    }
  }, [selectedDateTime]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOpen = activeDropdown === dropdownId;

  // Fermer le dropdown si on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        if (isOpen) setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setActiveDropdown]);

  const handleOpen = () => {
    setActiveDropdown(dropdownId);
  };

  // Jours de la semaine en français
  const daysOfWeek = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  // Mois en français
  const monthNames = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ];

  // Obtenir les jours du mois
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay() || 7; // Dimanche = 7

    const days = [];

    // Jours vides au début
    for (let i = 1; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Jours du mois
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const handleDateSelect = (day: number) => {
    const newDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    // Ajustement de l'heure avec correction du décalage
    newDate.setHours(parseInt(selectedHour), parseInt(selectedMinute));
    setSelectedDate(newDate);
    onDateTimeChange?.(newDate);
  };

  const isPastDate = (day: number) => {
    const today = new Date();
    const dayDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    today.setHours(0, 0, 0, 0);
    dayDate.setHours(0, 0, 0, 0);
    return dayDate < today;
  };

  const isTimeValid = (hour: string, minute: string, selectedDay?: number) => {
    if (!selectedDay) return true;

    const now = new Date();
    const selectedDateTime = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      selectedDay,
      parseInt(hour),
      parseInt(minute)
    );
    const minTime = new Date(now.getTime() + 4 * 60 * 60 * 1000); // 4h après maintenant

    return selectedDateTime >= minTime;
  };

  const getMinimumHour = () => {
    if (!selectedDate) return 0;

    const now = new Date();
    const isToday =
      selectedDate.getDate() === now.getDate() &&
      selectedDate.getMonth() === now.getMonth() &&
      selectedDate.getFullYear() === now.getFullYear();

    if (isToday) {
      const minTime = new Date(now.getTime() + 4 * 60 * 60 * 1000);
      return minTime.getHours();
    }

    return 0;
  };

  const handleMonthChange = (direction: "prev" | "next") => {
    const newMonth = new Date(currentMonth);
    if (direction === "prev") {
      newMonth.setMonth(newMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(newMonth.getMonth() + 1);
    }
    setCurrentMonth(newMonth);
  };

  const formatSelectedDateTime = () => {
    if (!selectedDate) return "Choisir une date";

    const day = selectedDate.getDate();
    const month = monthNames[selectedDate.getMonth()];
    const year = selectedDate.getFullYear();

    return `${day} ${month} ${year} à ${selectedHour}:${selectedMinute}`;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      day === selectedDate.getDate() &&
      currentMonth.getMonth() === selectedDate.getMonth() &&
      currentMonth.getFullYear() === selectedDate.getFullYear()
    );
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div
        onClick={handleOpen}
        className={`relative cursor-pointer w-full border rounded-lg pl-9 pr-3 py-2.5 text-sm bg-white hover:border-gray-300 ${
          required && !selectedDate
            ? "border-red-300 bg-red-50"
            : "border-gray-200 text-gray-900"
        }`}
      >
        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <span className="block truncate">{formatSelectedDateTime()}</span>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full max-w-[320px] bg-white rounded-xl shadow-lg z-50 right-0 md:left-0">
          <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-2 rounded-t-xl font-semibold">
            Sélectionner la date & heure
          </div>

          <div className="p-4">
            {/* Navigation du calendrier */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => handleMonthChange("prev")}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronDown className="w-5 h-5 transform rotate-90" />
              </button>
              <span className="font-semibold text-gray-800">
                {monthNames[currentMonth.getMonth()]}{" "}
                {currentMonth.getFullYear()}
              </span>
              <button
                onClick={() => handleMonthChange("next")}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronDown className="w-5 h-5 transform -rotate-90" />
              </button>
            </div>

            {/* Jours de la semaine */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-gray-500 py-1"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Grille des jours */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {days.map((day, index) => {
                const isDisabled = !day || isPastDate(day!);
                return (
                  <button
                    key={index}
                    onClick={() => day && !isDisabled && handleDateSelect(day)}
                    disabled={isDisabled}
                    className={`
                      h-8 w-8 rounded-full text-sm font-medium transition-colors
                      ${!day ? "invisible" : ""}
                      ${isDisabled ? "opacity-30 cursor-not-allowed" : ""}
                      ${isToday(day!) ? "border-2 border-pink-300" : ""}
                      ${
                        isSelected(day!)
                          ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                          : !isDisabled
                            ? "hover:bg-pink-100 text-gray-700"
                            : "text-gray-400"
                      }
                    `}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Sélection de l'heure */}
            <div className="border-t pt-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                Heure de départ
              </p>
              <p className="text-xs text-gray-500 mb-2">
                Réservation minimum 4h à l&apos;avance
              </p>
              <div className="flex gap-2 items-center">
                <select
                  value={selectedHour}
                  onChange={(e) => {
                    setSelectedHour(e.target.value);
                    if (selectedDate) {
                      const newDate = new Date(selectedDate);
                      newDate.setHours(
                        parseInt(e.target.value),
                        parseInt(selectedMinute)
                      );
                      setSelectedDate(newDate);
                      onDateTimeChange?.(newDate);
                    }
                  }}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                >
                  {Array.from({ length: 24 }, (_, i) => {
                    const minimumHour = getMinimumHour();
                    const isDisabled = !!selectedDate && i < minimumHour;

                    return (
                      <option
                        key={i}
                        value={i.toString().padStart(2, "0")}
                        disabled={isDisabled}
                        style={isDisabled ? { color: "#ccc" } : {}}
                      >
                        {i.toString().padStart(2, "0")}
                        {isDisabled ? " (Trop tôt)" : ""}
                      </option>
                    );
                  })}
                </select>
                <span className="text-gray-700 font-medium">:</span>
                <select
                  value={selectedMinute}
                  onChange={(e) => {
                    setSelectedMinute(e.target.value);
                    if (selectedDate) {
                      const newDate = new Date(selectedDate);
                      newDate.setHours(
                        parseInt(selectedHour),
                        parseInt(e.target.value)
                      );
                      setSelectedDate(newDate);
                      onDateTimeChange?.(newDate);
                    }
                  }}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                >
                  {["00", "15", "30", "45"].map((min) => {
                    const isValidTime = isTimeValid(
                      selectedHour,
                      min,
                      selectedDate?.getDate()
                    );
                    return (
                      <option
                        key={min}
                        value={min}
                        disabled={!isValidTime}
                        style={!isValidTime ? { color: "#ccc" } : {}}
                      >
                        {min}
                        {!isValidTime ? " (Trop tôt)" : ""}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            {/* Bouton Appliquer */}
            <button
              onClick={() => {
                if (selectedDate) {
                  const finalDate = new Date(selectedDate);
                  finalDate.setHours(
                    parseInt(selectedHour),
                    parseInt(selectedMinute)
                  );

                  // Vérifier si l'heure est valide (4h minimum)
                  const now = new Date();
                  const minTime = new Date(now.getTime() + 4 * 60 * 60 * 1000);

                  if (finalDate < minTime) {
                    alert(
                      "La réservation doit être effectuée au minimum 4h à l&apos;avance"
                    );
                    return;
                  }

                  setSelectedDate(finalDate);
                  onDateTimeChange?.(finalDate);
                }
                setActiveDropdown(null);
              }}
              className="mt-4 w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-2 rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Appliquer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ------------------- VehicleSelect -------------------
const vehicleTypes = [
  { key: "berline", label: "Berline" },
  { key: "suv", label: "SUV" },
  { key: "minibus", label: "Minibus" },
  { key: "bus", label: "Bus" },
  { key: "utilitaire", label: "Utilitaire" },
];

function VehicleSelect({
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  selectedVehicle,
  onVehicleChange,
  isReturnTrip = false,
  departureVehicle = null,
  isRoundTrip = false,
}: {
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  selectedVehicle?: string | null;
  onVehicleChange?: (vehicle: string | null) => void;
  isReturnTrip?: boolean;
  departureVehicle?: string | null;
  isRoundTrip?: boolean;
}) {
  const [vehicleType, setVehicleType] = useState<string | null>(
    selectedVehicle || null
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOpen = activeDropdown === dropdownId;

  // Synchroniser l'état interne avec la prop selectedVehicle
  useEffect(() => {
    setVehicleType(selectedVehicle || null);
  }, [selectedVehicle]);

  // Si c'est le retour et qu'un véhicule a été sélectionné pour l'aller, on force null pour les autres
  useEffect(() => {
    if (
      isReturnTrip &&
      departureVehicle &&
      vehicleType &&
      vehicleType !== departureVehicle
    ) {
      setVehicleType(null);
      onVehicleChange?.(null);
    }
  }, [isReturnTrip, departureVehicle, vehicleType, onVehicleChange]);

  // Fermer le dropdown si on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        if (isOpen) setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setActiveDropdown]);

  const handleVehicleTypeChange = (type: string) => {
    const newType = vehicleType === type ? null : type;
    setVehicleType(newType);
    onVehicleChange?.(newType);
  };

  const handleToggle = () => {
    if (isOpen) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(dropdownId);
    }
  };

  const summary = vehicleType
    ? vehicleTypes.find((v) => v.key === vehicleType)?.label || vehicleType
    : "Sélectionner un véhicule";

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Véhicule <span className="text-red-500">*</span>
        {isRoundTrip && (
          <span className="text-xs text-gray-500 ml-1">(aller et retour)</span>
        )}
      </label>
      <div
        onClick={handleToggle}
        className={`relative cursor-pointer w-full border rounded-lg pl-9 pr-8 py-2.5 text-sm bg-white hover:border-gray-300 ${
          !vehicleType
            ? "border-red-300 bg-red-50"
            : "border-gray-200 text-gray-900"
        }`}
      >
        <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <span className="block truncate">{summary}</span>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full max-w-[320px] bg-white rounded-xl shadow-lg z-50 right-0 md:left-0">
          <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-2 rounded-t-xl font-semibold">
            Types de véhicules
          </div>

          <div className="p-4 space-y-3">
            {vehicleTypes.map((v) => {
              const isDisabled = !!(
                isReturnTrip &&
                departureVehicle &&
                departureVehicle !== v.key
              );

              return (
                <div
                  key={v.key}
                  className={`flex justify-between items-center border-b pb-2 ${
                    isDisabled ? "opacity-50" : ""
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium">{v.label}</p>
                    {isDisabled && (
                      <p className="text-xs text-red-500">
                        Déjà sélectionné pour l&apos;aller
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      !isDisabled && handleVehicleTypeChange(v.key)
                    }
                    disabled={isDisabled}
                    className={`px-3 py-1 rounded-full text-xs ${
                      vehicleType === v.key
                        ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                        : isDisabled
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {vehicleType === v.key
                      ? "Sélectionné"
                      : isDisabled
                        ? "Indisponible"
                        : "Sélectionner"}
                  </button>
                </div>
              );
            })}

            <button
              onClick={() => setActiveDropdown(null)}
              className="mt-4 w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-2 rounded-full font-medium"
            >
              Appliquer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ------------------- Composant de formulaire Inter-villes -------------------
export default function InterCitySearchComponent({
  onSearch,
}: InterCitySearchProps) {
  const [roundTrip, setRoundTrip] = useState<"one_way" | "round_trip">(
    "one_way"
  );
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const [cities, setCities] = useState<string[]>([]);
  const [citiesData, setCitiesData] = useState<VilleData[]>([]); // Stocker les données complètes des villes
  const [loadingCities, setLoadingCities] = useState(true);

  // États pour l'aller
  const [departureCity, setDepartureCity] = useState<string>("");
  const [arrivalCity, setArrivalCity] = useState<string>("");
  const [departureDateTime, setDepartureDateTime] = useState<Date | null>(null);
  const [departureVehicle, setDepartureVehicle] = useState<string | null>(null);

  // États pour le retour
  const [returnDepartureCity, setReturnDepartureCity] = useState<string>("");
  const [returnArrivalCity, setReturnArrivalCity] = useState<string>("");
  const [returnDateTime, setReturnDateTime] = useState<Date | null>(null);

  // Validation des champs obligatoires
  const [showErrors, setShowErrors] = useState(false);

  // Récupérer les villes depuis l'API
  useEffect(() => {
    const fetchCities = async () => {
      try {
        setLoadingCities(true);
        console.log("🚀 Chargement des villes depuis l'API...");

        const response = await fetch("https://api.mysubito.net/v1/villes", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          // PAS de body pour une requête GET !
        });

        console.log("📡 Status de la réponse:", response.status);

        if (!response.ok) {
          const errorText = await response.text();
          console.error("❌ Erreur de réponse:", errorText);
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data: VillesResponse = await response.json();
        console.log("✅ Données reçues:", data);

        if (data.status === 200 && data.data && data.data.list) {
          // Filtrer pour ne garder que les villes qui ne sont pas des aéroports
          const filteredCities = data.data.list.filter(
            (ville: VilleData) => !ville.isAeroport
          );

          setCitiesData(filteredCities); // Stocker les données complètes avec les IDs
          console.log(
            `✅ ${filteredCities.length} villes (non-aéroports) chargées`
          );

          // Afficher les villes avec leurs IDs dans la console
          filteredCities.forEach((ville) => {
            console.log(`Ville: ${ville.name} (ID: ${ville.id})`);
          });

          const citiesList = filteredCities
            .map((ville: VilleData) => ville.name)
            .sort(); // Trier alphabétiquement

          setCities(citiesList);
        } else {
          throw new Error("Format de réponse invalide");
        }
      } catch (error) {
        console.error("❌ Erreur lors de la récupération des villes:", error);

        // Message d'erreur plus détaillé
        if (error instanceof Error) {
          console.error("Détails de l'erreur:", error.message);
        }

        // En cas d'erreur, utiliser une liste de villes par défaut
        setCities(["Dakar", "Mbour", "Saly Portudal"]);
        setCitiesData([
          {
            id: 1,
            name: "Dakar",
            isAeroport: false,
            statut: "ACTIVE",
          } as VilleData,
          {
            id: 3,
            name: "Mbour",
            isAeroport: false,
            statut: "ACTIVE",
          } as VilleData,
          {
            id: 4,
            name: "Saly Portudal",
            isAeroport: false,
            statut: "ACTIVE",
          } as VilleData,
        ]);
      } finally {
        setLoadingCities(false);
      }
    };

    fetchCities();
  }, []);

  // Fonction pour récupérer les véhicules depuis l'API
  const fetchVehicles = async () => {
    try {
      // Trouver les IDs des villes sélectionnées
      const departureCityData = citiesData.find(
        (city) => city.name === departureCity
      );
      const arrivalCityData = citiesData.find(
        (city) => city.name === arrivalCity
      );

      if (!departureCityData || !arrivalCityData) {
        console.error("Villes non trouvées dans les données chargées");
        console.log(
          "Villes disponibles:",
          citiesData.map((c) => `${c.name} (ID: ${c.id})`)
        );
        return [];
      }

      console.log(
        `Départ: ${departureCityData.name} (ID: ${departureCityData.id})`
      );
      console.log(
        `Arrivée: ${arrivalCityData.name} (ID: ${arrivalCityData.id})`
      );

      // Mapper le type de véhicule sélectionné avec la catégorie API
      let vehiculeCategorie = "";
      if (departureVehicle) {
        const categoryMap: { [key: string]: string } = {
          berline: "Berline",
          suv: "SUV",
          minibus: "Minivan",
          bus: "Van",
          utilitaire: "Utilitaire",
        };
        vehiculeCategorie = categoryMap[departureVehicle] || "";
        console.log(`Catégorie de véhicule: ${vehiculeCategorie}`);
      }

      // Construire l'URL avec les query parameters
      const params = new URLSearchParams({
        villeDepartId: departureCityData.id.toString(),
        villeArriveeId: arrivalCityData.id.toString(),
        vehiculeCategorie: vehiculeCategorie,
      });

      const url = `https://api.mysubito.net/v1/trajet-inter-ville?${params.toString()}`;

      console.log("🔍 Requête API trajets:", url);

      // Utiliser GET au lieu de POST
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("📡 Status de la réponse:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Erreur de réponse:", errorText);
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Réponse API trajets:", data);

      // Retourner la liste des trajets
      const vehiclesList = data.data?.list || [];
      console.log(`✅ ${vehiclesList.length} trajets/véhicules trouvés`);

      // Afficher les détails de chaque trajet
      vehiclesList.forEach((trajet: TrajetInterVilleData, index: number) => {
        console.log(`
Trajet ${index + 1}:
- ID: ${trajet.id}
- Véhicule: ${trajet.vehicule.marque} ${trajet.vehicule.model}
- Catégorie: ${trajet.vehicule.categorie}
- Prix Aller Simple: ${trajet.prixAllerSimple} FCFA
- Prix Aller-Retour: ${trajet.prixAllerRetour} FCFA
- Places: ${trajet.vehicule.nombrePlace}
- Bagages: ${trajet.vehicule.petitBagage} petits, ${trajet.vehicule.grandBagage} grands
- Climatisation: ${trajet.vehicule.climatisation ? "Oui" : "Non"}
        `);
      });

      return vehiclesList;
    } catch (error) {
      console.error("❌ Erreur lors de la récupération des véhicules:", error);
      return [];
    }
  };

  const isFormValid = () => {
    // Vérifier que les villes de départ et d'arrivée sont différentes
    const citiesDifferent =
      departureCity && arrivalCity && departureCity !== arrivalCity;

    // Vérifier que la date est au moins 4h dans le futur
    const isDateTimeValid = () => {
      if (!departureDateTime) return false;
      const now = new Date();
      const minTime = new Date(now.getTime() + 4 * 60 * 60 * 1000);
      return departureDateTime >= minTime;
    };

    const departureValid =
      citiesDifferent &&
      departureDateTime &&
      departureVehicle &&
      isDateTimeValid();

    if (roundTrip === "one_way") {
      return departureValid;
    }

    // Pour l'aller-retour, vérifier seulement la date de retour (les villes sont automatiques)
    const returnDateTimeValid =
      returnDateTime && returnDateTime > departureDateTime!;

    return departureValid && returnDateTimeValid;
  };

  // Effet pour réinitialiser les champs de retour quand on change de mode
  useEffect(() => {
    if (roundTrip === "one_way") {
      setReturnDepartureCity("");
      setReturnArrivalCity("");
      setReturnDateTime(null);
    }
  }, [roundTrip]);

  // Effet pour mettre à jour automatiquement les villes du retour (logique inversée)
  useEffect(() => {
    if (roundTrip === "round_trip") {
      // Ville de départ du retour = ville d'arrivée de l'aller
      setReturnDepartureCity(arrivalCity);
      // Ville d'arrivée du retour = ville de départ de l'aller
      setReturnArrivalCity(departureCity);
    }
  }, [departureCity, arrivalCity, roundTrip]);

  // Fonction pour réinitialiser le formulaire
  const resetForm = () => {
    setDepartureCity("");
    setArrivalCity("");
    setDepartureDateTime(null);
    setDepartureVehicle(null);
    setReturnDepartureCity("");
    setReturnArrivalCity("");
    setReturnDateTime(null);
    setShowErrors(false);
  };

  return (
    <div className="w-full rounded-3xl max-w-6xl mt-10 px-4">
      {/* Boutons Haut */}
      <div className="flex flex-col md:flex-row justify-between items-stretch gap-2">
        {/* Bloc 1 : Inter-villes */}
        <div className="bg-white rounded-t-3xl p-4 md:p-2 w-full md:w-auto">
          <div className="flex gap-2 md:gap-4 justify-center md:justify-start">
            <button className="px-3 md:px-4 py-1 rounded-full font-semibold transition text-sm md:text-base flex items-center gap-2 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white">
              <CarIcon size={16} />
              Inter-villes
            </button>
          </div>
        </div>

        {/* Bloc 2 : Aller simple / Aller retour */}
        <div className="bg-white rounded-t-3xl w-full md:w-auto flex justify-center md:justify-end">
          <div className="flex gap-0">
            <button
              className={`px-6 py-2.5 rounded-tl-3xl rounded-br-3xl font-medium transition text-sm ${
                roundTrip === "one_way"
                  ? "bg-[#ec5578] text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setRoundTrip("one_way")}
            >
              Aller - Simple
            </button>
            <button
              className={`px-6 py-2.5 rounded-tr-3xl rounded-bl-3xl font-medium transition text-sm ${
                roundTrip === "round_trip"
                  ? "bg-[#ec5578] text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setRoundTrip("round_trip")}
            >
              Aller - Retour
            </button>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <div className="bg-white rounded-b-3xl p-4 md:p-6 shadow-md">
        {loadingCities ? (
          <div className="flex justify-center items-center py-8">
            <div className="text-gray-500">Chargement des villes...</div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 md:gap-6">
            {/* Mode Aller Simple */}
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <CitySelect
                  label="Ville de départ"
                  dropdownId="depart-aller"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  required={true}
                  selectedCity={departureCity}
                  onCityChange={setDepartureCity}
                  excludeCity={arrivalCity}
                  cities={cities}
                />
                <CitySelect
                  label="Ville d'arrivée"
                  dropdownId="arrivee-aller"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  required={true}
                  selectedCity={arrivalCity}
                  onCityChange={setArrivalCity}
                  excludeCity={departureCity}
                  cities={cities}
                />
                <DateTimePicker
                  label="Date & Heure départ"
                  dropdownId="date-aller"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  required={true}
                  selectedDateTime={departureDateTime}
                  onDateTimeChange={setDepartureDateTime}
                />
                <VehicleSelect
                  dropdownId="vehicles-aller"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  selectedVehicle={departureVehicle}
                  onVehicleChange={setDepartureVehicle}
                  isRoundTrip={roundTrip === "round_trip"}
                />
              </div>
            </div>

            {roundTrip === "round_trip" && (
              <>
                <div className="border-t pt-4 md:pt-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Trajet de retour
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Les villes sont automatiquement inversées par rapport à
                    l&apos;aller
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <CityDisplay
                      label="Ville de départ"
                      city={returnDepartureCity}
                      required={true}
                    />
                    <CityDisplay
                      label="Ville d'arrivée"
                      city={returnArrivalCity}
                      required={true}
                    />
                    <DateTimePicker
                      label="Date & Heure retour"
                      dropdownId="date-retour"
                      activeDropdown={activeDropdown}
                      setActiveDropdown={setActiveDropdown}
                      required={true}
                      selectedDateTime={returnDateTime}
                      onDateTimeChange={setReturnDateTime}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Messages d'erreur */}
            {showErrors && !isFormValid() && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 font-medium">
                  Veuillez remplir tous les champs obligatoires :
                </p>
                <ul className="text-xs text-red-500 mt-2 space-y-1">
                  {!departureCity && <li>• Ville de départ (aller)</li>}
                  {!arrivalCity && <li>• Ville d&apos;arrivée (aller)</li>}
                  {departureCity &&
                    arrivalCity &&
                    departureCity === arrivalCity && (
                      <li>
                        • Les villes de départ et d&apos;arrivée doivent être
                        différentes
                      </li>
                    )}
                  {!departureDateTime && (
                    <li>• Date et heure de départ (aller)</li>
                  )}
                  {departureDateTime &&
                    departureDateTime <
                      new Date(Date.now() + 4 * 60 * 60 * 1000) && (
                      <li>
                        • La réservation doit être faite au minimum 4h à
                        l&apos;avance
                      </li>
                    )}
                  {!departureVehicle && (
                    <li>• Type de véhicule (aller et retour)</li>
                  )}
                  {roundTrip === "round_trip" && !returnDateTime && (
                    <li>• Date et heure de retour</li>
                  )}
                  {roundTrip === "round_trip" &&
                    returnDateTime &&
                    departureDateTime &&
                    returnDateTime <= departureDateTime && (
                      <li>
                        • La date de retour doit être après la date d&apos;aller
                      </li>
                    )}
                </ul>
              </div>
            )}

            {/* Boutons de recherche et réinitialiser */}
            <div className="mt-4 flex gap-3 justify-center md:justify-end">
              <button
                onClick={resetForm}
                className="bg-gray-200 text-gray-700 font-medium px-6 py-3 rounded-full hover:bg-gray-300 transition-colors text-base flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Réinitialiser
              </button>
              <button
                onClick={async () => {
                  if (!isFormValid()) {
                    setShowErrors(true);
                    alert("Veuillez remplir tous les champs obligatoires");
                    return;
                  }

                  setShowErrors(false);

                  console.log("🚀 Début de la recherche de véhicules...");

                  // Récupérer les véhicules disponibles
                  const vehiclesList = await fetchVehicles();

                  console.log(
                    `📊 Résultat: ${vehiclesList.length} véhicules trouvés`
                  );

                  const searchDataObj: SearchData = {
                    tripType: roundTrip,
                    departure: departureCity,
                    arrival: arrivalCity,
                    departureDate: departureDateTime,
                    returnDate: returnDateTime,
                    vehicle: departureVehicle,
                    tripDirection: "inter_city",
                    fromAirport: false,
                    vehiclesList: vehiclesList, // Ajouter la liste des véhicules
                  };

                  console.log(
                    "📤 Envoi des données au composant parent:",
                    searchDataObj
                  );

                  // Remonter les données de recherche au composant parent
                  if (onSearch && typeof onSearch === "function") {
                    onSearch(searchDataObj);
                  } else {
                    console.error(
                      "onSearch prop is not defined or is not a function"
                    );
                    console.log("Search data:", searchDataObj);
                  }
                }}
                className={`font-medium px-8 py-3 rounded-full transition-opacity text-base ${
                  isFormValid()
                    ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white hover:opacity-90"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
                disabled={!isFormValid()}
              >
                Rechercher
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
