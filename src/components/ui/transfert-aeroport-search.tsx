import { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import {
  MapPin,
  Calendar,
  Car,
  ChevronDown,
  Search,
  Plane,
  AlertCircle,
  X,
  RotateCcw,
  Lock,
} from "lucide-react";

// Type pour identifier les dropdowns
type DropdownType = string | null;

// Interface pour les locations (villes/aéroports) depuis l'API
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

// Interface pour la réponse de l'API villes
interface VillesAPIResponse {
  message: string;
  status: number;
  data: {
    list: Location[];
    active: number;
    total: number;
    page: number;
    pageSize: number;
  };
}

// Interface pour la réponse de l'API trajets
interface TrajetsAPIResponse {
  message: string;
  status: number;
  data: {
    list: TrajetAeroport[];
    active: number;
    total: number;
    page: number;
    pageSize: number;
  };
}

// ------------------- AirportSelect Component -------------------
function AirportSelect({
  label,
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  isAirport = true,
  value,
  onChange,
  required = false,
  error = false,
  showDivider = false,
  locations = [],
  isLoading = false,
  disabled = false,
}: {
  label: string;
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  isAirport?: boolean;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: boolean;
  showDivider?: boolean;
  locations: Location[];
  isLoading?: boolean;
  disabled?: boolean;
}) {
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const isOpen = activeDropdown === dropdownId;

  // Filtrer les locations selon le type (aéroport ou ville)
  const filteredLocations = locations.filter(
    (loc) =>
      loc.isAeroport === isAirport &&
      loc.statut === "ACTIVE" &&
      loc.name.toLowerCase().includes(query.toLowerCase())
  );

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
    if (disabled) return; // Ne pas ouvrir si désactivé

    if (isOpen) {
      setActiveDropdown(null);
      setQuery("");
    } else {
      setActiveDropdown(dropdownId);
      setQuery("");
    }
  };

  const handleSelect = (location: string) => {
    onChange(location);
    setActiveDropdown(null);
    setQuery("");
  };

  const placeholder = isAirport
    ? "Sélectionner un aéroport"
    : "Sélectionner une ville";
  const title = isAirport ? "Choisir un aéroport" : "Choisir une ville";

  return (
    <div className="flex items-center flex-1">
      {showDivider && (
        <div className="hidden md:block w-px h-10 mx-1.5 bg-gray-200" />
      )}

      <div className="field-container w-full relative" ref={dropdownRef}>
        <div
          onClick={handleToggle}
          className={`flex items-center gap-1.5 px-3 py-2 w-full rounded-lg transition-all ${
            disabled
              ? " cursor-not-allowed opacity-60"
              : error
                ? "bg-red-50 border border-red-300 cursor-pointer"
                : "bg-white hover:bg-gray-50 cursor-pointer"
          }`}
        >
          <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs font-semibold text-gray-400 truncate flex items-center gap-1">
              {label}
              {required && !disabled && (
                <span className="text-red-500 ml-0.5">*</span>
              )}
            </span>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-sm font-semibold truncate ${!value ? "text-gray-400" : disabled ? "text-gray-600" : "text-gray-800"}`}
                title={value || placeholder}
              >
                {value || placeholder}
              </span>
              {disabled ? (
                <Lock className="w-4 h-4 text-gray-400 flex-shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
              )}
            </div>
          </div>
        </div>

        {isOpen && (
          <>
            {/* Overlay mobile */}
            {isMobile && (
              <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={() => setActiveDropdown(null)}
              />
            )}

            <div
              className={`${
                isMobile
                  ? "fixed bottom-0 left-0 right-0 rounded-t-2xl max-h-[70vh] transition-transform transform translate-y-0"
                  : "absolute mt-2 w-full rounded-xl"
              } bg-white shadow-lg z-50`}
            >
              <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-3 sm:py-2 rounded-t-2xl sm:rounded-t-xl font-semibold flex items-center justify-between">
                {title}
                {isMobile && (
                  <button
                    onClick={() => setActiveDropdown(null)}
                    className="p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="p-3 sm:p-2 border-b flex items-center">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher..."
                  className="w-full text-sm outline-none"
                  autoFocus={isMobile}
                />
              </div>

              <ul className="max-h-60 sm:max-h-48 overflow-y-auto">
                {isLoading ? (
                  <li className="px-4 py-3 sm:py-2 text-sm text-gray-400 text-center">
                    Chargement des villes...
                  </li>
                ) : filteredLocations.length > 0 ? (
                  filteredLocations.map((loc) => (
                    <li
                      key={loc.id}
                      onClick={() => handleSelect(loc.name)}
                      className="px-4 py-3 sm:py-2 hover:bg-gray-100 active:bg-gray-200 cursor-pointer text-sm border-b sm:border-0"
                    >
                      {loc.name}
                      {loc.pays && (
                        <span className="text-xs text-gray-500 ml-2">
                          ({loc.pays})
                        </span>
                      )}
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-3 sm:py-2 text-sm text-gray-400 text-center">
                    Aucun résultat
                  </li>
                )}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ------------------- DateTimePicker Component -------------------
function DateTimePicker({
  label,
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  value,
  onChange,
  required = false,
  error = false,
  minDate = null,
  showDivider = false,
}: {
  label: string;
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  value: Date | null;
  onChange: (date: Date) => void;
  required?: boolean;
  error?: boolean;
  minDate?: Date | null;
  showDivider?: boolean;
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState(() => {
    if (value) {
      return value.getHours().toString().padStart(2, "0");
    }
    const now = new Date();
    const minTime = now.getTime() + 4 * 60 * 60 * 1000;
    return new Date(minTime).getHours().toString().padStart(2, "0");
  });
  const [selectedMinute, setSelectedMinute] = useState(() => {
    if (value) {
      return value.getMinutes().toString().padStart(2, "0");
    }
    return "00";
  });
  const [tempSelectedDay, setTempSelectedDay] = useState<number | null>(() => {
    if (value) {
      return value.getDate();
    }
    return null;
  });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const isOpen = activeDropdown === dropdownId;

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

  // Synchroniser les heures/minutes quand la valeur change
  useEffect(() => {
    if (value) {
      const hours = value.getHours();
      const minutes = value.getMinutes();

      setSelectedHour(hours.toString().padStart(2, "0"));

      // Arrondir aux 15 minutes les plus proches
      let roundedMinutes;
      if (minutes < 8) roundedMinutes = 0;
      else if (minutes < 23) roundedMinutes = 15;
      else if (minutes < 38) roundedMinutes = 30;
      else if (minutes < 53) roundedMinutes = 45;
      else {
        roundedMinutes = 0;
        // Si on arrondit à l'heure suivante
        const newHour = (hours + 1) % 24;
        setSelectedHour(newHour.toString().padStart(2, "0"));
      }

      setSelectedMinute(roundedMinutes.toString().padStart(2, "0"));
    }
  }, [value]);

  const handleOpen = () => {
    setActiveDropdown(dropdownId);
  };

  const daysOfWeek = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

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

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay() || 7;

    const days = [];

    for (let i = 1; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  // Vérifier si une date est désactivée
  const isDateDisabled = (day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const checkDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    checkDate.setHours(0, 0, 0, 0);

    // Désactiver les dates avant aujourd'hui
    if (checkDate < today) return true;

    // Si une date minimum est définie (pour le retour), vérifier
    if (minDate) {
      const minDateOnly = new Date(minDate);
      minDateOnly.setHours(0, 0, 0, 0);
      if (checkDate < minDateOnly) return true;
    }

    return false;
  };

  // Obtenir les heures disponibles
  const getAvailableHours = (checkDate?: Date) => {
    const dateToCheck = checkDate || value;
    if (!dateToCheck) return Array.from({ length: 24 }, (_, i) => i);

    const today = new Date();
    const selectedDate = new Date(dateToCheck);
    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    // Si ce n'est pas aujourd'hui, toutes les heures sont disponibles
    if (selectedDate.getTime() !== today.getTime()) {
      return Array.from({ length: 24 }, (_, i) => i);
    }

    // Si c'est aujourd'hui, seules les heures 4h après l'heure actuelle sont disponibles
    const currentTime = new Date();
    const minTime = currentTime.getTime() + 4 * 60 * 60 * 1000; // +4 heures
    const minHour = new Date(minTime).getHours();

    if (minHour >= 24) {
      // Si on dépasse minuit, aucune heure n'est disponible pour aujourd'hui
      return [];
    }

    return Array.from({ length: 24 - minHour }, (_, i) => minHour + i);
  };

  // Obtenir les minutes disponibles
  const getAvailableMinutes = (hour: number) => {
    const today = new Date();
    const selectedDate = new Date(value || today);
    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    // Si ce n'est pas aujourd'hui, toutes les minutes sont disponibles
    if (selectedDate.getTime() !== today.getTime()) {
      return ["00", "15", "30", "45"];
    }

    const currentTime = new Date();
    const minTime = currentTime.getTime() + 4 * 60 * 60 * 1000; // +4 heures
    const minHour = new Date(minTime).getHours();
    const minMinute = new Date(minTime).getMinutes();

    // Si l'heure sélectionnée est après l'heure minimum, toutes les minutes sont disponibles
    if (hour > minHour) {
      return ["00", "15", "30", "45"];
    }

    // Si c'est l'heure minimum, filtrer les minutes
    if (hour === minHour) {
      const availableMinutes = [];
      for (const min of ["00", "15", "30", "45"]) {
        if (parseInt(min) >= minMinute) {
          availableMinutes.push(min);
        }
      }

      // Si aucune minute n'est disponible dans cette heure, retourner un tableau vide
      return availableMinutes.length > 0 ? availableMinutes : ["00"];
    }

    return ["00", "15", "30", "45"];
  };

  const handleDateSelect = (day: number) => {
    if (isDateDisabled(day)) return;

    setTempSelectedDay(day);

    const newDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    const today = new Date();
    const selectedDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    // Si c'est aujourd'hui, on doit initialiser l'heure et les minutes correctement
    if (selectedDate.getTime() === today.getTime()) {
      const currentTime = new Date();
      const minTime = currentTime.getTime() + 4 * 60 * 60 * 1000; // +4 heures
      const minDate = new Date(minTime);
      const minHour = minDate.getHours();
      const minMinute = minDate.getMinutes();

      // Définir l'heure minimum
      let hourToSet = minHour;
      let minuteToSet = "00";

      // Trouver la prochaine minute valide (00, 15, 30, 45)
      const validMinutes = ["00", "15", "30", "45"];
      let foundValidMinute = false;

      for (const min of validMinutes) {
        if (parseInt(min) >= minMinute) {
          minuteToSet = min;
          foundValidMinute = true;
          break;
        }
      }

      // Si aucune minute valide dans cette heure, passer à l'heure suivante
      if (!foundValidMinute && minHour < 23) {
        hourToSet = minHour + 1;
        minuteToSet = "00";
      } else if (!foundValidMinute && minHour >= 23) {
        // Si on est trop tard dans la journée, on ne peut pas sélectionner aujourd'hui
        return;
      }

      setSelectedHour(hourToSet.toString().padStart(2, "0"));
      setSelectedMinute(minuteToSet);
    } else {
      // Pour les autres jours, utiliser les valeurs par défaut ou courantes
      const availableHours = getAvailableHours(newDate);
      if (availableHours.length > 0) {
        const currentHour = parseInt(selectedHour);
        if (!availableHours.includes(currentHour)) {
          setSelectedHour(availableHours[0].toString().padStart(2, "0"));
          setSelectedMinute("00");
        }
      }
    }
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
    if (!value) return "Choisir une date";

    const day = value.getDate();
    const month = monthNames[value.getMonth()];
    const year = value.getFullYear();
    const hours = value.getHours().toString().padStart(2, "0");
    const minutes = value.getMinutes().toString().padStart(2, "0");

    return isMobile
      ? `${day.toString().padStart(2, "0")}/${(value.getMonth() + 1).toString().padStart(2, "0")}/${year} ${hours}:${minutes}`
      : `${day} ${month} ${year} à ${hours}:${minutes}`;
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
    if (!value && !tempSelectedDay) return false;
    const dayToCheck = tempSelectedDay || (value ? value.getDate() : null);
    return (
      day === dayToCheck &&
      currentMonth.getMonth() ===
        (value ? value.getMonth() : currentMonth.getMonth()) &&
      currentMonth.getFullYear() ===
        (value ? value.getFullYear() : currentMonth.getFullYear())
    );
  };

  const days = getDaysInMonth(currentMonth);
  const availableHours = getAvailableHours(value || undefined);

  return (
    <div className="flex items-center flex-1">
      {showDivider && (
        <div className="hidden md:block w-px h-10 mx-1.5 bg-gray-200" />
      )}

      <div className="field-container w-full relative" ref={dropdownRef}>
        <div
          onClick={handleOpen}
          className={`flex items-center gap-1.5 px-3 py-2 w-full cursor-pointer rounded-lg transition-all ${
            error
              ? "bg-red-50 border border-red-300"
              : "bg-white hover:bg-gray-50 "
          }`}
        >
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs font-semibold text-gray-400 truncate">
              {label}
              {required && <span className="text-red-500 ml-0.5">*</span>}
            </span>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-sm font-semibold truncate ${!value ? "text-gray-400" : "text-gray-800"}`}
                title={formatSelectedDateTime()}
              >
                {formatSelectedDateTime()}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </div>
          </div>
        </div>

        {isOpen && (
          <>
            {/* Overlay mobile */}
            {isMobile && (
              <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={() => setActiveDropdown(null)}
              />
            )}

            <div
              className={`${
                isMobile
                  ? "fixed bottom-0 left-0 right-0 rounded-t-2xl  max-h-[85vh] transition-transform transform translate-y-0"
                  : "absolute mt-2 w-full min-w-[780px] rounded-xl right-0 md:left-0 z-[9999] bottom-0 left-0 "
              } bg-white shadow-lg z-50`}
            >
              <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-3 sm:py-2 rounded-t-2xl sm:rounded-t-xl font-semibold flex items-center justify-between">
                Sélectionner la date & heure
                {isMobile && (
                  <button
                    onClick={() => setActiveDropdown(null)}
                    className="p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="p-4 overflow-y-auto max-h-[calc(85vh-60px)] sm:max-h-[500px]">
                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={() => handleMonthChange("prev")}
                    className="p-2 sm:p-1 hover:bg-gray-100 rounded-full"
                  >
                    <ChevronDown className="w-5 h-5 transform rotate-90" />
                  </button>
                  <span className="font-semibold text-gray-800 text-sm sm:text-base">
                    {monthNames[currentMonth.getMonth()]}{" "}
                    {currentMonth.getFullYear()}
                  </span>
                  <button
                    onClick={() => handleMonthChange("next")}
                    className="p-2 sm:p-1 hover:bg-gray-100 rounded-full"
                  >
                    <ChevronDown className="w-5 h-5 transform -rotate-90" />
                  </button>
                </div>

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

                <div className="grid grid-cols-7 gap-2 mb-4">
                  {days.map((day, index) => (
                    <button
                      key={index}
                      onClick={() => day && handleDateSelect(day)}
                      disabled={!day || isDateDisabled(day)}
                      className={`
                        h-10 w-10 sm:h-9 sm:w-9 rounded-full text-sm font-medium transition-colors
                        ${!day ? "invisible" : ""}
                        ${isDateDisabled(day!) ? "bg-gray-100 text-gray-400 cursor-not-allowed" : ""}
                        ${isToday(day!) && !isDateDisabled(day!) ? "border-2 border-pink-300" : ""}
                        ${
                          isSelected(day!) && !isDateDisabled(day!)
                            ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                            : !isDateDisabled(day!)
                              ? "hover:bg-pink-100 active:bg-pink-200 text-gray-700"
                              : ""
                        }
                      `}
                    >
                      {day}
                    </button>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm font-medium text-gray-700 mb-3">
                    Heure de départ
                  </p>

                  {availableHours.length === 0 ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
                      <AlertCircle className="inline-block w-4 h-4 mr-2" />
                      Aucune heure disponible pour aujourd&apos;hui. Veuillez
                      sélectionner une date ultérieure.
                    </div>
                  ) : (
                    <div className="flex gap-2 items-center">
                      <select
                        value={selectedHour}
                        onChange={(e) => {
                          setSelectedHour(e.target.value);
                          // Vérifier et ajuster les minutes si nécessaire
                          const availableMinutes = getAvailableMinutes(
                            parseInt(e.target.value)
                          );
                          if (
                            !availableMinutes.includes(selectedMinute) &&
                            availableMinutes.length > 0
                          ) {
                            setSelectedMinute(availableMinutes[0]);
                          }
                        }}
                        className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
                      >
                        {availableHours.map((hour) => (
                          <option
                            key={hour}
                            value={hour.toString().padStart(2, "0")}
                          >
                            {hour.toString().padStart(2, "0")}
                          </option>
                        ))}
                      </select>
                      <span className="text-gray-700 font-medium text-lg">
                        :
                      </span>
                      <select
                        value={selectedMinute}
                        onChange={(e) => {
                          setSelectedMinute(e.target.value);
                        }}
                        className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
                      >
                        {getAvailableMinutes(parseInt(selectedHour)).length >
                        0 ? (
                          getAvailableMinutes(parseInt(selectedHour)).map(
                            (min) => (
                              <option key={min} value={min}>
                                {min}
                              </option>
                            )
                          )
                        ) : (
                          <option value="00">00</option>
                        )}
                      </select>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    // Créer la date finale avec les heures et minutes sélectionnées
                    const dayToUse =
                      tempSelectedDay ||
                      (value ? value.getDate() : new Date().getDate());
                    const finalDate = new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth(),
                      dayToUse,
                      parseInt(selectedHour),
                      parseInt(selectedMinute),
                      0,
                      0
                    );
                    onChange(finalDate);
                    setActiveDropdown(null);
                  }}
                  className="mt-4 w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                  Appliquer
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ------------------- VehicleCategorySelect Component -------------------
const vehicleCategories = [
  { id: "sedan", name: "Standard" },
  { id: "monospace", name: "Monospace" },
  { id: "monospace+", name: "Monospace +" },
  { id: "van", name: "Van" },
  { id: "minibus", name: "Minibus" },
];

function VehicleCategorySelect({
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  value,
  onChange,
  required = false,
  error = false,
  showDivider = false,
}: {
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  value: string;
  onChange: (categoryId: string) => void;
  required?: boolean;
  error?: boolean;
  showDivider?: boolean;
}) {
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const isOpen = activeDropdown === dropdownId;
  const selectedCategory = vehicleCategories.find((cat) => cat.id === value);
  const displayText = selectedCategory
    ? selectedCategory.name
    : "Sélectionner une catégorie";

  const filtered = vehicleCategories.filter((cat) =>
    cat.name.toLowerCase().includes(query.toLowerCase())
  );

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

  const handleSelect = (categoryId: string) => {
    onChange(categoryId);
    setActiveDropdown(null);
    setQuery("");
  };

  return (
    <div className="flex items-center flex-1">
      {showDivider && (
        <div className="hidden md:block w-px h-10 mx-1.5 bg-gray-200" />
      )}

      <div className="field-container w-full relative" ref={dropdownRef}>
        <div
          onClick={handleToggle}
          className={`flex items-center gap-1.5 px-3 py-2 w-full cursor-pointer rounded-lg transition-all ${
            error
              ? "bg-red-50 border border-red-300"
              : "bg-white hover:bg-gray-50 "
          }`}
        >
          <Car className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs font-semibold text-gray-400 truncate">
              Catégorie de véhicule
              {required && <span className="text-red-500 ml-0.5">*</span>}
            </span>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-sm font-semibold truncate ${!value ? "text-gray-400" : "text-gray-800"}`}
                title={displayText}
              >
                {displayText}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </div>
          </div>
        </div>

        {isOpen && (
          <>
            {/* Overlay mobile */}
            {isMobile && (
              <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={() => setActiveDropdown(null)}
              />
            )}

            <div
              className={`${
                isMobile
                  ? "fixed bottom-0 left-0 right-0 rounded-t-2xl max-h-[85vh] transition-transform transform translate-y-0"
                  : "absolute mt-2 w-full max-w-[380px] rounded-xl right-0 md:left-0"
              } bg-white shadow-lg z-50`}
            >
              <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-3 sm:py-2 rounded-t-2xl sm:rounded-t-xl font-semibold flex items-center justify-between">
                Choisir une catégorie
                {isMobile && (
                  <button
                    onClick={() => setActiveDropdown(null)}
                    className="p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="p-3 sm:p-2 border-b flex items-center">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher..."
                  className="w-full text-sm outline-none"
                  autoFocus={isMobile}
                />
              </div>

              <ul className="max-h-60 sm:max-h-48 overflow-y-auto">
                {filtered.map((category) => (
                  <li
                    key={category.id}
                    onClick={() => handleSelect(category.id)}
                    className="px-4 py-3 sm:py-2 hover:bg-gray-100 active:bg-gray-200 cursor-pointer text-sm border-b sm:border-0"
                  >
                    {category.name}
                  </li>
                ))}
                {filtered.length === 0 && (
                  <li className="px-4 py-3 sm:py-2 text-sm text-gray-400 text-center">
                    Aucun résultat
                  </li>
                )}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ------------------- Main Component -------------------
interface TransferSearchComponentProps {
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

export default function TransferSearchComponent({
  onSearchSubmit,
}: TransferSearchComponentProps) {
  const [tripType, setTripType] = useState<"aeroport" | "inter_city">(
    "aeroport"
  );
  const [roundTrip, setRoundTrip] = useState<"one_way" | "round_trip">(
    "one_way"
  );
  const [airportDirection, setAirportDirection] = useState<
    "to_airport" | "from_airport"
  >("to_airport");
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const [invertDepartureArrival, setInvertDepartureArrival] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  // États pour les locations
  const [locations, setLocations] = useState<Location[]>([]);
  const [isLoadingLocations, setIsLoadingLocations] = useState(true);
  const [locationsError, setLocationsError] = useState<string | null>(null);

  // État pour stocker la liste des véhicules trouvés
  const [vehiculeliste, setVehiculeliste] = useState<TrajetAeroport[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // États pour les champs
  const [departureAller, setDepartureAller] = useState("");
  const [arrivalAller, setArrivalAller] = useState("");
  const [dateAller, setDateAller] = useState<Date | null>(null);
  const [vehicleCategory, setVehicleCategory] = useState("");

  const [departureRetour, setDepartureRetour] = useState("");
  const [arrivalRetour, setArrivalRetour] = useState("");
  const [dateRetour, setDateRetour] = useState<Date | null>(null);

  // Charger les villes depuis l'API
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setIsLoadingLocations(true);
        setLocationsError(null);

        console.log("🚀 Chargement des villes depuis l'API...");

        const response = await fetch("https://api.mysubito.net/v1/villes", {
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

        const result: VillesAPIResponse = await response.json();
        console.log("✅ Données reçues:", result);

        if (result.status === 200 && result.data && result.data.list) {
          setLocations(result.data.list);
          console.log(`✅ ${result.data.list.length} villes chargées`);
        } else {
          throw new Error("Format de réponse invalide");
        }
      } catch (error) {
        console.error("❌ Erreur lors du chargement des villes:", error);
        setLocationsError(
          "Impossible de charger les villes. Veuillez réessayer."
        );

        // Message d'erreur plus détaillé en développement
        if (error instanceof Error) {
          console.error("Détails de l'erreur:", error.message);
        }
      } finally {
        setIsLoadingLocations(false);
      }
    };

    fetchLocations();
  }, []);

  // Effet pour synchroniser les champs retour avec l'aller
  useEffect(() => {
    if (roundTrip === "round_trip") {
      // Inverser automatiquement départ et arrivée pour le retour
      setDepartureRetour(arrivalAller);
      setArrivalRetour(departureAller);
    }
  }, [departureAller, arrivalAller, roundTrip]);

  // Fonction de réinitialisation
  const resetForm = () => {
    setDepartureAller("");
    setArrivalAller("");
    setDateAller(null);
    setVehicleCategory("");

    setDepartureRetour("");
    setArrivalRetour("");
    setDateRetour(null);

    setInvertDepartureArrival(false);
    setShowErrors(false);
    setActiveDropdown(null);
    setSearchError(null);

    // Réinitialiser la liste des véhicules
    setVehiculeliste([]);

    // Réinitialiser l'état de recherche
    if (onSearchSubmit) {
      onSearchSubmit({
        isValid: false,
        category: "",
        categoryName: "",
        vehiclesList: [],
        searchDetails: undefined,
      });
      console.log("🔍 Réinitialisation du formulaire", vehiculeliste);
    }
  };

  // Validation du formulaire
  const isFormValid = () => {
    const baseValid =
      departureAller && arrivalAller && dateAller && vehicleCategory;

    if (roundTrip === "round_trip") {
      return baseValid && departureRetour && arrivalRetour && dateRetour;
    }

    return baseValid;
  };

  // Obtenir les champs manquants
  const getMissingFields = () => {
    const missing = [];

    if (!departureAller) missing.push("Point de départ (aller)");
    if (!arrivalAller) missing.push("Point d'arrivée (aller)");
    if (!dateAller) missing.push("Date & Heure départ");
    if (!vehicleCategory) missing.push("Catégorie de véhicule");

    if (roundTrip === "round_trip") {
      if (!departureRetour) missing.push("Point de départ (retour)");
      if (!arrivalRetour) missing.push("Point d'arrivée (retour)");
      if (!dateRetour) missing.push("Date & Heure retour");
    }

    return missing;
  };

  // Gestion de la soumission du formulaire
  const handleSubmit = async () => {
    if (isFormValid()) {
      setShowErrors(false);
      setIsSearching(true);
      setSearchError(null);

      // Récupérer le nom de la catégorie
      const selectedCategory = vehicleCategories.find(
        (cat) => cat.id === vehicleCategory
      );
      const categoryName = selectedCategory ? selectedCategory.name : "";

      // Déterminer si le départ est depuis un aéroport
      const fromAirport = invertDepartureArrival;

      // Récupérer les IDs des villes/aéroports
      const departLocation = locations.find(
        (loc) => loc.name === departureAller && loc.statut === "ACTIVE"
      );
      const arrivalLocation = locations.find(
        (loc) => loc.name === arrivalAller && loc.statut === "ACTIVE"
      );

      let foundVehicles: TrajetAeroport[] = [];

      if (departLocation && arrivalLocation && categoryName) {
        try {
          console.log("🔍 Recherche de trajets...");
          console.log(
            `Départ: ${departLocation.name} (ID: ${departLocation.id})`
          );
          console.log(
            `Arrivée: ${arrivalLocation.name} (ID: ${arrivalLocation.id})`
          );
          console.log(`Catégorie: ${categoryName}`);

          // Construire l'URL avec les paramètres
          const params = new URLSearchParams({
            villeDepartId: departLocation.id.toString(),
            villeArriveeId: arrivalLocation.id.toString(),
            vehiculeCategorie: categoryName,
          });

          const response = await fetch(
            `https://api.mysubito.net/v1/trajet-aeroport?${params}`,
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          console.log("📡 Status de la réponse:", response.status);

          if (!response.ok) {
            const errorText = await response.text();
            console.error("❌ Erreur de réponse:", errorText);
            throw new Error(`Erreur HTTP: ${response.status}`);
          }

          const result: TrajetsAPIResponse = await response.json();
          console.log("✅ Trajets trouvés:", result);

          if (result.status === 200 && result.data && result.data.list) {
            foundVehicles = result.data.list;
            setVehiculeliste(foundVehicles);
            console.log(`✅ ${foundVehicles.length} trajets/véhicules trouvés`);

            // Afficher les détails dans la console
            foundVehicles.forEach((trajet, index) => {
              console.log(`
Trajet ${index + 1}:
- ID: ${trajet.id}
- Véhicule: ${trajet.vehicule.marque} ${trajet.vehicule.model}
- Catégorie: ${trajet.vehicule.categorie}
- Prix Aller Simple: ${trajet.prixAllerSimple}€
- Prix Aller-Retour: ${trajet.prixAllerRetour}€
- Places: ${trajet.vehicule.nombrePlace}
- Bagages: ${trajet.vehicule.petitBagage} petits, ${trajet.vehicule.grandBagage} grands
- Climatisation: ${trajet.vehicule.climatisation ? "Oui" : "Non"}
- Prix siège bébé: ${trajet.prixSiegeBebe}€
- Prix animal de compagnie: ${trajet.prixAnimalCompagnie}€
              `);
            });
          } else {
            setVehiculeliste([]);
            console.log("⚠️ Aucun trajet trouvé");
          }
        } catch (error) {
          console.error("❌ Erreur lors de la recherche de trajets:", error);
          setVehiculeliste([]);
          setSearchError(
            "Une erreur est survenue lors de la recherche. Veuillez réessayer."
          );
        } finally {
          setIsSearching(false);
        }
      } else {
        setIsSearching(false);
        if (!departLocation || !arrivalLocation) {
          setSearchError("Veuillez vérifier les villes sélectionnées.");
        }
      }

      // Appeler le callback avec les données de recherche et les véhicules trouvés
      if (onSearchSubmit) {
        onSearchSubmit({
          isValid: true,
          category: vehicleCategory,
          categoryName: categoryName,
          vehiclesList: foundVehicles,
          searchDetails: {
            departure: departureAller,
            arrival: arrivalAller,
            departureDate: dateAller,
            returnDate: roundTrip === "round_trip" ? dateRetour : undefined,
            tripType: roundTrip,
            tripDirection: tripType,
            fromAirport: fromAirport,
          },
        });
      }
    } else {
      setShowErrors(true);
      if (onSearchSubmit) {
        onSearchSubmit({
          isValid: false,
          category: "",
          categoryName: "",
          vehiclesList: [],
          searchDetails: undefined,
        });
      }
    }
  };

  return (
    <div className="w-full rounded-3xl mal mt-4 sm:mt-10 px-2 sm:px-4">
      {/* Blocs 1 et 2 (Haut) */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center ">
        {/* Bloc 1 : Transfert Aéroport */}

        <div className="bg-white rounded-t-4xl p-2 sm:p-3 w-full lg:w-auto">
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Type de trajet */}

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-start">
              <button
                className={`px-3 sm:px-4 py-2 flex text-xs sm:text-sm items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full font-semibold transition ${
                  tripType === "aeroport"
                    ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                    : "bg-white-200 text-black"
                }`}
                onClick={() => setTripType("aeroport")}
              >
                <Plane size={16} className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Transfert Aéroport</span>
                <span className="sm:hidden">Aéroport</span>
              </button>
            </div>
          </div>
        </div>
        {/* Direction aéroport (seulement si transfert aéroport sélectionné) */}
        {tripType === "aeroport" && (
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 bg-white sm:rounded-t-4xl p-2 sm:p-3 justify-start w-full lg:w-auto">
            <button
              className={`px-3 sm:px-4 py-2 flex text-xs sm:text-sm items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full font-semibold transition ${
                airportDirection === "to_airport"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => {
                setAirportDirection("to_airport");
                setInvertDepartureArrival(false);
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
                setInvertDepartureArrival(true);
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

        {/* Bloc 2 : Aller simple / Aller retour */}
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
        {/* Message d'erreur si les villes ne se chargent pas */}
        {locationsError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{locationsError}</span>
          </div>
        )}

        {/* Message d'erreur de recherche */}
        {searchError && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{searchError}</span>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="flex relative justify-between flex-col gap-y-3 items-stretch px-2 w-full rounded-lg border-gray-200 transition-colors duration-300 bg-white/90"
        >
          {/* Première ligne - Aller */}
          <div className="flex flex-col lg:flex-row items-stretch justify-between gap-y-3 lg:gap-y-0 lg:gap-x-4 xl:gap-x-6">
            <div className="flex-1">
              <AirportSelect
                label="Point de départ"
                dropdownId="depart-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                isAirport={invertDepartureArrival ? true : false}
                value={departureAller}
                onChange={setDepartureAller}
                required
                error={showErrors && !departureAller}
                showDivider={false}
                locations={locations}
                isLoading={isLoadingLocations}
              />
            </div>
            <div className="flex-1">
              <AirportSelect
                label="Point d'arrivée"
                dropdownId="arrivee-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                isAirport={invertDepartureArrival ? false : true}
                value={arrivalAller}
                onChange={setArrivalAller}
                required
                error={showErrors && !arrivalAller}
                showDivider={true}
                locations={locations}
                isLoading={isLoadingLocations}
              />
            </div>
            <div className="flex-1">
              <DateTimePicker
                label="Date & Heure départ"
                dropdownId="date-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                value={dateAller}
                onChange={setDateAller}
                required
                error={showErrors && !dateAller}
                showDivider={true}
              />
            </div>
            <div className="flex-1">
              <VehicleCategorySelect
                dropdownId="vehicle-category"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                value={vehicleCategory}
                onChange={setVehicleCategory}
                required
                error={showErrors && !vehicleCategory}
                showDivider={true}
              />
            </div>
            {/* Boutons d'action */}
            <div className="flex justify-center lg:justify-end mt-4 lg:mt-0 gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="font-medium px-4 sm:px-6 py-2 sm:py-3 rounded-full transition-all text-sm sm:text-base border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 active:scale-95 flex items-center justify-center gap-2"
              >
                <RotateCcw size={16} className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Réinitialiser</span>
                <span className="sm:hidden">Reset</span>
              </button>
              <button
                type="submit"
                disabled={isSearching || isLoadingLocations}
                className="bg-gradient-to-r flex items-center gap-2 from-[#f24c74] to-[#f67773] text-white font-medium px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:from-[#e03e5c] hover:to-[#e55a59] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {isLoadingLocations ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span className="hidden sm:inline">Chargement...</span>
                    <span className="sm:hidden">...</span>
                  </>
                ) : isSearching ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span className="hidden sm:inline">Recherche...</span>
                    <span className="sm:hidden">...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 sm:w-5 sm:h-5" />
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
              <div className="flex-1">
                <AirportSelect
                  label="Point de départ (retour)"
                  dropdownId="depart-retour"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  isAirport={invertDepartureArrival ? false : true}
                  value={departureRetour}
                  onChange={setDepartureRetour}
                  required
                  error={showErrors && !departureRetour}
                  showDivider={false}
                  locations={locations}
                  isLoading={isLoadingLocations}
                  disabled={true} // DÉSACTIVÉ
                />
              </div>
              <div className="flex-1">
                <AirportSelect
                  label="Point d'arrivée (retour)"
                  dropdownId="arrivee-retour"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  isAirport={invertDepartureArrival ? true : false}
                  value={arrivalRetour}
                  onChange={setArrivalRetour}
                  required
                  error={showErrors && !arrivalRetour}
                  showDivider={true}
                  locations={locations}
                  isLoading={isLoadingLocations}
                  disabled={true} // DÉSACTIVÉ
                />
              </div>
              <div className="flex-1">
                <DateTimePicker
                  label="Date & Heure retour"
                  dropdownId="date-retour"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  value={dateRetour}
                  onChange={setDateRetour}
                  required
                  error={showErrors && !dateRetour}
                  minDate={dateAller}
                  showDivider={true}
                />
              </div>
            </div>
          )}
        </form>

        {/* Message d'erreur si champs manquants */}
        {showErrors && !isFormValid() && (
          <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700 font-medium">
              Veuillez remplir tous les champs obligatoires :
            </p>
            <ul className="mt-1 text-sm text-red-600 list-disc list-inside">
              {getMissingFields().map((field, index) => (
                <li key={index}>{field}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
