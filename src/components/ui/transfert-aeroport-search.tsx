import { useState, useEffect, useRef } from "react";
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
} from "lucide-react";

// Type pour identifier les dropdowns
type DropdownType = string | null;

// Interface pour les locations (villes/aéroports)
interface Location {
  id: number;
  name: string;
  description?: string;
  image?: string;
  isAeroport: boolean;
  statut: string;
}

// ------------------- AirportSelect -------------------
const locations: Location[] = [
  {
    id: 1,
    name: "Dakar",
    description: "Dakar, capitale vibrante du Sénégal",
    image: "www.dakar.sn",
    isAeroport: true,
    statut: "ACTIVE"
  },
  {
    id: 2,
    name: "Aéroport International de Blaise Diagne",
    isAeroport: true,
    statut: "ACTIVE"
  },
  {
    id: 3,
    name: "Aéroport Léopold Sédar Senghor",
    isAeroport: true,
    statut: "ACTIVE"
  },
  {
    id: 4,
    name: "Saint-Louis",
    isAeroport: false,
    statut: "ACTIVE"
  },
  {
    id: 5,
    name: "Touba",
    isAeroport: false,
    statut: "ACTIVE"
  },
  {
    id: 6,
    name: "Thiès",
    isAeroport: false,
    statut: "ACTIVE"
  },
  {
    id: 7,
    name: "Ziguinchor",
    isAeroport: false,
    statut: "ACTIVE"
  },
  {
    id: 8,
    name: "Kaolack",
    isAeroport: false,
    statut: "ACTIVE"
  },
  {
    id: 9,
    name: "Mbour",
    isAeroport: false,
    statut: "ACTIVE"
  },
  {
    id: 10,
    name: "Rufisque",
    isAeroport: false,
    statut: "ACTIVE"
  }
];

