import { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Calendar,
  Users,
  ChevronDown,
  Search,
  Minus,
  Plus,
PlaneIcon as AirplaneCarIcon,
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
  isAirport = true
}: { 
  label: string;
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  isAirport?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOpen = activeDropdown === dropdownId;
  const locations = isAirport ? airports : cities;

  const filtered = locations.filter((a) =>
    a.toLowerCase().includes(query.toLowerCase())
  );

  // Fermer le dropdown si on clique à l'extérieur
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

  const placeholder = isAirport ? "Sélectionner un aéroport" : "Sélectionner une ville";
  const title = isAirport ? "Choisir un aéroport" : "Choisir une ville";

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} <span className="text-xs text-gray-500">({isAirport ? "Aéroport" : "Ville"})</span>
      </label>
      <div
        onClick={handleToggle}
        className="relative cursor-pointer w-full border border-gray-200 rounded-lg pl-9 pr-8 py-2.5 text-sm text-gray-900 bg-white hover:border-gray-300"
      >
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <span className="block truncate">{selected || placeholder}</span>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full bg-white rounded-xl shadow-lg z-50">
          {/* Bandeau gradient */}
          <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-2 rounded-t-xl font-semibold">
            {title}
          </div>

          {/* Zone de recherche */}
          <div className="p-2 border-b flex items-center">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher..."
              className="w-full text-sm outline-none"
            />
          </div>

          {/* Résultats */}
          <ul className="max-h-48 overflow-y-auto">
            {filtered.map((a) => (
              <li
                key={a}
                onClick={() => {
                  setSelected(a);
                  setActiveDropdown(null);
                }}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {a}
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-4 py-2 text-sm text-gray-400">
                Aucun résultat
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
  setActiveDropdown 
}: { 
  label: string;
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
}) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState("12");
  const [selectedMinute, setSelectedMinute] = useState("00");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOpen = activeDropdown === dropdownId;

  // Fermer le dropdown si on clique à l'extérieur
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

  // Jours de la semaine en français
  const daysOfWeek = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  
  // Mois en français
  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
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
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(newDate);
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
    if (!selectedDate) return "Choisir une date";
    
    const day = selectedDate.getDate();
    const month = monthNames[selectedDate.getMonth()];
    const year = selectedDate.getFullYear();
    
    return `${day} ${month} ${year} à ${selectedHour}:${selectedMinute}`;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && 
           currentMonth.getMonth() === today.getMonth() && 
           currentMonth.getFullYear() === today.getFullYear();
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return day === selectedDate.getDate() && 
           currentMonth.getMonth() === selectedDate.getMonth() && 
           currentMonth.getFullYear() === selectedDate.getFullYear();
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div
        onClick={handleOpen}
        className="relative cursor-pointer w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-gray-900 bg-white hover:border-gray-300"
      >
        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <span className="block truncate">
          {formatSelectedDateTime()}
        </span>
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
                onClick={() => handleMonthChange('prev')}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronDown className="w-5 h-5 transform rotate-90" />
              </button>
              <span className="font-semibold text-gray-800">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </span>
              <button
                onClick={() => handleMonthChange('next')}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronDown className="w-5 h-5 transform -rotate-90" />
              </button>
            </div>

            {/* Jours de la semaine */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {daysOfWeek.map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* Grille des jours */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {days.map((day, index) => (
                <button
                  key={index}
                  onClick={() => day && handleDateSelect(day)}
                  disabled={!day}
                  className={`
                    h-8 w-8 rounded-full text-sm font-medium transition-colors
                    ${!day ? 'invisible' : ''}
                    ${isToday(day!) ? 'border-2 border-pink-300' : ''}
                    ${isSelected(day!) 
                      ? 'bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white' 
                      : 'hover:bg-pink-100 text-gray-700'
                    }
                  `}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Sélection de l'heure */}
            <div className="border-t pt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Heure de départ</p>
              <div className="flex gap-2 items-center">
                <select
                  value={selectedHour}
                  onChange={(e) => setSelectedHour(e.target.value)}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                >
                  {Array.from({ length: 24 }, (_, i) => (
                    <option key={i} value={i.toString().padStart(2, '0')}>
                      {i.toString().padStart(2, '0')}
                    </option>
                  ))}
                </select>
                <span className="text-gray-700 font-medium">:</span>
                <select
                  value={selectedMinute}
                  onChange={(e) => setSelectedMinute(e.target.value)}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                >
                  {['00', '15', '30', '45'].map(min => (
                    <option key={min} value={min}>{min}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bouton Appliquer */}
            <button
              onClick={() => setActiveDropdown(null)}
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

// ------------------- PassengerSelect -------------------
const categories = [
  { key: "adulte", label: "Adulte", desc: "18 ans et plus" },
  { key: "etudiant", label: "Etudiant(es)", desc: "18 ans et plus" },
  { key: "ado", label: "Adolescent(es)", desc: "12-17 ans" },
  { key: "enfant", label: "Enfant(s)", desc: "2-11 ans" },
  { key: "bebe_siege", label: "Enfant(s) sur sièges", desc: "Moins de 2 ans" },
  { key: "bebe_genoux", label: "Enfant(s) sur genoux", desc: "Moins de 2 ans" },
];

const classes = ["Économique", "Économique premium", "Affaires", "Première"];

function PassengerSelect({
  dropdownId,
  activeDropdown,
  setActiveDropdown
}: {
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
}) {
  const [counts, setCounts] = useState<Record<string, number>>({
    adulte: 1,
    etudiant: 0,
    ado: 0,
    enfant: 0,
    bebe_siege: 0,
    bebe_genoux: 0,
  });
  const [travelClass, setTravelClass] = useState("Économique");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOpen = activeDropdown === dropdownId;
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  // Fermer le dropdown si on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        if (isOpen) setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setActiveDropdown]);

  const toggleCount = (key: string, delta: number) => {
    setCounts((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key] + delta),
    }));
  };

  const handleToggle = () => {
    if (isOpen) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(dropdownId);
    }
  };

  const summary = `${total} voyageur${total > 1 ? "s" : ""} - ${travelClass}`;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Voyageurs
      </label>
      <div
        onClick={handleToggle}
        className="relative cursor-pointer w-full border border-gray-200 rounded-lg pl-9 pr-8 py-2.5 text-sm text-gray-900 bg-white hover:border-gray-300"
      >
        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <span className="block truncate">{summary}</span>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full max-w-[320px] bg-white rounded-xl shadow-lg z-50 right-0 md:left-0">
          <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-2 rounded-t-xl font-semibold">
            Voyageur(euses)
          </div>

          <div className="p-4 space-y-3">
            {categories.map((c) => (
              <div
                key={c.key}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <p className="text-sm font-medium">{c.label}</p>
                  <p className="text-xs text-gray-500">{c.desc}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleCount(c.key, -1)}
                    className="p-1 border rounded disabled:opacity-30"
                    disabled={counts[c.key] === 0}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center">{counts[c.key]}</span>
                  <button
                    onClick={() => toggleCount(c.key, 1)}
                    className="p-1 border rounded"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}

            <div>
              <p className="text-sm font-medium mb-2">Classe</p>
              <div className="flex flex-wrap gap-2">
                {classes.map((cl) => (
                  <button
                    key={cl}
                    onClick={() => setTravelClass(cl)}
                    className={`px-3 py-1 rounded-full text-xs md:text-sm ${
                      travelClass === cl
                        ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {cl}
                  </button>
                ))}
              </div>
            </div>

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

// ------------------- Page principale -------------------
export default function FlightSearchComponent() {
  const [tripType, setTripType] = useState<"aeroport" | "inter_city">("aeroport");
  const [roundTrip, setRoundTrip] = useState<"one_way" | "round_trip">("one_way");
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const [invertDepartureArrival, setInvertDepartureArrival] = useState(false);

  const handleSubmit = () => {
    alert("Recherche lancée !");
  };

  return (
    <div className="w-full rounded-3xl max-w-6xl mt-10  px-4">
      {/* Boutons Haut */}
      <div className="flex flex-col md:flex-row justify-between items-stretch gap-2 ">
        {/* Bloc 1 : Transfert */}
        <div className="bg-white rounded-t-3xl p-4 md:p-2 w-full md:w-auto">
  <div className="flex gap-2 md:gap-4 justify-center md:justify-start">
    <button
      className={`px-3 md:px-4 py-1 rounded-full font-semibold transition text-sm md:text-base flex items-center gap-2 ${
        tripType === "aeroport"
          ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
          : "bg-gray-100 text-black"
      }`}
      onClick={() => setTripType("aeroport")}
    >
      <AirplaneCarIcon size={16} />
      Transfert Aéroport
    </button>
  </div>
</div>

   {/* Bloc 2 : Aller simple / Aller retour */}
{/* Bloc 2 : Aller simple / Aller retour */}
<div className="bg-white rounded-t-3xl w-full md:w-auto flex justify-center md:justify-end">
  <div className="flex gap-0">
    <button
      className={`px-6 py-2.5 rounded-tl-3xl rounded-br-3xl font-medium transition text-sm ${
        roundTrip === "one_way"
          ? "bg-[#ec5578] text-white"
          : "bg-white text-gray-600 "
      }`}
      onClick={() => setRoundTrip("one_way")}
    >
      Aller - Simple
    </button>
    <button
      className={`px-6 py-2.5 rounded-tr-3xl rounded-bl-3xl font-medium transition text-sm ${
        roundTrip === "round_trip"
          ? "bg-[#ec5578] text-white"
          : "bg-white text-gray-600  "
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
          <label htmlFor="invertDepartureArrival" className="ml-2 text-sm text-gray-700 cursor-pointer">
            Départ depuis l'aéroport
          </label>
        </div>

        <div className="flex flex-col gap-4 md:gap-6">
          {/* Mode Aller Simple */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <AirportSelect 
                label="Point de départ" 
                dropdownId="depart-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                isAirport={invertDepartureArrival ? true : false}
              />
              <AirportSelect 
                label="Point d'arrivée" 
                dropdownId="arrivee-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                isAirport={invertDepartureArrival ? false : true}
              />
              <DateTimePicker 
                label="Date & Heure départ" 
                dropdownId="date-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
              />
              <PassengerSelect 
                dropdownId="passengers-aller"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
              />
            </div>
          </div>

          {roundTrip === "round_trip" && (
            <>
              <div className="border-t pt-4 md:pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <AirportSelect 
                    label="Point de départ" 
                    dropdownId="depart-retour"
                    activeDropdown={activeDropdown}
                    setActiveDropdown={setActiveDropdown}
                    isAirport={invertDepartureArrival ? false : true}
                  />
                  <AirportSelect 
                    label="Point d'arrivée" 
                    dropdownId="arrivee-retour"
                    activeDropdown={activeDropdown}
                    setActiveDropdown={setActiveDropdown}
                    isAirport={invertDepartureArrival ? true : false}
                  />
                  <DateTimePicker 
                    label="Date & Heure retour" 
                    dropdownId="date-retour"
                    activeDropdown={activeDropdown}
                    setActiveDropdown={setActiveDropdown}
                  />
                  <PassengerSelect 
                    dropdownId="passengers-retour"
                    activeDropdown={activeDropdown}
                    setActiveDropdown={setActiveDropdown}
                  />
                </div>
              </div>
            </>
          )}

          {/* Bouton unique de recherche */}
          <div className="mt-4 flex justify-center md:justify-end">
            <button
              onClick={handleSubmit}
              className="w-full md:w-auto bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-medium px-8 py-3 rounded-full hover:opacity-90 transition-opacity text-base"
            >
              Rechercher
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}