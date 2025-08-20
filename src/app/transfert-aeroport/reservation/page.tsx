"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { 
  Car, MapPin, Calendar, Users, Settings, Check, Briefcase, Luggage, 
  Clock, PlaneTakeoff, Dog, Baby, Navigation, ArrowRight, Home, Search, 
  Heart, User, Menu, X, Globe, ChevronDown 
} from "lucide-react";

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
}

interface TripInfo {
  type: "one_way" | "round_trip";
  departure: string;
  arrival: string;
  departureDate: string;
  departureTime?: string;
  returnDate?: string;
  returnTime?: string;
  basePrice: number;
  fromAirport?: boolean; // Ajout de cette propriété
}

export default function BookingFinalization() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [tripInfo, setTripInfo] = useState<TripInfo | null>(null);
  const [loading, setLoading] = useState(true);

  // États pour le header
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Configuration du header
  const isAuth = false; // À adapter selon votre logique d'authentification
  const language = "FR";
  const currency = "FCFA";
  
  const menu = [
    {
      name: "Retour",
      icon: null,
      link: "/transfert-aeroport",
    },
   
  
  ];

  // Prix des suppléments
  const prices = {
    prixAdresseSupplementaire: 10000,
    prixSiegeBebe: 5000,
    prixAnimalCompagnie: 10000
  };

  const [extras, setExtras] = useState({
    adresseSupplementaire: false,
    siegeBebe: false,
    animalCompagnie: false
  });

  const [escales, setEscales] = useState(['']);
  
  const [passengerDetails, setPassengerDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    flightNumber: "",
    address: ""
  });

  // Effet pour gérer le scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    try {
      const vehicleData = searchParams.get("vehicle");
      const tripData = searchParams.get("trip");

      if (vehicleData && tripData) {
        const parsedVehicle = JSON.parse(decodeURIComponent(vehicleData));
        const parsedTrip = JSON.parse(decodeURIComponent(tripData));
        
        setVehicle(parsedVehicle);
        setTripInfo(parsedTrip);
      }
    } catch (error) {
      console.error("Erreur lors du parsing des données:", error);
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  const handleExtraToggle = (extra: keyof typeof extras) => {
    setExtras(prev => ({ ...prev, [extra]: !prev[extra] }));
    
    if (extra === 'adresseSupplementaire' && !extras.adresseSupplementaire) {
      setEscales(['']);
    }
  };

  const addEscale = () => {
    setEscales([...escales, '']);
  };

  const removeEscale = (index: number) => {
    const newEscales = escales.filter((_, i) => i !== index);
    setEscales(newEscales);
  };

  const updateEscale = (index: number, value: string) => {
    const newEscales = [...escales];
    newEscales[index] = value;
    setEscales(newEscales);
  };

  const calculateTotal = () => {
    if (!tripInfo) return 0;
    let basePrice = tripInfo.basePrice;
    let extrasTotal = 0;
    
    if (extras.adresseSupplementaire) {
      extrasTotal += prices.prixAdresseSupplementaire * escales.filter(e => e.trim() !== '').length;
    }
    if (extras.siegeBebe) extrasTotal += prices.prixSiegeBebe;
    if (extras.animalCompagnie) extrasTotal += prices.prixAnimalCompagnie;
    
    return basePrice + extrasTotal;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR').format(price);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  };

  const formatTime = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("fr-FR", {
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isDepartureFromAirport = tripInfo && tripInfo.fromAirport === true;
    
    if (!passengerDetails.firstName || !passengerDetails.lastName || !passengerDetails.email || !passengerDetails.phone || !passengerDetails.address) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    
    if (isDepartureFromAirport && !passengerDetails.flightNumber) {
      alert("Veuillez renseigner votre numéro de vol.");
      return;
    }
    
    const bookingData = {
      vehicle: vehicle,
      tripInfo: tripInfo,
      customerInfo: passengerDetails,
      extras: {
        adresseSupplementaire: extras.adresseSupplementaire,
        escales: escales.filter(e => e.trim() !== ''),
        siegeBebe: extras.siegeBebe,
        animalCompagnie: extras.animalCompagnie
      },
      totalPrice: calculateTotal(),
      bookingDate: new Date().toISOString()
    };
    
    console.log("Données de réservation:", bookingData);
    
    alert("Réservation confirmée ! Un email de confirmation vous sera envoyé.");
    router.push("/");
  };

  if (loading) {
    return (
      <>
        {/* Header */}
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md lg:bg-transparent' : 'bg-transparent'
        }`}>
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-0 max-w-screen-2xl mx-auto h-[64px]">
            {/* Logo */}
            <div className="text-xl font-semibold text-black flex items-center gap-1">
              Mysubito<span className="text-sm font-normal">.net</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center bg-white rounded-[40px] px-6 py-2 shadow-lg ml-8 w-full max-w-4xl">
              {/* Menu à gauche */}
              <nav className="flex gap-4">
                {menu.map((item, index) => (
                  <Link
                    key={index}
                    href={item.link}
                    className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm transition ${
                      pathname === item.link
                        ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-medium"
                        : "text-black hover:bg-[#f24c74] hover:text-white"
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>

              {/* Zone droite */}
              <div className="flex items-center gap-4 ml-auto">
                <div className="flex items-center gap-1 text-sm text-black cursor-pointer">
                  <Globe className="w-4 h-4" />
                  <span>{language}</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1 text-sm text-black cursor-pointer">
                  <span>{currency}</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                {isAuth && (
                  <div className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-4">
                    <User className="w-5 h-5 mr-2" />
                    <div className="flex flex-col text-left leading-tight max-w-[120px] overflow-hidden">
                      <span className="text-sm font-bold truncate">Fatou...</span>
                      <span className="text-xs truncate">fatouseye@gmail.com</span>
                    </div>
                    <ChevronDown className="ml-2 w-4 h-4" />
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden bg-white border border-gray-300 rounded-full p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-4" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div
              className={`lg:hidden px-4 py-4 space-y-2 transition-all duration-300 ${
                isScrolled ? "bg-white shadow-md" : "bg-transparent"
              }`}
            >
              <nav className="flex flex-col gap-2">
                {menu.map((item, index) => (
                  <Link
                    key={index}
                    href={item.link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-base font-medium ${
                      pathname === item.link
                        ? "bg-[#f24c74] text-white"
                        : "text-black hover:bg-gray-100"
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>

              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <div className="flex items-center gap-1 text-sm">
                    <Globe className="w-4 h-4" />
                    <span>{language}</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <span>{currency}</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                {isAuth && (
                  <div className="mt-4 flex items-center px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg">
                    <User className="w-5 h-5 mr-2" />
                    <div className="flex flex-col text-left text-sm">
                      <span className="font-bold truncate max-w-[120px]">
                        Fatou...
                      </span>
                      <span className="text-xs opacity-80 truncate max-w-[120px]">
                        fatouseye@gmail.com
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </header>

        <div className="min-h-screen flex items-center justify-center pt-[64px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#f24c74] mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement des informations...</p>
          </div>
        </div>
      </>
    );
  }

  if (!vehicle || !tripInfo) {
    return (
      <>
        {/* Header */}
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md lg:bg-transparent' : 'bg-transparent'
        }`}>
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-0 max-w-screen-2xl mx-auto h-[64px]">
            {/* Logo */}
            <div className="text-xl font-semibold text-black flex items-center gap-1">
              Mysubito<span className="text-sm font-normal">.net</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center bg-white rounded-[40px] px-6 py-2 shadow-lg ml-8 w-full max-w-4xl">
              {/* Menu à gauche */}
              <nav className="flex gap-4">
                {menu.map((item, index) => (
                  <Link
                    key={index}
                    href={item.link}
                    className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm transition ${
                      pathname === item.link
                        ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-medium"
                        : "text-black hover:bg-[#f24c74] hover:text-white"
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>

              {/* Zone droite */}
              <div className="flex items-center gap-4 ml-auto">
                <div className="flex items-center gap-1 text-sm text-black cursor-pointer">
                  <Globe className="w-4 h-4" />
                  <span>{language}</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1 text-sm text-black cursor-pointer">
                  <span>{currency}</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                {isAuth && (
                  <div className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-4">
                    <User className="w-5 h-5 mr-2" />
                    <div className="flex flex-col text-left leading-tight max-w-[120px] overflow-hidden">
                      <span className="text-sm font-bold truncate">Fatou...</span>
                      <span className="text-xs truncate">fatouseye@gmail.com</span>
                    </div>
                    <ChevronDown className="ml-2 w-4 h-4" />
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden bg-white border border-gray-300 rounded-full p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-4" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div
              className={`lg:hidden px-4 py-4 space-y-2 transition-all duration-300 ${
                isScrolled ? "bg-white shadow-md" : "bg-transparent"
              }`}
            >
              <nav className="flex flex-col gap-2">
                {menu.map((item, index) => (
                  <Link
                    key={index}
                    href={item.link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-base font-medium ${
                      pathname === item.link
                        ? "bg-[#f24c74] text-white"
                        : "text-black hover:bg-gray-100"
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>

              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <div className="flex items-center gap-1 text-sm">
                    <Globe className="w-4 h-4" />
                    <span>{language}</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <span>{currency}</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                {isAuth && (
                  <div className="mt-4 flex items-center px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg">
                    <User className="w-5 h-5 mr-2" />
                    <div className="flex flex-col text-left text-sm">
                      <span className="font-bold truncate max-w-[120px]">
                        Fatou...
                      </span>
                      <span className="text-xs opacity-80 truncate max-w-[120px]">
                        fatouseye@gmail.com
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </header>

        <div className="min-h-screen flex items-center justify-center pt-[64px]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Informations manquantes</h1>
            <p className="text-gray-600 mb-6">Les données de réservation sont introuvables.</p>
            <button
              onClick={() => router.push("/")}
              className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Header */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md lg:bg-transparent' : 'bg-transparent'
      }`}>
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-0 max-w-screen-2xl mx-auto h-[64px]">
        {/* Logo */}
        <div className="text-xl font-semibold text-black flex items-center gap-1">
          Mysubito<span className="text-sm font-normal">.net</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center bg-white rounded-[40px] px-6 py-2 shadow-lg ml-8 w-full max-w-4xl">
          {/* Menu à gauche */}
          <nav className="flex gap-4">
            {menu.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm transition ${
                  pathname === item.link
                    ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-medium"
                    : "text-black hover:bg-[#f24c74] hover:text-white"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Zone droite */}
          <div className="flex items-center gap-4 ml-auto">
            <div className="flex items-center gap-1 text-sm text-black cursor-pointer">
              <Globe className="w-4 h-4" />
              <span>{language}</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1 text-sm text-black cursor-pointer">
              <span>{currency}</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            {isAuth && (
              <div className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-4">
                <User className="w-5 h-5 mr-2" />
                <div className="flex flex-col text-left leading-tight max-w-[120px] overflow-hidden">
                  <span className="text-sm font-bold truncate">Fatou...</span>
                  <span className="text-xs truncate">fatouseye@gmail.com</span>
                </div>
                <ChevronDown className="ml-2 w-4 h-4" />
              </div>
            )}
{!isAuth && (
              <div className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-4">
                <User className="w-5 h-5 mr-2" />
                <div className="flex flex-col text-left leading-tight max-w-[120px] overflow-hidden">
                  <span className="text-sm font-bold truncate">Se Connecter</span>
                 
                </div>
                <ChevronDown className="ml-2 w-4 h-4" />
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden bg-white border border-gray-300 rounded-full p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-4" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className={`lg:hidden px-4 py-4 space-y-2 transition-all duration-300 ${
            isScrolled ? "bg-white shadow-md" : "bg-transparent"
          }`}
        >
          <nav className="flex flex-col gap-2">
            {menu.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-base font-medium ${
                  pathname === item.link
                    ? "bg-[#f24c74] text-white"
                    : "text-black hover:bg-gray-100"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          <div className="border-t pt-4">
            <div className="flex justify-between">
              <div className="flex items-center gap-1 text-sm">
                <Globe className="w-4 h-4" />
                <span>{language}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span>{currency}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            {isAuth && (
              <div className="mt-4 flex items-center px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg">
                <User className="w-5 h-5 mr-2" />
                <div className="flex flex-col text-left text-sm">
                  <span className="font-bold truncate max-w-[120px]">
                    Fatou...
                  </span>
                  <span className="text-xs opacity-80 truncate max-w-[120px]">
                    fatouseye@gmail.com
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>

      <div className="min-h-screen bg-gray-50 pt-[64px]">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Finalisation de votre réservation</h1>
            <p className="text-gray-600">Complétez les informations pour confirmer votre trajet</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Car Info & Trip Summary */}
            <div>
              {/* Vehicle Card */}
              <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg overflow-hidden mb-6">
                <div className="relative">
                  <img 
                    src={vehicle.image?.[0] || "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&h=600&fit=crop"} 
                    alt={`${vehicle.marque} ${vehicle.model}`}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/assets/images/vehicle-placeholder.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-[#f24c74] text-white px-3 py-1 rounded-md font-semibold text-sm">
                    {vehicle.categorie}
                  </div>
                </div>
                <div className="p-4">
                  <h2 className="text-2xl font-bold mb-3">{vehicle.marque} {vehicle.model}</h2>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {vehicle.climatisation && (
                      <div className="flex items-center gap-2">
                        <Settings size={16} />
                        <span>Climatisation</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Car size={16} />
                      <span>{vehicle.transmission}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{vehicle.nombrePlace} places</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase size={16} />
                      <span>{vehicle.petitBagage} petits bagages</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Luggage size={16} />
                      <span>{vehicle.grandBagage} grands bagages</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trip Summary */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <PlaneTakeoff size={24} className="text-[#f24c74]" />
                  Résumé du trajet
                </h3>
                
                <div className="space-y-4">
                  {/* Aller */}
                  <div className="border-l-4 border-[#f24c74] pl-4">
                    <p className="text-sm text-gray-600 mb-1">Trajet aller</p>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={16} className="text-gray-400" />
                      <span className="font-medium">{tripInfo.departure}</span>
                      <ArrowRight size={16} className="text-gray-400" />
                      <span className="font-medium">{tripInfo.arrival}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{formatDate(tripInfo.departureDate)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{formatTime(tripInfo.departureDate)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Retour (si aller-retour) */}
                  {tripInfo.type === "round_trip" && tripInfo.returnDate && (
                    <div className="border-l-4 border-[#f67773] pl-4">
                      <p className="text-sm text-gray-600 mb-1">Trajet retour</p>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={16} className="text-gray-400" />
                        <span className="font-medium">{tripInfo.arrival}</span>
                        <ArrowRight size={16} className="text-gray-400" />
                        <span className="font-medium">{tripInfo.departure}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{formatDate(tripInfo.returnDate)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          <span>{formatTime(tripInfo.returnDate)}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Prix de base ({tripInfo.type === "round_trip" ? "Aller-retour" : "Aller simple"})</span>
                      <span className="font-semibold text-lg">{formatPrice(tripInfo.basePrice)} FCFA</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Extras & Passenger Info */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <form onSubmit={handleSubmit}>
                {/* Passenger Details */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-6">Informations du passager</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">Prénom *</label>
                        <input
                          type="text"
                          placeholder="Votre prénom"
                          value={passengerDetails.firstName}
                          onChange={(e) => setPassengerDetails(prev => ({ ...prev, firstName: e.target.value }))}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">Nom *</label>
                        <input
                          type="text"
                          placeholder="Votre nom"
                          value={passengerDetails.lastName}
                          onChange={(e) => setPassengerDetails(prev => ({ ...prev, lastName: e.target.value }))}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">Adresse email *</label>
                      <input
                        type="email"
                        placeholder="Ex: nom@email.com"
                        value={passengerDetails.email}
                        onChange={(e) => setPassengerDetails(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">Numéro de téléphone *</label>
                      <input
                        type="tel"
                        placeholder="Ex: +221 77 123 45 67"
                        value={passengerDetails.phone}
                        onChange={(e) => setPassengerDetails(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                        required
                      />
                    </div>

                    {tripInfo && tripInfo.fromAirport === true && (
                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">Numéro de vol *</label>
                        <input
                          type="text"
                          placeholder="Ex: AF123, SN203..."
                          value={passengerDetails.flightNumber}
                          onChange={(e) => setPassengerDetails(prev => ({ ...prev, flightNumber: e.target.value }))}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                          required
                        />
                      </div>
                    )}

                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">Adresse *</label>
                      <textarea
                        placeholder="Votre adresse complète"
                        value={passengerDetails.address}
                        onChange={(e) => setPassengerDetails(prev => ({ ...prev, address: e.target.value }))}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74] resize-none"
                        rows={3}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Extras */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-6">Options supplémentaires</h3>
                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={extras.adresseSupplementaire}
                          onChange={() => handleExtraToggle('adresseSupplementaire')}
                          className="w-5 h-5 text-[#f24c74] rounded focus:ring-2 focus:ring-[#f24c74]"
                        />
                        <div>
                          <span className="font-medium flex items-center gap-2">
                            <Navigation size={18} className="text-gray-600" />
                            Escales supplémentaires
                          </span>
                          <p className="text-sm text-gray-600">Ajoutez des arrêts sur votre trajet</p>
                        </div>
                      </div>
                      <span className="text-gray-600 text-sm">{formatPrice(prices.prixAdresseSupplementaire)} FCFA/escale</span>
                    </label>

                    {extras.adresseSupplementaire && (
                      <div className="ml-4 p-4 bg-gray-50 rounded-lg space-y-3">
                        {escales.map((escale, index) => (
                          <div key={index} className="flex gap-2">
                            <input
                              type="text"
                              placeholder={`Adresse de l'escale ${index + 1}`}
                              value={escale}
                              onChange={(e) => updateEscale(index, e.target.value)}
                              className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                            />
                            {escales.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeEscale(index)}
                                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                              >
                                Supprimer
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={addEscale}
                          className="text-[#f24c74] hover:text-[#f67773] text-sm font-medium"
                        >
                          + Ajouter une escale
                        </button>
                      </div>
                    )}

                    <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={extras.siegeBebe}
                          onChange={() => handleExtraToggle('siegeBebe')}
                          className="w-5 h-5 text-[#f24c74] rounded focus:ring-2 focus:ring-[#f24c74]"
                        />
                        <div className="flex items-center gap-2">
                          <Baby size={20} className="text-gray-600" />
                          <span className="font-medium">Siège bébé</span>
                        </div>
                      </div>
                      <span className="text-gray-600 text-sm">{formatPrice(prices.prixSiegeBebe)} FCFA</span>
                    </label>

                    <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={extras.animalCompagnie}
                          onChange={() => handleExtraToggle('animalCompagnie')}
                          className="w-5 h-5 text-[#f24c74] rounded focus:ring-2 focus:ring-[#f24c74]"
                        />
                        <div className="flex items-center gap-2">
                          <Dog size={20} className="text-gray-600" />
                          <span className="font-medium">Animal de compagnie</span>
                        </div>
                      </div>
                      <span className="text-gray-600 text-sm">{formatPrice(prices.prixAnimalCompagnie)} FCFA</span>
                    </label>
                  </div>
                </div>

                {/* Final Calculations */}
                <div className="border-t pt-6">
                  <h3 className="text-xl font-semibold mb-4">Récapitulatif de paiement</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-gray-600">
                      <span>{tripInfo.type === "round_trip" ? "Aller-retour" : "Aller simple"}</span>
                      <span>{formatPrice(tripInfo.basePrice)} FCFA</span>
                    </div>
                    
                    {extras.adresseSupplementaire && escales.filter(e => e.trim() !== '').length > 0 && (
                      <div className="flex justify-between text-gray-600">
                        <span>{escales.filter(e => e.trim() !== '').length} escale(s)</span>
                        <span>+{formatPrice(prices.prixAdresseSupplementaire * escales.filter(e => e.trim() !== '').length)} FCFA</span>
                      </div>
                    )}
                    
                    {extras.siegeBebe && (
                      <div className="flex justify-between text-gray-600">
                        <span>Siège bébé</span>
                        <span>+{formatPrice(prices.prixSiegeBebe)} FCFA</span>
                      </div>
                    )}
                    
                    {extras.animalCompagnie && (
                      <div className="flex justify-between text-gray-600">
                        <span>Animal de compagnie</span>
                        <span>+{formatPrice(prices.prixAnimalCompagnie)} FCFA</span>
                      </div>
                    )}
                    
                    <div className="border-t pt-3 mt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-semibold">Total à payer</span>
                        <span className="text-3xl font-bold text-[#f24c74]">{formatPrice(calculateTotal())} FCFA</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#f24c7344] to-[#f677732d] border border-[#f24c74] rounded-lg p-4 mb-4">
                    <div className="flex items-start gap-2">
                      <Check className="text-[#f24c74] mt-0.5" size={20} />
                      <div className="text-sm text-[#f24c74]">
                        <p className="font-semibold mb-1">Paiement en espèces</p>
                        <p>Le montant total sera à régler directement au chauffeur en espèces (FCFA).</p>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!passengerDetails.firstName || !passengerDetails.lastName || !passengerDetails.phone || !passengerDetails.email || !passengerDetails.address || (tripInfo && tripInfo.fromAirport === true && !passengerDetails.flightNumber)}
                  >
                    CONFIRMER LA RÉSERVATION
                  </button>
                  
                  <p className="text-xs text-gray-500 text-center mt-3">
                    En confirmant, vous acceptez nos conditions générales de service
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}