function AirportSelect({ 
  label, 
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  isAirport = true,
  value,
  onChange,
  required = false,
  error = false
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
}) {
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const isOpen = activeDropdown === dropdownId;
  
  // Filtrer les locations selon le type (aéroport ou ville)
  const filteredLocations = locations.filter(loc => 
    loc.isAeroport === isAirport && 
    loc.statut === "ACTIVE" &&
    loc.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        if (isOpen) setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setActiveDropdown]);

  const handleToggle = () => {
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

  const placeholder = isAirport ? "Sélectionner un aéroport" : "Sélectionner une ville";
  const title = isAirport ? "Choisir un aéroport" : "Choisir une ville";

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
        {label} <span className="text-xs text-gray-500">({isAirport ? "Aéroport" : "Ville"})</span>
        {required && <span className="text-red-500">*</span>}
      </label>
      <div
        onClick={handleToggle}
        className={`relative cursor-pointer w-full border rounded-lg pl-8 sm:pl-9 pr-7 sm:pr-8 py-3 sm:py-2.5 text-xs sm:text-sm bg-white hover:border-gray-300 transition-colors ${
          error ? 'border-red-300' : 'border-gray-200'
        }`}
      >
        <MapPin className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-gray-400" />
        <span className={`block truncate ${!value ? 'text-gray-400' : 'text-gray-900'}`}>
          {value || placeholder}
        </span>
        <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-gray-400" />
      </div>

      {isOpen && (
        <>
          {/* Overlay mobile */}
          {isMobile && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setActiveDropdown(null)} />
          )}
          
          <div className={`${
            isMobile 
              ? 'fixed bottom-0 left-0 right-0 rounded-t-2xl max-h-[70vh] transition-transform transform translate-y-0' 
              : 'absolute mt-2 w-full rounded-xl'
          } bg-white shadow-lg z-50`}>
            <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-3 sm:py-2 rounded-t-2xl sm:rounded-t-xl font-semibold flex items-center justify-between">
              {title}
              {isMobile && (
                <button onClick={() => setActiveDropdown(null)} className="p-1">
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
              {filteredLocations.map((loc) => (
                <li
                  key={loc.id}
                  onClick={() => handleSelect(loc.name)}
                  className="px-4 py-3 sm:py-2 hover:bg-gray-100 active:bg-gray-200 cursor-pointer text-sm border-b sm:border-0"
                >
                  {loc.name}
                </li>
              ))}
              {filteredLocations.length === 0 && (
                <li className="px-4 py-3 sm:py-2 text-sm text-gray-400 text-center">
                  Aucun résultat
                </li>
              )}
            </ul>
          </div>
        </>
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
  value,
  onChange,
  required = false,
  error = false,
  minDate = null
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
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState(() => {
    if (value) {
      return value.getHours().toString().padStart(2, '0');
    }
    const now = new Date();
    const minTime = now.getTime() + (4 * 60 * 60 * 1000);
    return new Date(minTime).getHours().toString().padStart(2, '0');
  });
  const [selectedMinute, setSelectedMinute] = useState(() => {
    if (value) {
      return value.getMinutes().toString().padStart(2, '0');
    }
    return '00';
  });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const isOpen = activeDropdown === dropdownId;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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
      
      setSelectedHour(hours.toString().padStart(2, '0'));
      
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
        setSelectedHour(newHour.toString().padStart(2, '0'));
      }
      
      setSelectedMinute(roundedMinutes.toString().padStart(2, '0'));
    }
  }, [value]);

  const handleOpen = () => {
    setActiveDropdown(dropdownId);
  };

  const daysOfWeek = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  
  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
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
    
    const checkDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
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
    const minTime = currentTime.getTime() + (4 * 60 * 60 * 1000); // +4 heures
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
      return ['00', '15', '30', '45'];
    }
    
    const currentTime = new Date();
    const minTime = currentTime.getTime() + (4 * 60 * 60 * 1000); // +4 heures
    const minHour = new Date(minTime).getHours();
    const minMinute = new Date(minTime).getMinutes();
    
    // Si l'heure sélectionnée est après l'heure minimum, toutes les minutes sont disponibles
    if (hour > minHour) {
      return ['00', '15', '30', '45'];
    }
    
    // Si c'est l'heure minimum, filtrer les minutes
    if (hour === minHour) {
      const availableMinutes = [];
      for (const min of ['00', '15', '30', '45']) {
        if (parseInt(min) >= minMinute) {
          availableMinutes.push(min);
        }
      }
      
      // Si aucune minute n'est disponible dans cette heure, retourner un tableau vide
      return availableMinutes.length > 0 ? availableMinutes : ['00'];
    }
    
    return ['00', '15', '30', '45'];
  };

  const handleDateSelect = (day: number) => {
    if (isDateDisabled(day)) return;
    
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    
    // Si c'est aujourd'hui, on doit initialiser l'heure et les minutes correctement
    if (selectedDate.getTime() === today.getTime()) {
      const currentTime = new Date();
      const minTime = currentTime.getTime() + (4 * 60 * 60 * 1000); // +4 heures
      const minDate = new Date(minTime);
      const minHour = minDate.getHours();
      const minMinute = minDate.getMinutes();
      
      // Définir l'heure minimum
      let hourToSet = minHour;
      let minuteToSet = '00';
      
      // Trouver la prochaine minute valide (00, 15, 30, 45)
      const validMinutes = ['00', '15', '30', '45'];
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
        minuteToSet = '00';
      } else if (!foundValidMinute && minHour >= 23) {
        // Si on est trop tard dans la journée, on ne peut pas sélectionner aujourd'hui
        return;
      }
      
      setSelectedHour(hourToSet.toString().padStart(2, '0'));
      setSelectedMinute(minuteToSet);
      
      // Créer la date finale avec les heures et minutes correctes
      const finalDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day, hourToSet, parseInt(minuteToSet), 0, 0);
      onChange(finalDate);
    } else {
      // Pour les autres jours, utiliser les valeurs par défaut ou courantes
      const availableHours = getAvailableHours(newDate);
      if (availableHours.length > 0) {
        const currentHour = parseInt(selectedHour);
        if (!availableHours.includes(currentHour)) {
          setSelectedHour(availableHours[0].toString().padStart(2, '0'));
          newDate.setHours(availableHours[0]);
          setSelectedMinute('00');
          newDate.setMinutes(0);
        } else {
          newDate.setHours(parseInt(selectedHour));
          newDate.setMinutes(parseInt(selectedMinute));
        }
      }
      
      onChange(newDate);
    }
  };

  const handleMonthChange = (direction: 'prev' | 'next') => {
    const newMonth = new Date(currentMonth);
    if (direction === 'prev') {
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
    const hours = value.getHours().toString().padStart(2, '0');
    const minutes = value.getMinutes().toString().padStart(2, '0');
    
    return isMobile 
      ? `${day.toString().padStart(2, '0')}/${(value.getMonth() + 1).toString().padStart(2, '0')}/${year} ${hours}:${minutes}`
      : `${day} ${month} ${year} à ${hours}:${minutes}`;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && 
           currentMonth.getMonth() === today.getMonth() && 
           currentMonth.getFullYear() === today.getFullYear();
  };

  const isSelected = (day: number) => {
    if (!value) return false;
    return day === value.getDate() && 
           currentMonth.getMonth() === value.getMonth() && 
           currentMonth.getFullYear() === value.getFullYear();
  };

  const days = getDaysInMonth(currentMonth);
  const availableHours = getAvailableHours(value || undefined);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <div
        onClick={handleOpen}
        className={`relative cursor-pointer w-full border rounded-lg pl-8 sm:pl-9 pr-7 sm:pr-8 py-3 sm:py-2.5 text-xs sm:text-sm bg-white hover:border-gray-300 transition-colors ${
          error ? 'border-red-300' : 'border-gray-200'
        }`}
      >
        <Calendar className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-gray-400" />
        <span className={`block truncate ${!value ? 'text-gray-400' : 'text-gray-900'}`}>
          {formatSelectedDateTime()}
        </span>
        <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-gray-400" />
      </div>

      {isOpen && (
        <>
          {/* Overlay mobile */}
          {isMobile && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setActiveDropdown(null)} />
          )}
          
          <div className={`${
            isMobile 
              ? 'fixed bottom-0 left-0 right-0 rounded-t-2xl max-h-[85vh] transition-transform transform translate-y-0' 
              : 'absolute mt-2 w-full max-w-[320px] rounded-xl right-0 md:left-0'
          } bg-white shadow-lg z-50`}>
            <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-3 sm:py-2 rounded-t-2xl sm:rounded-t-xl font-semibold flex items-center justify-between">
              Sélectionner la date & heure
              {isMobile && (
                <button onClick={() => setActiveDropdown(null)} className="p-1">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="p-4 overflow-y-auto max-h-[calc(85vh-60px)] sm:max-h-none">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => handleMonthChange('prev')}
                  className="p-2 sm:p-1 hover:bg-gray-100 rounded-full"
                >
                  <ChevronDown className="w-5 h-5 transform rotate-90" />
                </button>
                <span className="font-semibold text-gray-800 text-sm sm:text-base">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button
                  onClick={() => handleMonthChange('next')}
                  className="p-2 sm:p-1 hover:bg-gray-100 rounded-full"
                >
                  <ChevronDown className="w-5 h-5 transform -rotate-90" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {daysOfWeek.map(day => (
                  <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 mb-4">
                {days.map((day, index) => (
                  <button
                    key={index}
                    onClick={() => day && handleDateSelect(day)}
                    disabled={!day || isDateDisabled(day)}
                    className={`
                      h-9 w-9 sm:h-8 sm:w-8 rounded-full text-sm font-medium transition-colors
                      ${!day ? 'invisible' : ''}
                      ${isDateDisabled(day!) ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''}
                      ${isToday(day!) && !isDateDisabled(day!) ? 'border-2 border-pink-300' : ''}
                      ${isSelected(day!) && !isDateDisabled(day!)
                        ? 'bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white' 
                        : !isDateDisabled(day!) ? 'hover:bg-pink-100 active:bg-pink-200 text-gray-700' : ''
                      }
                    `}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="border-t pt-4">
                <p className="text-sm font-medium text-gray-700 mb-3">Heure de départ</p>
                
                {availableHours.length === 0 ? (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
                    <AlertCircle className="inline-block w-4 h-4 mr-2" />
                    Aucune heure disponible pour aujourd'hui. Veuillez sélectionner une date ultérieure.
                  </div>
                ) : (
                  <div className="flex gap-2 items-center">
                    <select
                      value={selectedHour}
                      onChange={(e) => {
                        setSelectedHour(e.target.value);
                        if (value) {
                          const newDate = new Date(value);
                          newDate.setHours(parseInt(e.target.value));
                          
                          // Vérifier et ajuster les minutes si nécessaire
                          const availableMinutes = getAvailableMinutes(parseInt(e.target.value));
                          if (!availableMinutes.includes(selectedMinute) && availableMinutes.length > 0) {
                            setSelectedMinute(availableMinutes[0]);
                            newDate.setMinutes(parseInt(availableMinutes[0]));
                          }
                          
                          onChange(newDate);
                        }
                      }}
                      className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
                    >
                      {availableHours.map(hour => (
                        <option key={hour} value={hour.toString().padStart(2, '0')}>
                          {hour.toString().padStart(2, '0')}
                        </option>
                      ))}
                    </select>
                    <span className="text-gray-700 font-medium text-lg">:</span>
                    <select
                      value={selectedMinute}
                      onChange={(e) => {
                        setSelectedMinute(e.target.value);
                        if (value) {
                          const newDate = new Date(value);
                          newDate.setMinutes(parseInt(e.target.value));
                          onChange(newDate);
                        }
                      }}
                      className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
                    >
                      {getAvailableMinutes(parseInt(selectedHour)).length > 0 ? (
                        getAvailableMinutes(parseInt(selectedHour)).map(min => (
                          <option key={min} value={min}>{min}</option>
                        ))
                      ) : (
                        <option value="00">00</option>
                      )}
                    </select>
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveDropdown(null)}
                className="mt-4 w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                Appliquer
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ------------------- VehicleCategorySelect -------------------
const vehicleCategories = [
  { id: "sedan", name: "Berline" },
  { id: "suv", name: "SUV" },
  { id: "minivan", name: "Minivan" },
  { id: "van", name: "Van" },
];

function VehicleCategorySelect({
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  value,
  onChange,
  required = false,
  error = false
}: {
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  value: string;
  onChange: (categoryId: string) => void;
  required?: boolean;
  error?: boolean;
}) {
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const isOpen = activeDropdown === dropdownId;
  const selectedCategory = vehicleCategories.find(cat => cat.id === value);
  const displayText = selectedCategory ? selectedCategory.name : "Sélectionner une catégorie";
  
  const filtered = vehicleCategories.filter((cat) =>
    cat.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
        Catégorie de véhicule
        {required && <span className="text-red-500">*</span>}
      </label>
      <div
        onClick={handleToggle}
        className={`relative cursor-pointer w-full border rounded-lg pl-8 sm:pl-9 pr-7 sm:pr-8 py-3 sm:py-2.5 text-xs sm:text-sm bg-white hover:border-gray-300 transition-colors ${
          error ? 'border-red-300' : 'border-gray-200'
        }`}
      >
        <Car className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-gray-400" />
        <span className={`block truncate ${!value ? 'text-gray-400' : 'text-gray-900'}`}>{displayText}</span>
        <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-gray-400" />
      </div>

      {isOpen && (
        <>
          {/* Overlay mobile */}
          {isMobile && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setActiveDropdown(null)} />
          )}
          
          <div className={`${
            isMobile 
              ? 'fixed bottom-0 left-0 right-0 rounded-t-2xl max-h-[85vh] transition-transform transform translate-y-0' 
              : 'absolute mt-2 w-full max-w-[380px] rounded-xl right-0 md:left-0'
          } bg-white shadow-lg z-50`}>
            <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-3 sm:py-2 rounded-t-2xl sm:rounded-t-xl font-semibold flex items-center justify-between">
              Choisir une catégorie
              {isMobile && (
                <button onClick={() => setActiveDropdown(null)} className="p-1">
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
  );
}

// ------------------- Page principale -------------------
interface TransferSearchComponentProps {
  onSearchSubmit?: (data: {
    isValid: boolean;
    category: string;
    categoryName: string;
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

export default function TransferSearchComponent({ onSearchSubmit }: TransferSearchComponentProps) {
  const [tripType, setTripType] = useState<"aeroport" | "inter_city">("aeroport");
  const [roundTrip, setRoundTrip] = useState<"one_way" | "round_trip">("one_way");
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const [invertDepartureArrival, setInvertDepartureArrival] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  // États pour les champs
  const [departureAller, setDepartureAller] = useState("");
  const [arrivalAller, setArrivalAller] = useState("");
  const [dateAller, setDateAller] = useState<Date | null>(null);
  const [vehicleCategory, setVehicleCategory] = useState(""); // Une seule catégorie pour aller et retour

  const [departureRetour, setDepartureRetour] = useState("");
  const [arrivalRetour, setArrivalRetour] = useState("");
  const [dateRetour, setDateRetour] = useState<Date | null>(null);

  // Fonction pour vérifier si une location est un aéroport
  const isLocationAirport = (locationName: string): boolean => {
    const location = locations.find(loc => 
      loc.name === locationName && loc.statut === "ACTIVE"
    );
    return location ? location.isAeroport : false;
  };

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
    
    // Réinitialiser l'état de recherche
    if (onSearchSubmit) {
      onSearchSubmit({
        isValid: false,
        category: "",
        categoryName: "",
        searchDetails: undefined
      });
    }
  };

  // Validation
  const isFormValid = () => {
    const baseValid = departureAller && arrivalAller && dateAller && vehicleCategory;
    
    if (roundTrip === "round_trip") {
      return baseValid && departureRetour && arrivalRetour && dateRetour;
    }
    
    return baseValid;
  };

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

  const handleSubmit = () => {
    if (isFormValid()) {
      setShowErrors(false);
      
      // Récupérer le nom de la catégorie
      const selectedCategory = vehicleCategories.find(cat => cat.id === vehicleCategory);
      const categoryName = selectedCategory ? selectedCategory.name : "";
      
      // Déterminer si le départ est depuis un aéroport
      // Si invertDepartureArrival est true, on veut que le départ soit un aéroport
      // Si invertDepartureArrival est false, on veut que le départ soit une ville (et l'arrivée un aéroport)
      const fromAirport = invertDepartureArrival;
      
      // Appeler le callback avec les données de recherche
      if (onSearchSubmit) {
        onSearchSubmit({
          isValid: true,
          category: vehicleCategory,
          categoryName: categoryName,
          searchDetails: {
            departure: departureAller,
            arrival: arrivalAller,
            departureDate: dateAller,
            returnDate: roundTrip === "round_trip" ? dateRetour : undefined,
            tripType: roundTrip,
            tripDirection: tripType,
            fromAirport: fromAirport
          }
        });
      }
    } else {
      setShowErrors(true);
      if (onSearchSubmit) {
        onSearchSubmit({
          isValid: false,
          category: "",
          categoryName: "",
          searchDetails: undefined
        });
      }
    }
  };

  return (
    <div className="w-full rounded-3xl max-w-6xl mt-4 sm:mt-10 px-2 sm:px-4">
     
      
      {/* Boutons Haut */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch gap-2">
        {/* Bloc 1 : Transfert */}
        <div className="bg-white rounded-t-2xl sm:rounded-t-3xl p-3 sm:p-4 md:p-2 w-full sm:w-auto">
          <div className="flex gap-2 md:gap-4 justify-center sm:justify-start">
            <button
              className={`px-4 sm:px-4 py-2 sm:py-1 rounded-full font-semibold transition text-sm md:text-base flex items-center gap-2 ${
                tripType === "aeroport"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-gray-100 text-black"
              }`}
              onClick={() => setTripType("aeroport")}
            >
              <Plane size={16} className="hidden sm:inline" />
              <span>Transfert Aéroport</span>
            </button>
          </div>
        </div>

        {/* Bloc 2 : Aller simple / Aller retour */}
        <div className="bg-white rounded-t-2xl sm:rounded-t-3xl w-full sm:w-auto flex justify-center sm:justify-end">
          <div className="flex gap-0">
            <button
              className={`px-4 sm:px-6 py-2.5 rounded-tl-2xl sm:rounded-tl-3xl rounded-br-2xl sm:rounded-br-3xl font-medium transition text-xs sm:text-sm ${
                roundTrip === "one_way"
                  ? "bg-[#ec5578] text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setRoundTrip("one_way")}
            >
              Aller - Simple
            </button>
            <button
              className={`px-4 sm:px-6 py-2.5 rounded-tr-2xl sm:rounded-tr-3xl rounded-bl-2xl sm:rounded-bl-3xl font-medium transition text-xs sm:text-sm ${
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
      <div className="bg-white rounded-b-2xl sm:rounded-b-3xl p-3 sm:p-4 md:p-6 shadow-md">
        {/* Checkbox pour inverser départ/arrivée */}
        <div className="mb-4 flex items-center">
          <div className="relative">
            <input
              type="checkbox"
              id="invertDepartureArrival"
              checked={invertDepartureArrival}
              onChange={(e) => setInvertDepartureArrival(e.target.checked)}
              className="sr-only"
            />
            <label
              htmlFor="invertDepartureArrival"
              className={`block w-4 h-4 rounded border-2 cursor-pointer transition-all ${
                invertDepartureArrival
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] border-[#f24c74]"
                  : "bg-white border-gray-300"
              }`}
            >
              {invertDepartureArrival && (
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
              )}
            </label>
          </div>
          <label htmlFor="invertDepartureArrival" className="ml-2 text-xs sm:text-sm text-gray-700 cursor-pointer">
            Départ depuis l'aéroport
          </label>
        </div>

        <div className="flex flex-col gap-4 md:gap-6">
          {/* Mode Aller Simple */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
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
              />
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
              />
              <DateTimePicker 
                label="Date & Heure départ" 
                dropdownId="date-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                value={dateAller}
                onChange={setDateAller}
                required
                error={showErrors && !dateAller}
              />
              <VehicleCategorySelect 
                dropdownId="vehicle-category"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                value={vehicleCategory}
                onChange={setVehicleCategory}
                required
                error={showErrors && !vehicleCategory}
              />
            </div>
          </div>

          {roundTrip === "round_trip" && (
            <>
              <div className="border-t pt-4 md:pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <AirportSelect 
                    label="Point de départ" 
                    dropdownId="depart-retour"
                    activeDropdown={activeDropdown}
                    setActiveDropdown={setActiveDropdown}
                    isAirport={invertDepartureArrival ? false : true}
                    value={departureRetour}
                    onChange={setDepartureRetour}
                    required
                    error={showErrors && !departureRetour}
                  />
                  <AirportSelect 
                    label="Point d'arrivée" 
                    dropdownId="arrivee-retour"
                    activeDropdown={activeDropdown}
                    setActiveDropdown={setActiveDropdown}
                    isAirport={invertDepartureArrival ? true : false}
                    value={arrivalRetour}
                    onChange={setArrivalRetour}
                    required
                    error={showErrors && !arrivalRetour}
                  />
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
                  />
                </div>
               
              </div>
            </>
          )}

          
          {/* Boutons de recherche et réinitialisation */}
          <div className="mt-2 sm:mt-4 flex flex-col sm:flex-row gap-3 justify-center sm:justify-end">
            <button
              onClick={resetForm}
              className="w-full sm:w-auto font-medium px-4 sm:px-6 py-3 rounded-full transition-all text-base border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 active:scale-95 flex items-center justify-center gap-2"
            >
              <RotateCcw size={18} />
              <span>Réinitialiser</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={showErrors && !isFormValid()}
              className={`w-full sm:w-auto font-medium px-6 sm:px-8 py-3 rounded-full transition-all text-base ${
                isFormValid() 
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white hover:opacity-90 cursor-pointer active:scale-95"
                  : showErrors && !isFormValid()
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white hover:opacity-90 cursor-pointer active:scale-95"
              }`}
            >
              Rechercher
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}