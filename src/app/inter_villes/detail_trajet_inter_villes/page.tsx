"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Calendar,
  Car,
  ChevronDown,
  Search,
  MapPin,
  ArrowRight,
  Clock,
  Shield,
  Users,
  X,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VehicleListe from "@/components/VehicleListe";

// Types
type DropdownType = string | null;

interface Ville {
  id: number;
  name: string;
  description?: string;
  image?: string[];
  isAeroport: boolean;
  statut: string;
  pays?: string;
}

interface TrajetData {
  id: number;
  titre: string;
  prixAllerSimple: number;
  prixAllerRetour: number;
  villeDepart: Ville;
  villeArrivee: Ville;
  image?: string;
}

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

interface TrajetInterVille {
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
  villeArrivee: Ville;
  villeDepart: Ville;
  vehicule: Vehicule;
}

// Composant DatePicker (même que dans TrajetDetailPage)
function DatePicker({
  label,
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  value,
  onChange,
  minDate = null,
}: {
  label: string;
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  value: Date | null;
  onChange: (date: Date) => void;
  minDate?: Date | null;
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState("10");
  const [selectedMinute, setSelectedMinute] = useState("00");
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

  const isDateDisabled = (day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const checkDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    checkDate.setHours(0, 0, 0, 0);

    if (checkDate < today) return true;

    if (minDate) {
      const minDateOnly = new Date(minDate);
      minDateOnly.setHours(0, 0, 0, 0);
      if (checkDate < minDateOnly) return true;
    }

    return false;
  };

  const handleDateSelect = (day: number) => {
    if (isDateDisabled(day)) return;

    const newDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day,
      parseInt(selectedHour),
      parseInt(selectedMinute)
    );
    onChange(newDate);
  };

  const formatSelectedDate = () => {
    if (!value) return "Choisir une date";

    const day = value.getDate();
    const month = monthNames[value.getMonth()];
    const year = value.getFullYear();
    const hours = value.getHours().toString().padStart(2, "0");
    const minutes = value.getMinutes().toString().padStart(2, "0");

    return `${day} ${month} ${year} à ${hours}:${minutes}`;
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
    if (!value) return false;
    return (
      day === value.getDate() &&
      currentMonth.getMonth() === value.getMonth() &&
      currentMonth.getFullYear() === value.getFullYear()
    );
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="relative flex-1" ref={dropdownRef}>
      <div
        onClick={() => setActiveDropdown(isOpen ? null : dropdownId)}
        className="flex items-center gap-2 px-4 py-3 w-full cursor-pointer rounded-lg bg-white hover:bg-gray-50 transition-all border border-gray-200"
      >
        <Calendar className="w-5 h-5 text-gray-400" />
        <div className="flex flex-col flex-1">
          <span className="text-xs font-medium text-gray-500">{label}</span>
          <span className="text-sm font-semibold text-gray-800">
            {formatSelectedDate()}
          </span>
        </div>
        <ChevronDown className="w-5 h-5 text-gray-400" />
      </div>

      {isOpen && (
        <>
          {isMobile && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={() => setActiveDropdown(null)}
            />
          )}

          <div
            className={`${
              isMobile
                ? "fixed bottom-0 left-0 right-0 rounded-t-2xl max-h-[85vh]"
                : "absolute mt-2 w-full max-w-[320px] rounded-xl"
            } bg-white shadow-lg z-50`}
          >
            <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-3 rounded-t-xl font-semibold flex items-center justify-between">
              Sélectionner la date
              {isMobile && (
                <button onClick={() => setActiveDropdown(null)} className="p-1">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() =>
                    setCurrentMonth(
                      new Date(
                        currentMonth.getFullYear(),
                        currentMonth.getMonth() - 1
                      )
                    )
                  }
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <ChevronDown className="w-5 h-5 transform rotate-90" />
                </button>
                <span className="font-semibold text-gray-800">
                  {monthNames[currentMonth.getMonth()]}{" "}
                  {currentMonth.getFullYear()}
                </span>
                <button
                  onClick={() =>
                    setCurrentMonth(
                      new Date(
                        currentMonth.getFullYear(),
                        currentMonth.getMonth() + 1
                      )
                    )
                  }
                  className="p-2 hover:bg-gray-100 rounded-full"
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

              <div className="grid grid-cols-7 gap-1 mb-4">
                {days.map((day, index) => (
                  <button
                    key={index}
                    onClick={() => day && handleDateSelect(day)}
                    disabled={!day || isDateDisabled(day)}
                    className={`
                      h-9 w-9 rounded-full text-sm font-medium transition-colors
                      ${!day ? "invisible" : ""}
                      ${isDateDisabled(day!) ? "bg-gray-100 text-gray-400 cursor-not-allowed" : ""}
                      ${isToday(day!) && !isDateDisabled(day!) ? "border-2 border-pink-300" : ""}
                      ${
                        isSelected(day!) && !isDateDisabled(day!)
                          ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                          : !isDateDisabled(day!)
                            ? "hover:bg-pink-100 text-gray-700"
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
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  >
                    {Array.from({ length: 24 }, (_, i) => (
                      <option key={i} value={i.toString().padStart(2, "0")}>
                        {i.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  <span className="text-gray-700 font-medium">:</span>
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
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  >
                    {["00", "15", "30", "45"].map((min) => (
                      <option key={min} value={min}>
                        {min}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={() => setActiveDropdown(null)}
                className="mt-4 w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-3 rounded-full font-medium hover:opacity-90"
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

// Composant CategorySelect
const vehicleCategories = [
  { id: "berline", name: "Berline" },
  { id: "monospace", name: "Monospace" },
  { id: "minibus", name: "Minivan" },
  { id: "bus", name: "Van" },
  { id: "utilitaire", name: "Utilitaire" },
];

function CategorySelect({
  dropdownId,
  activeDropdown,
  setActiveDropdown,
  value,
  onChange,
}: {
  dropdownId: string;
  activeDropdown: DropdownType;
  setActiveDropdown: (id: DropdownType) => void;
  value: string;
  onChange: (categoryId: string) => void;
}) {
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isOpen = activeDropdown === dropdownId;

  const selectedCategory = vehicleCategories.find((cat) => cat.id === value);
  const displayText = selectedCategory
    ? selectedCategory.name
    : "Sélectionner une catégorie";

  const filtered = vehicleCategories.filter((cat) =>
    cat.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative flex-1" ref={dropdownRef}>
      <div
        onClick={() => setActiveDropdown(isOpen ? null : dropdownId)}
        className="flex items-center gap-2 px-4 py-3 w-full cursor-pointer rounded-lg bg-white hover:bg-gray-50 transition-all border border-gray-200"
      >
        <Car className="w-5 h-5 text-gray-400" />
        <div className="flex flex-col flex-1">
          <span className="text-xs font-medium text-gray-500">Catégorie</span>
          <span className="text-sm font-semibold text-gray-800">
            {displayText}
          </span>
        </div>
        <ChevronDown className="w-5 h-5 text-gray-400" />
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full bg-white rounded-xl shadow-lg z-50">
          <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-2 rounded-t-xl font-semibold">
            Choisir une catégorie
          </div>

          <div className="p-3 border-b flex items-center">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher..."
              className="w-full text-sm outline-none"
            />
          </div>

          <ul className="max-h-48 overflow-y-auto">
            {filtered.map((category) => (
              <li
                key={category.id}
                onClick={() => {
                  onChange(category.id);
                  setActiveDropdown(null);
                  setQuery("");
                }}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {category.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// Composant principal avec Suspense
function InterVilleDetailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const vehicleListRef = useRef<HTMLDivElement | null>(null);

  const [trajetData, setTrajetData] = useState<TrajetData | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const [tripType, setTripType] = useState<"one_way" | "round_trip">("one_way");
  const [dateAller, setDateAller] = useState<Date | null>(null);
  const [dateRetour, setDateRetour] = useState<Date | null>(null);
  const [vehicleCategory, setVehicleCategory] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [vehiclesList, setVehiclesList] = useState<TrajetInterVille[]>([]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const trajetParam = searchParams.get("trajet");
    if (trajetParam) {
      try {
        const parsed = JSON.parse(trajetParam);
        console.log("Trajet inter-villes reçu avec ID:", parsed.id);
        setTrajetData(parsed);
      } catch (error) {
        console.error("Erreur parsing trajet data:", error);
        router.push("/");
      }
    } else {
      router.push("/");
    }
  }, [searchParams, router]);

  // Formatage des prix
  const formatPrice = (price: number): string => {
    return price.toLocaleString("fr-FR") + " FCFA";
  };

  // Fonction de recherche
  const handleSearch = async () => {
    if (!trajetData || !dateAller || !vehicleCategory) return;

    setIsSearching(true);
    setShowResults(false);

    try {
      const selectedCategory = vehicleCategories.find(
        (cat) => cat.id === vehicleCategory
      );
      const _categoryName = selectedCategory ? selectedCategory.name : "";

      // Mapper le type de véhicule avec la catégorie API (même mapping que InterCitySearchComponent)
      const categoryMap: { [key: string]: string } = {
        berline: "Berline",
        monospace: "Monospace",
        minibus: "Minivan",
        bus: "Van",
        utilitaire: "Utilitaire",
      };

      const vehiculeCategorie = categoryMap[vehicleCategory] || "";

      //   console.log(🔍 Recherche de trajets inter-villes...);
      //   console.log(Départ: ${trajetData.villeDepart.name} (ID: ${trajetData.villeDepart.id}));
      //   console.log(Arrivée: ${trajetData.villeArrivee.name} (ID: ${trajetData.villeArrivee.id}));
      //   console.log(Catégorie: ${vehiculeCategorie});

      // Construire l'URL avec les query parameters
      const params = new URLSearchParams({
        villeDepartId: trajetData.villeDepart.id.toString(),
        villeArriveeId: trajetData.villeArrivee.id.toString(),
        vehiculeCategorie: vehiculeCategorie,
      });

      const url = `https://api.mysubito.net/v1/trajet-inter-ville?${params.toString()}`;

      //   console.log('🔍 Requête API trajets:', url);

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

      const result = await response.json();
      console.log("✅ Réponse API trajets:", result);

      if (result.status === 200 && result.data && result.data.list) {
        const vehiclesList = result.data.list;
        // console.log(✅ ${vehiclesList.length} trajets/véhicules trouvés);

        // Afficher les détails de chaque trajet
        vehiclesList.forEach((trajet: TrajetInterVille, index: number) => {
          console.log(`
Trajet ${index + 1}:
- ID: ${trajet.id}
- Véhicule: ${trajet.vehicule.marque} ${trajet.vehicule.model}
- Catégorie: ${trajet.vehicule.categorie}
- Prix Aller Simple: ${trajet.prixAllerSimple} FCFA
- Prix Aller-Retour: ${trajet.prixAllerRetour} FCFA
- Places: ${trajet.vehicule.nombrePlace}
- Bagages: ${trajet.vehicule.petitBagage} petits, ${trajet.vehicule.grandBagage} grands
          `);
        });

        setVehiclesList(vehiclesList);
        setShowResults(true);

        // Scroll vers les résultats
        setTimeout(() => {
          vehicleListRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      } else {
        console.log("⚠ Aucun trajet trouvé");
        setVehiclesList([]);
        setShowResults(true);
      }
    } catch (error) {
      console.error("❌ Erreur lors de la recherche:", error);
      setVehiclesList([]);
    } finally {
      setIsSearching(false);
    }
  };

  if (!trajetData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section avec image */}
      <div
        className="relative h-[300px] sm:h-[400px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${trajetData.image || "/assets/images/header.jpg"})`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 h-full flex items-center justify-center text-white">
          <div className="text-center px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              {trajetData.titre}
            </h1>
            <div className="flex items-center justify-center gap-2 text-lg">
              <MapPin className="w-5 h-5" />
              <span>{trajetData.villeDepart.name}</span>
              <ArrowRight className="w-5 h-5" />
              <span>{trajetData.villeArrivee.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Section Informations */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-blue-50 rounded-full">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800">Durée estimée</h3>
            </div>
            <p className="text-gray-600">Variable selon le trafic</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-green-50 rounded-full">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800">Voyage sécurisé</h3>
            </div>
            <p className="text-gray-600">Chauffeurs professionnels</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-purple-50 rounded-full">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800">Confort optimal</h3>
            </div>
            <p className="text-gray-600">Véhicules haut de gamme</p>
          </div>
        </div>

        {/* Formulaire de recherche */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Personnalisez votre trajet
          </h2>

          {/* Sélecteur Aller simple / Aller-retour */}
          <div className="flex gap-0 mb-6 inline-flex rounded-full overflow-hidden border border-gray-200">
            <button
              className={`px-6 py-2.5 font-medium transition text-sm ${
                tripType === "one_way"
                  ? "bg-[#ec5578] text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setTripType("one_way")}
            >
              Aller simple
            </button>
            <button
              className={`px-6 py-2.5 font-medium transition text-sm ${
                tripType === "round_trip"
                  ? "bg-[#ec5578] text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setTripType("round_trip")}
            >
              Aller-retour
            </button>
          </div>

          {/* Champs de formulaire */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <DatePicker
              label="Date de départ"
              dropdownId="date-aller"
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              value={dateAller}
              onChange={setDateAller}
            />

            {tripType === "round_trip" && (
              <DatePicker
                label="Date de retour"
                dropdownId="date-retour"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                value={dateRetour}
                onChange={setDateRetour}
                minDate={dateAller}
              />
            )}

            <CategorySelect
              dropdownId="category"
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              value={vehicleCategory}
              onChange={setVehicleCategory}
            />
          </div>

          {/* Prix indicatifs */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-2">
              Prix indicatifs pour ce trajet :
            </p>
            <div className="flex flex-wrap gap-4">
              <div>
                <span className="text-sm text-gray-500">Aller simple : </span>
                <span className="font-bold text-[#f24c74]">
                  À partir de {formatPrice(trajetData.prixAllerSimple)}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-500">Aller-retour : </span>
                <span className="font-bold text-[#f24c74]">
                  À partir de {formatPrice(trajetData.prixAllerRetour)}
                </span>
              </div>
            </div>
          </div>

          {/* Bouton de recherche */}
          <button
            onClick={handleSearch}
            disabled={!dateAller || !vehicleCategory || isSearching}
            className={`w-full md:w-auto px-8 py-3 rounded-full font-medium transition-all ${
              dateAller && vehicleCategory && !isSearching
                ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white hover:opacity-90"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {isSearching ? "Recherche en cours..." : "Rechercher des véhicules"}
          </button>
        </div>
      </div>

      {/* Résultats de recherche */}
      {showResults && (
        <div ref={vehicleListRef} className="relative">
          {/* Vague décorative */}
          <div className="absolute -top-10 left-0 flex justify-center w-full overflow-hidden leading-none">
            <svg
              width="1057"
              height="49"
              viewBox="0 0 1057 49"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 49C109.445 48.9999 81.8591 8.77383e-05 167.017 2.65388e-10L889.983 0C975.141 3.43323e-05 947.555 48.9999 1057 49L0 49Z"
                fill="#FFFFFFFF"
              />
            </svg>
          </div>

          <div className="bg-white relative z-10">
            <VehicleListe
              categoryName={
                vehicleCategories.find((cat) => cat.id === vehicleCategory)
                  ?.name
              }
              vehiclesList={vehiclesList}
              searchData={{
                departure: trajetData.villeDepart.name,
                arrival: trajetData.villeArrivee.name,
                departureDate: dateAller,
                returnDate: tripType === "round_trip" ? dateRetour : undefined,
                tripType: tripType,
                tripDirection: "inter_city",
                fromAirport: false,
                trajetId: trajetData.id,
              }}
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

// Composant principal avec Suspense
export default function InterVilleDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-xl">Chargement...</div>
        </div>
      }
    >
      <InterVilleDetailContent />
    </Suspense>
  );
}
