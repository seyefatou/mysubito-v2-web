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

// ------------------- AirportSelect -------------------
const airports = [
  "Aéroport International de Blaise Diagne",
  "Aéroport Léopold Sédar Senghor",
];

const cities = [
  "Dakar",
  "Saint-Louis",
  "Touba",
  "Thiès",
  "Ziguinchor",
  "Kaolack",
  "Mbour",
  "Rufisque",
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
  const locations = isAirport ? airports : cities;

  const filtered = locations.filter((a) =>
    a.toLowerCase().includes(query.toLowerCase())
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
              {filtered.map((a) => (
                <li
                  key={a}
                  onClick={() => handleSelect(a)}
                  className="px-4 py-3 sm:py-2 hover:bg-gray-100 active:bg-gray-200 cursor-pointer text-sm border-b sm:border-0"
                >
                  {a}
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

// ------------------- DateTimePicker -------------------
function DateTimePicker({ 
  label,
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  value,
  onChange,
  required = false,
  error = false
}: { 
  label: string;
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  value: Date | null;
  onChange: (date: Date) => void;
  required?: boolean;
  error?: boolean;
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState("12");
  const [selectedMinute, setSelectedMinute] = useState("00");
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

  const handleDateSelect = (day: number) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    newDate.setHours(parseInt(selectedHour), parseInt(selectedMinute));
    onChange(newDate);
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
      ? `${day}/${value.getMonth() + 1}/${year} ${hours}:${minutes}`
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
                    disabled={!day}
                    className={`
                      h-9 w-9 sm:h-8 sm:w-8 rounded-full text-sm font-medium transition-colors
                      ${!day ? 'invisible' : ''}
                      ${isToday(day!) ? 'border-2 border-pink-300' : ''}
                      ${isSelected(day!) 
                        ? 'bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white' 
                        : 'hover:bg-pink-100 active:bg-pink-200 text-gray-700'
                      }
                    `}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="border-t pt-4">
                <p className="text-sm font-medium text-gray-700 mb-3">Heure de départ</p>
                <div className="flex gap-2 items-center">
                  <select
                    value={selectedHour}
                    onChange={(e) => {
                      setSelectedHour(e.target.value);
                      if (value) {
                        const newDate = new Date(value);
                        newDate.setHours(parseInt(e.target.value));
                        onChange(newDate);
                      }
                    }}
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
                  >
                    {Array.from({ length: 24 }, (_, i) => (
                      <option key={i} value={i.toString().padStart(2, '0')}>
                        {i.toString().padStart(2, '0')}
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
                    {['00', '15', '30', '45'].map(min => (
                      <option key={min} value={min}>{min}</option>
                    ))}
                  </select>
                </div>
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
  const [vehicleCategoryAller, setVehicleCategoryAller] = useState("");

  const [departureRetour, setDepartureRetour] = useState("");
  const [arrivalRetour, setArrivalRetour] = useState("");
  const [dateRetour, setDateRetour] = useState<Date | null>(null);
  const [vehicleCategoryRetour, setVehicleCategoryRetour] = useState("");

  // Fonction de réinitialisation
  const resetForm = () => {
    setDepartureAller("");
    setArrivalAller("");
    setDateAller(null);
    setVehicleCategoryAller("");
    
    setDepartureRetour("");
    setArrivalRetour("");
    setDateRetour(null);
    setVehicleCategoryRetour("");
    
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
    const baseValid = departureAller && arrivalAller && dateAller && vehicleCategoryAller;
    
    if (roundTrip === "round_trip") {
      return baseValid && departureRetour && arrivalRetour && dateRetour && vehicleCategoryRetour;
    }
    
    return baseValid;
  };

  const getMissingFields = () => {
    const missing = [];
    
    if (!departureAller) missing.push("Point de départ (aller)");
    if (!arrivalAller) missing.push("Point d'arrivée (aller)");
    if (!dateAller) missing.push("Date & Heure départ");
    if (!vehicleCategoryAller) missing.push("Catégorie de véhicule (aller)");
    
    if (roundTrip === "round_trip") {
      if (!departureRetour) missing.push("Point de départ (retour)");
      if (!arrivalRetour) missing.push("Point d'arrivée (retour)");
      if (!dateRetour) missing.push("Date & Heure retour");
      if (!vehicleCategoryRetour) missing.push("Catégorie de véhicule (retour)");
    }
    
    return missing;
  };

  const handleSubmit = () => {
    if (isFormValid()) {
      setShowErrors(false);
      
      // Récupérer le nom de la catégorie
      const selectedCategory = vehicleCategories.find(cat => cat.id === vehicleCategoryAller);
      const categoryName = selectedCategory ? selectedCategory.name : "";
      
      // Appeler le callback avec les données de recherche
      if (onSearchSubmit) {
        onSearchSubmit({
          isValid: true,
          category: vehicleCategoryAller,
          categoryName: categoryName,
          searchDetails: {
            departure: departureAller,
            arrival: arrivalAller,
            departureDate: dateAller,
            returnDate: roundTrip === "round_trip" ? dateRetour : undefined,
            tripType: roundTrip,
            tripDirection: tripType,
            fromAirport: invertDepartureArrival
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
                dropdownId="vehicle-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                value={vehicleCategoryAller}
                onChange={setVehicleCategoryAller}
                required
                error={showErrors && !vehicleCategoryAller}
              />
            </div>
          </div>

          {roundTrip === "round_trip" && (
            <>
              <div className="border-t pt-4 md:pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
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
                  />
                  <VehicleCategorySelect 
                    dropdownId="vehicle-retour"
                    activeDropdown={activeDropdown}
                    setActiveDropdown={setActiveDropdown}
                    value={vehicleCategoryRetour}
                    onChange={setVehicleCategoryRetour}
                    required
                    error={showErrors && !vehicleCategoryRetour}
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