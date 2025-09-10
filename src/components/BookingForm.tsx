"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Icon } from "@iconify/react";
import {
  X,
  Calendar,
  MapPin,
  ChevronDown,
  Search,
  AlertCircle,
  Lock,
} from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";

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

// Type pour identifier les dropdowns
type DropdownType = string | null;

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
  locations: City[];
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
                  : "absolute mt-2 w-full rounded-xl min-w-[300px]"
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
  onApply,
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
  onApply?: () => void;
  required?: boolean;
  error?: boolean;
  minDate?: Date | null;
  showDivider?: boolean;
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState(() => {
    if (value && value instanceof Date) {
      return value.getHours().toString().padStart(2, "0");
    }
    const now = new Date();
    const minTime = now.getTime() + 4 * 60 * 60 * 1000;
    return new Date(minTime).getHours().toString().padStart(2, "0");
  });
  const [selectedMinute, setSelectedMinute] = useState(() => {
    if (value && value instanceof Date) {
      return value.getMinutes().toString().padStart(2, "0");
    }
    return "00";
  });
  const [tempSelectedDay, setTempSelectedDay] = useState<number | null>(() => {
    if (value && value instanceof Date) {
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
    if (value && value instanceof Date) {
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
    const dateToCheck =
      checkDate || (value instanceof Date ? value : undefined);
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
    const selectedDate = new Date(value instanceof Date ? value : today);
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

      // Si aucune minute n'est disponible dans cette heure, retourner un tableau empty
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
    if (!value || !(value instanceof Date)) return "Choisir une date";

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
    if ((!value || !(value instanceof Date)) && !tempSelectedDay) return false;
    const dayToCheck =
      tempSelectedDay ||
      (value && value instanceof Date ? value.getDate() : null);
    return (
      day === dayToCheck &&
      currentMonth.getMonth() ===
        (value && value instanceof Date
          ? value.getMonth()
          : currentMonth.getMonth()) &&
      currentMonth.getFullYear() ===
        (value && value instanceof Date
          ? value.getFullYear()
          : currentMonth.getFullYear())
    );
  };

  const days = getDaysInMonth(currentMonth);
  const availableHours = getAvailableHours(
    value instanceof Date ? value : undefined
  );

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
                    type="button"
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
                    type="button"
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
                      type="button"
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
                  type="button"
                  onClick={() => {
                    // Créer la date finale avec les heures et minutes sélectionnées
                    const dayToUse =
                      tempSelectedDay ||
                      (value instanceof Date
                        ? value.getDate()
                        : new Date().getDate());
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
                    if (onApply) {
                      onApply();
                    }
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

// ------------------- CityDisplay Component (lecture seule) -------------------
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
    <div className="flex items-center flex-1">
      <div className="field-container w-full relative">
        <div className="flex items-center gap-1.5 px-3 py-2 w-full rounded-lg bg-gray-50 border border-gray-200">
          <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs font-semibold text-gray-400 truncate">
              {label}
              {required && <span className="text-red-500 ml-0.5">*</span>}
            </span>
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-sm font-semibold truncate text-gray-600"
                title={city}
              >
                {city}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------------- TripTypeToggle Component -------------------
function TripTypeToggle({
  value,
  onChange,
}: {
  value: "one_way" | "round_trip";
  onChange: (value: "one_way" | "round_trip") => void;
}) {
  return (
    <div className="flex items-center flex-1">
      <div className="field-container w-full relative">
        <div className="flex items-center gap-1.5 px-3 py-2 w-full rounded-lg bg-white">
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs font-semibold text-gray-400 truncate">
              Type de trajet
            </span>
            <div className="flex items-center gap-2 mt-1">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onChange(value === "one_way" ? "round_trip" : "one_way");
                }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#f24c74] focus:ring-offset-2 ${
                  value === "round_trip" ? "bg-[#f24c74]" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    value === "round_trip" ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <span className="text-xs text-gray-600">
                {value === "one_way" ? "Aller simple" : "Aller-retour"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingForm({
  onSearchSubmit,
  }: {
  onSearchSubmit?: (data: {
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
  }) => void;
  } = {}) {
  const router = useRouter();
  const [tripType, setTripType] = useState<"aeroport_shuttle" | "inter_city">(
    "aeroport_shuttle"
  );
  const [roundTrip, setRoundTrip] = useState<"one_way" | "round_trip">(
    "one_way"
  );
  const [airportDirection, setAirportDirection] = useState<
    "to_airport" | "from_airport"
  >("to_airport");

  // États pour la gestion des popups et suggestions
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const [tempSelectedDate, setTempSelectedDate] = useState<Date | null>(null);
  const [formData, setFormData] = useState<{
    [key: string]: string | Date | null;
  }>({
    departureCity: "",
    arrivalCity: "",
    dateTime: null, // Pas de date par défaut
    time: "", // Heure de départ
    // Champs pour le retour
    returnDepartureCity: "",
    returnArrivalCity: "",
    returnDateTime: null, // L'utilisateur choisira la date de retour
    returnTime: "", // Heure de retour
  });

  // États pour les données dynamiques
  const [cities, setCities] = useState<string[]>([]);
  const [airports, setAirports] = useState<string[]>([]);
  const [citiesData, setCitiesData] = useState<City[]>([]);
  const [isLoadingCities, setIsLoadingCities] = useState(true);

  // Gestion du pays sélectionné (liée à localStorage.selectedCountry)
  const [selectedCountryName, setSelectedCountryName] =
    useState<string>("Sénégal");

  // Fonction pour obtenir l'aéroport par défaut selon le pays
  const getDefaultAirport = useCallback(() => {
    if (selectedCountryName === "Sénégal") {
      return "AIBD (Aéroport Blaise Diagne)";
    } else if (selectedCountryName === "Côte d'Ivoire") {
      return "Aéroport Félix-Houphouët-Boigny";
    }
    return airports.length > 0 ? airports[0] : "Aéroport";
  }, [selectedCountryName, airports]);

  // Fonction pour mettre à jour les valeurs selon la direction
  const updateFormDataForDirection = useCallback(
    (direction: "to_airport" | "from_airport") => {
      if (
        tripType === "aeroport_shuttle" &&
        cities.length > 0
      ) {
        const defaultCity = cities[0] || "Dakar";
        const defaultAirport = getDefaultAirport();

        if (direction === "to_airport") {
          // Vers l'aéroport : Ville → Aéroport
          setFormData((prev) => {
            return {
              ...prev,
              departureCity: defaultCity,
              arrivalCity: defaultAirport,
            };
          });
        } else {
          // Depuis l'aéroport : Aéroport → Ville
          setFormData((prev) => {
            return {
              ...prev,
              departureCity: defaultAirport,
              arrivalCity: defaultCity,
            };
          });
        }
      } else if (tripType === "inter_city" && cities.length > 1) {
        // Pour les trajets inter-villes, utiliser les deux premières villes
        const defaultCity1 = cities[0] || "Dakar";
        const defaultCity2 = cities[1] || "Touba";

        setFormData((prev) => {
          return {
            ...prev,
            departureCity: defaultCity1,
            arrivalCity: defaultCity2,
          };
        });
      }
    },
    [tripType, cities, getDefaultAirport]
  );

  // États pour les résultats de recherche
  const [isSearching, setIsSearching] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
    [key: string]: boolean;
  }>({});
  const [showValidationPopup, setShowValidationPopup] = useState(false);

  const regions = [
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

  // Charger le pays initial depuis localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("selectedCountry");
      if (stored) {
        if (stored.startsWith("{")) {
          const data = JSON.parse(stored);
          if (data?.name) setSelectedCountryName(data.name);
        } else if (stored.trim().length > 0) {
          setSelectedCountryName(stored.trim());
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const updateSelectedCountry = (countryName: string) => {
    setSelectedCountryName(countryName);
    // Trouver l'objet région complet et le stocker tel quel
    try {
      const regionObj = (typeof regions !== "undefined" ? regions : []).find(
        (r: { name: string }) => r.name === countryName
      );
      const valueToStore = regionObj || { name: countryName };
      localStorage.setItem("selectedCountry", JSON.stringify(valueToStore));
    } catch {
      localStorage.setItem(
        "selectedCountry",
        JSON.stringify({ name: countryName })
      );
    }
    window.dispatchEvent(new Event("countryChanged"));
  };

  // Fonction pour charger les villes et aéroports depuis l'API
  const fetchCities = useCallback(async () => {
    try {
      setIsLoadingCities(true);

      // Récupérer le pays depuis localStorage
      const selectedCountry = localStorage.getItem("selectedCountry");
      let paysParam = "";

      if (selectedCountry && selectedCountry !== "denied") {
        try {
          // Vérifier si c'est du JSON valide
          if (selectedCountry.startsWith("{")) {
            const countryData = JSON.parse(selectedCountry);
            if (countryData.name) {
              paysParam = `?pays=${encodeURIComponent(countryData.name)}`;
            }
          }
        } catch (error) {
          console.error("Erreur lors du parsing du pays:", error);
        }
      }

      // Utiliser le pays par défaut si aucun pays n'est sélectionné
      if (!paysParam) {
        paysParam = "?pays=Sénégal";
      }

      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";
      const response = await axios.get(
        `${API_BASE_URL}/villes${paysParam}&pageSize=40&page=1&trajet=aeroport`
      );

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
  }, []);

  // Charger les villes et aéroports depuis l'API au montage
  useEffect(() => {
    fetchCities();
  }, [fetchCities]);

  // Recharger les villes quand le pays change dans localStorage
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "selectedCountry") {
        fetchCities();
      }
    };

    const handleCountryChange = () => {
      fetchCities();
    };

    // Écouter les changements de localStorage
    window.addEventListener("storage", handleStorageChange);

    // Écouter l'événement personnalisé countryChanged
    window.addEventListener("countryChanged", handleCountryChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("countryChanged", handleCountryChange);
    };
  }, [fetchCities]);

  // Mettre à jour les valeurs quand le type de trajet change
  useEffect(() => {
    if (!isLoadingCities) {
      if (tripType === "aeroport_shuttle") {
        updateFormDataForDirection(airportDirection);
      } else if (tripType === "inter_city") {
        updateFormDataForDirection(airportDirection);
      }
    }
  }, [tripType, airportDirection, isLoadingCities, updateFormDataForDirection]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation des champs requis
    const requiredFields = ["departureCity", "arrivalCity", "dateTime"];

    // Pour l'aller-retour, on ne vérifie plus les champs de retour car ils sont automatiques
    // Les champs returnDepartureCity et returnArrivalCity sont automatiquement remplis
    // et returnDateTime n'est plus nécessaire

    // Vérifier si tous les champs requis sont remplis
    const missingFields = requiredFields.filter((field) => {
      // Ignorer le champ tripType car c'est un toggle, pas un champ de saisie
      if (field === "tripType") return false;

      const value = formData[field];
      if (field.includes("dateTime")) {
        return !value || !(value instanceof Date);
      }
      return !value || value === "";
    });

    if (missingFields.length > 0) {
      console.error("Champs manquants:", missingFields);

      // Créer un objet d'erreurs pour l'affichage visuel
      const errors: { [key: string]: boolean } = {};
      missingFields.forEach((field) => {
        errors[field] = true;
      });
      setValidationErrors(errors);

      // Afficher le popup personnalisé au lieu de l'alerte
      setShowValidationPopup(true);
      return;
    }

    // Réinitialiser les erreurs si la validation passe
    setValidationErrors({});

    try {
      // Préparer les paramètres de recherche
      const searchParams = new URLSearchParams();
      searchParams.append("page", "1");
      searchParams.append("pageSize", "10");

      // Trouver les IDs des villes sélectionnés
      const departureCityData = citiesData.find(
        (city) => city.name === (formData.departureCity as string)
      );
      const arrivalCityData = citiesData.find(
        (city) => city.name === (formData.arrivalCity as string)
      );

      // Ajouter les dates
      if (formData.dateTime instanceof Date) {
        searchParams.append("departureDate", formData.dateTime.toISOString());
      }
      
      // Ajouter la date de retour si elle existe
      if (roundTrip === "round_trip" && formData.returnDateTime instanceof Date) {
        searchParams.append("returnDate", formData.returnDateTime.toISOString());
      }
      
      // Ajouter les heures pour le calcul des prix
      if (formData.dateTime instanceof Date) {
        const departureTime = `${formData.dateTime.getHours().toString().padStart(2, '0')}:${formData.dateTime.getMinutes().toString().padStart(2, '0')}`;
        searchParams.append("departureTime", departureTime);
      }
      
      if (roundTrip === "round_trip" && formData.returnDateTime instanceof Date) {
        const returnTime = `${formData.returnDateTime.getHours().toString().padStart(2, '0')}:${formData.returnDateTime.getMinutes().toString().padStart(2, '0')}`;
        searchParams.append("returnTime", returnTime);
      }

      // Ajouter les paramètres communs
      if (departureCityData) {
        searchParams.append("villeDepartId", departureCityData.id.toString());
      }
      if (arrivalCityData) {
        searchParams.append("villeArriveeId", arrivalCityData.id.toString());
      }

      // Ajouter le paramètre pays depuis localStorage
      const selectedCountry = localStorage.getItem("selectedCountry");
      if (selectedCountry && selectedCountry !== "denied") {
        try {
          // Vérifier si c'est du JSON valide
          if (selectedCountry.startsWith("{")) {
            const countryData = JSON.parse(selectedCountry);
            if (countryData.name) {
              searchParams.append("pays", countryData.name);
            }
          }
        } catch (error) {
          console.error("Erreur lors du parsing du pays:", error);
        }
      }

      // Construire l'URL de recherche selon le type de trajet
      let searchUrl = "";
      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";
      if (tripType === "aeroport_shuttle") {
        searchUrl = `${API_BASE_URL}/trajet-aeroport?${searchParams.toString()}`;
      } else if (tripType === "inter_city") {
        searchUrl = `${API_BASE_URL}/trajet-inter-ville?${searchParams.toString()}`;
      }

      // Appel API pour la recherche
      setIsSearching(true);
      const response = await axios.get(searchUrl);

      if (response.data.status === 200) {
        const trajets = response.data.data.list;

        // Convertir l'ID de catégorie en nom
        const vehicleCategories = [
          { id: "sedan", name: "Berline" },
          { id: "monospace", name: "Monospace" },
          { id: "minivan", name: "Minivan" },
          { id: "van", name: "Van" },
        ];

        const selectedCategory = vehicleCategories.find(
          (cat) => cat.id === "sedan"
        );
        const categoryName = selectedCategory
          ? selectedCategory.name
          : "Berline";

        // Si onSearchSubmit est fourni, l'appeler directement
        if (onSearchSubmit) {
          onSearchSubmit({
            isValid: true,
            category: "sedan",
            categoryName: categoryName,
            vehiclesList: trajets,
            searchDetails: {
              departure: formData.departureCity as string,
              arrival: formData.arrivalCity as string,
              departureDate:
                formData.dateTime instanceof Date ? formData.dateTime : null,
              departureTime: formData.dateTime instanceof Date 
                ? `${formData.dateTime.getHours().toString().padStart(2, '0')}:${formData.dateTime.getMinutes().toString().padStart(2, '0')}`
                : undefined,
              tripType: roundTrip,
              tripDirection: "aeroport" as const,
              fromAirport: airportDirection === "from_airport",
              returnDeparture: roundTrip === "round_trip" ? (formData.returnDepartureCity as string) : undefined,
              returnArrival: roundTrip === "round_trip" ? (formData.returnArrivalCity as string) : undefined,
              returnDate: roundTrip === "round_trip" && formData.returnDateTime instanceof Date ? formData.returnDateTime : undefined,
              returnTime: roundTrip === "round_trip" && formData.returnDateTime instanceof Date 
                ? `${formData.returnDateTime.getHours().toString().padStart(2, '0')}:${formData.returnDateTime.getMinutes().toString().padStart(2, '0')}`
                : undefined,
            },
          });
        } else {
          // Fallback : stocker dans localStorage et rediriger (pour les autres pages)
          localStorage.setItem("searchResults", JSON.stringify(trajets));
          localStorage.setItem(
            "searchParams",
            JSON.stringify({
              departureCity: formData.departureCity,
              arrivalCity: formData.arrivalCity,
              departureDate:
                formData.dateTime instanceof Date
                  ? formData.dateTime.toISOString()
                  : formData.dateTime,
              departureTime: formData.time as string,
              returnDate:
                formData.returnDateTime instanceof Date
                  ? formData.returnDateTime.toISOString()
                  : formData.returnDateTime,
              returnTime: formData.returnTime as string,
              tripType: roundTrip,
              roundTrip,
              airportDirection,
              vehicleCategory: "sedan",
              pays:
                selectedCountry &&
                selectedCountry !== "denied" &&
                selectedCountry.startsWith("{")
                  ? JSON.parse(selectedCountry).name
                  : null,
            })
          );

          // Rediriger vers la page appropriée selon le type de trajet
          if (tripType === "aeroport_shuttle") {
            router.push("/transfert-aeroport");
          } else if (tripType === "inter_city") {
            router.push("/inter_villes");
          }
        }
      }
    } catch (error) {
      console.error("Erreur lors de la recherche:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleInputChange = useCallback(
    (fieldName: string, value: string | Date | null) => {
      setFormData((prev) => ({ ...prev, [fieldName]: value }));

      // Effacer l'erreur de validation pour ce champ seulement si ce n'est pas un champ de date
      // Les champs de date seront validés seulement lors du clic sur Rechercher
      if (
        !fieldName.toLowerCase().includes("datetime") &&
        validationErrors[fieldName]
      ) {
        setValidationErrors((prev) => ({ ...prev, [fieldName]: false }));
      }
    },
    [validationErrors]
  );

  // Fonction spéciale pour la sélection de date qui ne met pas à jour formData immédiatement
  const handleDateSelection = useCallback(
    (fieldName: string, value: Date | null) => {
      // Stocker la date temporairement sans mettre à jour formData
      setTempSelectedDate(value);

      // Ne pas effacer les erreurs de validation ici - seulement lors du clic sur Rechercher
    },
    []
  );

  // Fonction pour appliquer la date sélectionnée au formData
  const applyDateSelection = useCallback(
    (fieldName: string) => {
      // Appliquer la date temporaire au formData
      if (tempSelectedDate) {
        setFormData((prev) => ({ ...prev, [fieldName]: tempSelectedDate }));
        setTempSelectedDate(null); // Réinitialiser la date temporaire
      }

      // Ne pas effacer les erreurs de validation ici - seulement lors du clic sur Rechercher
    },
    [tempSelectedDate]
  );

  const fieldLabels = [
    "Point de départ",
    "Point d'arrivée",
    "Date et heure",
    "Type de trajet",
  ];

  const returnFieldLabels = [
    "Point de départ",
    "Point d'arrivée",
    "Date et heure (retour)",
  ];

  const fieldKeys = ["departureCity", "arrivalCity", "dateTime", "tripType"];

  const returnFieldKeys = [
    "returnDepartureCity",
    "returnArrivalCity",
    "returnDateTime",
  ];

  // Mettre à jour automatiquement les champs de retour quand l'aller-retour est activé
  useEffect(() => {
    if (roundTrip === "round_trip") {
      setFormData((prev) => ({
        ...prev,
        returnDepartureCity: (prev.arrivalCity as string) || "",
        returnArrivalCity: (prev.departureCity as string) || "",
      }));
    }
  }, [roundTrip, formData.departureCity, formData.arrivalCity]);

  const renderField = useCallback(
    (
      label: string,
      fieldKey: string,
      fieldIndex: number,
      isReturn: boolean = false
    ) => {
      const isDateField =
        fieldKey && fieldKey.toLowerCase().includes("datetime");
      const _isReturnField = isReturn && roundTrip === "round_trip";

      if (isDateField) {
        return (
          <div className="flex-1">
            <div
              className={fieldKey && validationErrors[fieldKey] ? "error" : ""}
            >
              <DateTimePicker
                label={label}
                dropdownId={`${fieldKey || "unknown"}-${fieldIndex}`}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                value={
                  fieldKey && formData[fieldKey] instanceof Date
                    ? (formData[fieldKey] as Date)
                    : null
                }
                onChange={(date) =>
                  // fieldKey && handleDateSelection(fieldKey, date)
                  fieldKey && handleInputChange(fieldKey, date)
                }
                onApply={() => fieldKey && applyDateSelection(fieldKey)}
                required
                error={fieldKey ? validationErrors[fieldKey] || false : false}
                minDate={
                  fieldKey === "returnDateTime"
                    ? (formData.dateTime as Date)
                    : null
                }
                showDivider={fieldIndex !== 0}
              />
            </div>
          </div>
        );
      }

      if (fieldKey === "tripType") {
        return (
          <div className="flex-1">
            <TripTypeToggle
              value={roundTrip}
              onChange={(value) => setRoundTrip(value)}
            />
          </div>
        );
      }

      // Pour les champs de ville/aéroport
      const isAirportField = Boolean(fieldKey && fieldKey.includes("City"));

      // Si c'est un champ de retour, utiliser CityDisplay (lecture seule)
      if (isReturn && isAirportField) {
        const returnCity =
          fieldKey === "returnDepartureCity"
            ? (formData.arrivalCity as string)
            : (formData.departureCity as string);

        return (
          <div className="flex-1">
            <CityDisplay
              label={label}
              city={returnCity || "Sélectionnez d'abord l'aller"}
              required={true}
            />
          </div>
        );
      }

      const isAirport =
        isAirportField &&
        fieldKey &&
        ((tripType === "aeroport_shuttle" &&
          airportDirection === "to_airport" &&
          fieldKey === "arrivalCity") || // Point d'arrivée = aéroport quand "Vers l'aéroport"
          (tripType === "aeroport_shuttle" &&
            airportDirection === "to_airport" &&
            fieldKey === "returnDepartureCity") || // Point de départ retour = aéroport
          (tripType === "aeroport_shuttle" &&
            airportDirection === "from_airport" &&
            fieldKey === "departureCity") || // Point de départ = aéroport quand "Depuis l'aéroport"
          (tripType === "aeroport_shuttle" &&
            airportDirection === "from_airport" &&
            fieldKey === "returnArrivalCity")); // Point d'arrivée retour = aéroport

      // Si c'est un champ aéroport, afficher directement l'aéroport sans sélection
      if (isAirport) {
        const airportName = getDefaultAirport();
        return (
          <div className="flex-1">
            <CityDisplay
              label={label}
              city={airportName}
              required={true}
            />
          </div>
        );
      }

      // Pour les trajets inter-villes, simplifier aussi la sélection
      if (tripType === "inter_city") {
        return (
          <div className="flex-1">
            <div
              className={fieldKey && validationErrors[fieldKey] ? "error" : ""}
            >
              <AirportSelect
                label={label}
                dropdownId={`${fieldKey || "unknown"}-${fieldIndex}`}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                isAirport={false}
                value={
                  fieldKey && typeof formData[fieldKey] === "string"
                    ? (formData[fieldKey] as string)
                    : ""
                }
                onChange={(value) =>
                  fieldKey && handleInputChange(fieldKey, value)
                }
                required
                error={fieldKey ? validationErrors[fieldKey] || false : false}
                showDivider={fieldIndex !== 0}
                locations={citiesData.filter(city => !city.isAeroport)} // Filtrer les aéroports pour inter-villes aussi
                isLoading={isLoadingCities}
                disabled={false}
              />
            </div>
          </div>
        );
      }

      return (
        <div className="flex-1">
          <div
            className={fieldKey && validationErrors[fieldKey] ? "error" : ""}
          >
            <AirportSelect
              label={label}
              dropdownId={`${fieldKey || "unknown"}-${fieldIndex}`}
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              isAirport={false} // Toujours false maintenant car on affiche les aéroports directement
              value={
                fieldKey && typeof formData[fieldKey] === "string"
                  ? (formData[fieldKey] as string)
                  : ""
              }
              onChange={(value) =>
                fieldKey && handleInputChange(fieldKey, value)
              }
              required
              error={fieldKey ? validationErrors[fieldKey] || false : false}
              showDivider={fieldIndex !== 0}
              locations={citiesData.filter(city => !city.isAeroport)} // Filtrer les aéroports
              isLoading={isLoadingCities}
              disabled={false}
            />
          </div>
        </div>
      );
    },
    [
      activeDropdown,
      setActiveDropdown,
      formData,
      handleInputChange,
      handleDateSelection,
      applyDateSelection,
      tripType,
      airportDirection,
      citiesData,
      isLoadingCities,
      roundTrip,
      validationErrors,
      getDefaultAirport,
    ]
  );

  return (
    <div className="w-full px-3 rounded-lg mx ml-0 mt-0 sm:mt-10">
      {/* Blocs 1 et 2 (Haut) */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center ">
        {/* Bloc 1 : Transfert Aéroport / Inter-Villes */}

        <div className="bg-white  bord rounded-t-4xl max-sm:rounded-t-2xl max-sm:pt-2 p-2 sm:p-3 w-full lg:w-auto">
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Type de trajet */}

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-start items-center">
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
                <span className=" ">Transfert Aéroport</span>
                {/* <span className="sm:hidden">Aéroport</span> */}
              </button>

              {/* Sélecteur de pays en radio */}
              <div className="flex items-center gap-2">
                {/* <span className="text-xs text-gray-600 hidden sm:block">
                  Pays:
                </span> */}
                <div className="flex gap-1">
                  {regions.map((r) => (
                    <button
                      key={r.code}
                      type="button"
                      onClick={() => updateSelectedCountry(r.name)}
                      className={`px-2 py-1 text-xs sm:text-sm rounded-full border transition-all ${
                        selectedCountryName === r.name
                          ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white border-transparent"
                          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                      }`}
                      title={r.name}
                    >
                      <span className="text-sm">{r.flag}</span>
                      {/* <span className="hidden sm:inline ml-1">{r.name}</span> */}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Direction aéroport (seulement si transfert aéroport sélectionné) */}
        {tripType === "aeroport_shuttle" && (
          <div className="flex  sm:flex-row gap-2 sm:gap-4 bg-white sm:rounded-t-4xl p-2 sm:p-3 justify-start w-full lg:w-auto">
            <button
              className={`px-3 w-full sm:px-4 py-2 flex text-xs sm:text-sm items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full font-semibold transition ${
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
              className={`px-3 w-full sm:px-4 py-2 flex text-xs sm:text-sm items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full font-semibold transition ${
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
      </div>

      {/* Bloc 3 : Formulaire modernisé */}
      <div className="bg-white rounded-b-lg p-3 sm:p-4 py-4 sm:py-6 shadow-md">
        <form
          onSubmit={handleSubmit}
          className="flex relative justify-between flex-col gap-y-3 items-stretch px-2 w-full rounded-lg border-gray-200 transition-colors duration-300 bg-white/90"
          onKeyDown={(e) => {
            // Empêcher la soumission du formulaire avec Enter sauf si on est sur le bouton de recherche
            if (
              e.key === "Enter" &&
              e.target !==
                e.currentTarget.querySelector('button[type="submit"]')
            ) {
              e.preventDefault();
            }
          }}
        >
          {/* Première ligne - Aller */}
          <div className="flex flex-col lg:flex-row items-stretch justify-between gap-y-3 lg:gap-y-0 lg:gap-x-4 xl:gap-x-6">
            {fieldLabels.map((label, idx) => (
              <div key={`field-${idx}`} className="flex-1">
                {renderField(label, fieldKeys[idx], idx)}
              </div>
            ))}
            {/* Bouton de recherche - CACHÉ EN MODE MOBILE POUR ALLER-RETOUR */}
            <div className="hidden lg:flex justify-center lg:justify-end mt-4 lg:mt-0">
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
            <div className="border-t border-gray-200 pt-4">
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-gray-700 mb-1">
                  Trajet de retour
                </h3>
                <p className="text-xs text-gray-500">
                  Les villes sont automatiquement inversées par rapport à
                  l&apos;aller
                </p>
              </div>
              <div className="flex flex-col lg:flex-row gap-y-3 lg:gap-y-0 lg:gap-x-4 xl:gap-x-6">
                {returnFieldLabels.map((label, idx) => (
                  <div key={`return-field-${idx}`} className="flex-1">
                    {renderField(label, returnFieldKeys[idx], idx, true)}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Bouton de recherche - VISIBLE EN BAS EN MODE MOBILE POUR ALLER-RETOUR */}
          {roundTrip === "round_trip" && (
            <div className="lg:hidden flex justify-center mt-4">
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
          )}

          {/* Bouton de recherche - Mobile pour aller-simple */}
            {roundTrip === "one_way" && (
            <div className="lg:hidden flex justify-center mt-4">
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
          )
          }
        </form>
      </div>

      {/* Styles pour les champs avec erreur */}
      <style jsx>{`
        .error .field-container > div {
          border: 2px solid #ef4444 !important;
          background-color: #fef2f2 !important;
        }
        .error .field-container > div:hover {
          background-color: #fee2e2 !important;
        }
      `}</style>

      {/* Popup de validation personnalisé */}
      {showValidationPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all">
            {/* En-tête du popup */}
            <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Validation requise</h3>
                  <p className="text-white/80 text-sm">
                    Veuillez corriger les erreurs
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowValidationPopup(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Contenu du popup */}
            <div className="px-6 py-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Champs manquants
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Veuillez remplir tous les champs requis avant de continuer.
                    Les champs avec un astérisque (*) sont obligatoires.
                  </p>
                </div>
              </div>

              {/* Liste des champs manquants */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h5 className="font-medium text-gray-900 mb-3 text-sm">
                  Champs à compléter :
                </h5>
                <ul className="space-y-2">
                  {Object.keys(validationErrors).map((field) => {
                    const fieldLabel =
                      fieldLabels.find(
                        (_, index) => fieldKeys[index] === field
                      ) ||
                      returnFieldLabels.find(
                        (_, index) => returnFieldKeys[index] === field
                      ) ||
                      field;
                    return (
                      <li
                        key={field}
                        className="flex items-center gap-2 text-sm"
                      >
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-gray-700">{fieldLabel}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Boutons d'action */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowValidationPopup(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Fermer
                </button>
                <button
                  onClick={() => {
                    setShowValidationPopup(false);
                    // Faire défiler vers le premier champ avec erreur
                    const firstErrorField =
                      document.querySelector(".field-container.error") ||
                      document.querySelector(".field-container");
                    if (firstErrorField) {
                      firstErrorField.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }
                  }}
                  className="flex-1 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-3 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  Voir les erreurs
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
