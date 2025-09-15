"use client";

import React, { useEffect, useState, Suspense } from "react";
import { PhoneInput } from "react-international-phone";

// Mock Next.js hooks for this environment
const useSearchParams = () => {
  const [searchParams] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search);
    }
    return new URLSearchParams();
  });
  
  return {
    get: (key: string) => searchParams.get(key)
  };
};

const useRouter = () => ({
  push: (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
    }
  }
});
import {
  Car,
  MapPin,
  Calendar,
  Users,
  Settings,
  Check,
  Briefcase,
  Luggage,
  Clock,
  Dog,
  Baby,
  Navigation,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import Header from "@/components/Header";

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
  id?: number;
  type: "one_way" | "round_trip";
  departure: string;
  arrival: string;
  departureDate: string;
  departureTime?: string;
  returnDate?: string; // Peut être undefined
  returnTime?: string; // Peut être undefined
  returnDepartureCity?: string; // Peut être undefined - CORRIGEZ LE NOM ICI
  returnArrival?: string; // Peut être undefined
  basePrice: number;
  roundTripPrice?: number;
  isDoubleFare?: boolean;
  originalBasePrice?: number;
  originalRoundTripPrice?: number;
  fromAirport?: boolean;
  prixAdresseSupplementaire?: number;
  prixSiegeBebe?: number;
  prixAnimalCompagnie?: number;
  trajetId?: number;
  villeDepart?: any;
  villeArrivee?: any;
}

interface ExtrasState {
  adresseSupplementaire: boolean;
  siegeBebe: boolean;
  animalCompagnie: boolean;
  nombreSiegesBebe: number;
}

function BookingFinalizationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [tripInfo, setTripInfo] = useState<TripInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // les indicatifs globale (par défaut Sénégal +221)
  const [phone, setPhone] = useState("+221 ");
  // Prix des suppléments
  const prices = {
    prixAdresseSupplementaire: 10000,
    prixSiegeBebe: 5000,
    prixAnimalCompagnie: 10000,
  };

  // État pour les extras aller
  const [extrasAller, setExtrasAller] = useState<ExtrasState>({
    adresseSupplementaire: false,
    siegeBebe: false,
    animalCompagnie: false,
    nombreSiegesBebe: 1,
  });

  // État pour les extras retour
  const [extrasRetour, setExtrasRetour] = useState<ExtrasState>({
    adresseSupplementaire: false,
    siegeBebe: false,
    animalCompagnie: false,
    nombreSiegesBebe: 1,
  });

  const [escalesAller, setEscalesAller] = useState([""]);
  const [escalesRetour, setEscalesRetour] = useState([""]);

  const [passengerDetails, setPassengerDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    countryCode: "",
    address: "",
    specialRequests: "",
  });

 useEffect(() => {
  try {
    const vehicleData = searchParams.get("vehicle");
    const tripData = searchParams.get("trip");

    console.log("=== DONNÉES REÇUES DANS RESERVATION ===");
    console.log("Vehicle raw:", vehicleData);
    console.log("Trip raw:", tripData);

    if (vehicleData && tripData) {
      const parsedVehicle = JSON.parse(decodeURIComponent(vehicleData));
      const parsedTrip = JSON.parse(decodeURIComponent(tripData));

      console.log("Vehicle parsed:", parsedVehicle);
      console.log("Trip parsed COMPLET:", parsedTrip);
      console.log("Type de trajet:", parsedTrip.type);
      console.log("Infos retour:", {
        returnDate: parsedTrip.returnDate,
        returnTime: parsedTrip.returnTime,
        returnDepartureCity: parsedTrip.returnDepartureCity,
        returnArrival: parsedTrip.returnArrival
      });

      setVehicle(parsedVehicle);
      setTripInfo(parsedTrip);
    }
  } catch (error) {
    console.error("Erreur lors du parsing des données:", error);
  } finally {
    setLoading(false);
  }
}, [searchParams]);


// Fonction pour vérifier si c'est un aller-retour avec des données valides
const isRoundTripWithValidData = () => {
  return tripInfo?.type === "round_trip" && 
         tripInfo.returnDate && 
         tripInfo.returnDate !== "" &&
         tripInfo.returnDepartureCity && // Utilisez le bon nom de propriété
         tripInfo.returnArrival;
};

  // Vérifier si la différence entre aller et retour dépasse 6h
const shouldChargeDoubleFare = () => {
  console.log("=== shouldChargeDoubleFare dans BookingFinalization ===");
  console.log("tripInfo:", tripInfo);
  
  // Ajoutez des vérifications pour returnDate
  if (!tripInfo || tripInfo.type !== "round_trip" || !tripInfo.departureDate || !tripInfo.returnDate) {
    console.log("Pas d'aller-retour ou dates manquantes");
    return tripInfo?.isDoubleFare || false;
  }

  try {
    // Créer les dates complètes avec heures et minutes
    const departureDateTime = new Date(tripInfo.departureDate);
    const returnDateTime = new Date(tripInfo.returnDate); // returnDate est maintenant vérifié
    
    console.log("Date de départ:", departureDateTime);
    console.log("Date de retour:", returnDateTime);
    
    // Ajouter les heures et minutes si elles sont fournies
    if (tripInfo.departureTime) {
      const [depHours, depMinutes] = tripInfo.departureTime.split(':').map(Number);
      departureDateTime.setHours(depHours, depMinutes, 0, 0);
      console.log("Date de départ avec heure:", departureDateTime);
    }
    
    if (tripInfo.returnTime) {
      const [retHours, retMinutes] = tripInfo.returnTime.split(':').map(Number);
      returnDateTime.setHours(retHours, retMinutes, 0, 0);
      console.log("Date de retour avec heure:", returnDateTime);
    }

    // Calculer la différence en heures
    const diffInMs = returnDateTime.getTime() - departureDateTime.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);

    console.log("Écart calculé:", diffInHours, "heures");
    console.log("Seuil 6h dépassé:", diffInHours > 6);
    
    // Pour inter-villes : seuil de 6h
    return diffInHours > 6;
  } catch (error) {
    console.error("Erreur dans le calcul de l'écart:", error);
    return tripInfo?.isDoubleFare || false;
  }
};

  const handleExtraToggle = (
    extra: keyof Omit<ExtrasState, "nombreSiegesBebe">,
    isAller: boolean
  ) => {
    const setExtras = isAller ? setExtrasAller : setExtrasRetour;
    const setEscales = isAller ? setEscalesAller : setEscalesRetour;

    setExtras((prev) => ({ ...prev, [extra]: !prev[extra] }));

    if (extra === "adresseSupplementaire") {
      const currentExtras = isAller ? extrasAller : extrasRetour;
      if (!currentExtras.adresseSupplementaire) {
        setEscales([""]);
      }
    }
  };

  const handleSiegeBebeName = (count: number, isAller: boolean) => {
    const setExtras = isAller ? setExtrasAller : setExtrasRetour;
    setExtras((prev) => ({ ...prev, nombreSiegesBebe: count }));
  };

  const addEscale = (isAller: boolean) => {
    const escales = isAller ? escalesAller : escalesRetour;
    const setEscales = isAller ? setEscalesAller : setEscalesRetour;

    if (escales.length < 5) {
      setEscales([...escales, ""]);
    }
  };

  const removeEscale = (index: number, isAller: boolean) => {
    const escales = isAller ? escalesAller : escalesRetour;
    const setEscales = isAller ? setEscalesAller : setEscalesRetour;

    const newEscales = escales.filter((_, i) => i !== index);
    setEscales(newEscales);
  };

  const updateEscale = (index: number, value: string, isAller: boolean) => {
    const escales = isAller ? escalesAller : escalesRetour;
    const setEscales = isAller ? setEscalesAller : setEscalesRetour;

    const newEscales = [...escales];
    newEscales[index] = value;
    setEscales(newEscales);
  };

  const calculateTotal = () => {
    if (!tripInfo) return 0;

    let basePrice = tripInfo.basePrice;

    // Pour aller-retour, utiliser le prix pré-calculé qui prend en compte la règle des 6h
    if (tripInfo.type === "round_trip") {
      // Le prix de base est déjà calculé dans VehicleListe selon la règle des 6h
      basePrice = tripInfo.basePrice;
    }

    let extrasTotal = 0;

    // Extras aller
    if (extrasAller.adresseSupplementaire) {
      extrasTotal +=
        prices.prixAdresseSupplementaire *
        escalesAller.filter((e) => e.trim() !== "").length;
    }
    if (extrasAller.siegeBebe) {
      extrasTotal += prices.prixSiegeBebe * extrasAller.nombreSiegesBebe;
    }
    if (extrasAller.animalCompagnie) {
      extrasTotal += prices.prixAnimalCompagnie;
    }

    // Extras retour (si aller-retour)
    if (tripInfo.type === "round_trip") {
      if (extrasRetour.adresseSupplementaire) {
        extrasTotal +=
          prices.prixAdresseSupplementaire *
          escalesRetour.filter((e) => e.trim() !== "").length;
      }
      if (extrasRetour.siegeBebe) {
        extrasTotal += prices.prixSiegeBebe * extrasRetour.nombreSiegesBebe;
      }
      if (extrasRetour.animalCompagnie) {
        extrasTotal += prices.prixAnimalCompagnie;
      }
    }

    return basePrice + extrasTotal;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  };

  const formatTime = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  // Vérifie si une date est au moins 4h à partir de maintenant
  const isAtLeastFourHoursFromNow = (dateString?: string) => {
    if (!dateString) return false;
    const target = new Date(dateString).getTime();
    const threshold = Date.now() + 4 * 60 * 60 * 1000;
    return target >= threshold;
  };

  const renderExtrasSection = (isAller: boolean) => {
    const extras = isAller ? extrasAller : extrasRetour;
    const escales = isAller ? escalesAller : escalesRetour;
    const title = isAller
      ? "Options supplémentaires - ALLER"
      : "Options supplémentaires - RETOUR";

    return (
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-6 text-gray-800">
          {tripInfo?.type === "round_trip" ? title : "Options supplémentaires"}
        </h3>
        <div className="space-y-4">
          {/* Escales supplémentaires */}
          <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={extras.adresseSupplementaire}
                onChange={() =>
                  handleExtraToggle("adresseSupplementaire", isAller)
                }
                className="w-5 h-5 text-[#f24c74] rounded focus:ring-2 focus:ring-[#f24c74]"
              />
              <div>
                <span className="font-medium flex items-center gap-2">
                  <Navigation size={18} className="text-gray-600" />
                  Escales supplémentaires
                </span>
                <p className="text-sm text-gray-600">
                  Ajoutez des arrêts sur votre trajet (max 5)
                </p>
              </div>
            </div>
            <span className="text-gray-600 text-sm">
              {formatPrice(prices.prixAdresseSupplementaire)} XOF/escale
            </span>
          </label>

          {extras.adresseSupplementaire && (
            <div className="ml-4 p-4 bg-gray-50 rounded-lg space-y-3">
              {escales.map((escale, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    placeholder={`Adresse de l'escale ${index + 1}`}
                    value={escale}
                    onChange={(e) =>
                      updateEscale(index, e.target.value, isAller)
                    }
                    className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                  />
                  {escales.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeEscale(index, isAller)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              ))}

              {escales.length < 5 && (
                <button
                  type="button"
                  onClick={() => addEscale(isAller)}
                  className="text-[#f24c74] hover:text-[#f67773] text-sm font-medium"
                >
                  + Ajouter une escale
                </button>
              )}

              {escales.length >= 5 && (
                <p className="text-sm text-gray-500">
                  Nombre maximum d&apos;escales atteint
                </p>
              )}
            </div>
          )}

          {/* Siège bébé */}
          <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={extras.siegeBebe}
                onChange={() => handleExtraToggle("siegeBebe", isAller)}
                className="w-5 h-5 text-[#f24c74] rounded focus:ring-2 focus:ring-[#f24c74]"
              />
              <div className="flex items-center gap-2">
                <Baby size={20} className="text-gray-600" />
                <span className="font-medium">Siège(s) bébé</span>
              </div>
            </div>
            <span className="text-gray-600 text-sm">
              {formatPrice(prices.prixSiegeBebe)} XOF/siège
            </span>
          </label>

          {extras.siegeBebe && (
            <div className="ml-4 p-4 bg-gray-50 rounded-lg">
              <label className="text-sm text-gray-600 mb-2 block">
                Nombre de sièges bébé (max 2)
              </label>
              <select
                value={extras.nombreSiegesBebe}
                onChange={(e) =>
                  handleSiegeBebeName(parseInt(e.target.value), isAller)
                }
                className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
              >
                <option value={1}>1 siège</option>
                <option value={2}>2 sièges</option>
              </select>
              <p className="text-sm text-gray-500 mt-2">
                Total :{" "}
                {formatPrice(prices.prixSiegeBebe * extras.nombreSiegesBebe)}{" "}
                XOF
              </p>
            </div>
          )}

          {/* Animal de compagnie */}
          <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={extras.animalCompagnie}
                onChange={() => handleExtraToggle("animalCompagnie", isAller)}
                className="w-5 h-5 text-[#f24c74] rounded focus:ring-2 focus:ring-[#f24c74]"
              />
              <div className="flex items-center gap-2">
                <Dog size={20} className="text-gray-600" />
                <span className="font-medium">Animal de compagnie</span>
              </div>
            </div>
            <span className="text-gray-600 text-sm">
              {formatPrice(prices.prixAnimalCompagnie)} XOF
            </span>
          </label>
        </div>
      </div>
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !passengerDetails.firstName ||
      !passengerDetails.lastName ||
      !passengerDetails.email ||
      !phone ||
      !passengerDetails.address
    ) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Règle: l'heure de prise en charge doit être >= maintenant + 4h
    if (!isAtLeastFourHoursFromNow(tripInfo?.departureDate)) {
      alert(
        "L'heure de prise en charge doit être au moins 4 heures après l'heure actuelle."
      );
      return;
    }
    if (
      tripInfo?.type === "round_trip" &&
      tripInfo.returnDate &&
      !isAtLeastFourHoursFromNow(tripInfo.returnDate)
    ) {
      alert(
        "L'heure de prise en charge (retour) doit être au moins 4 heures après l'heure actuelle."
      );
      return;
    }

    // Afficher le modal de confirmation
    setShowConfirmationModal(true);
  };

  const handleConfirmBooking = () => {
  const submit = async () => {
    try {
      setIsSubmitting(true);

      if (!tripInfo) throw new Error("Informations du trajet manquantes");

      console.log("=== SOUMISSION RÉSERVATION ===");
      console.log("tripInfo:", tripInfo);

      // Préparer les données de base
      const payload: any = {
        clientName: `${passengerDetails.firstName} ${passengerDetails.lastName}`.trim(),
        clientEmail: passengerDetails.email,
        clientPhone: phone,
        clientAddress: passengerDetails.address,

        pickupDate: (tripInfo.departureDate || "").split("T")[0],
        pickupTime: tripInfo.departureTime || formatTime(tripInfo.departureDate || ""),
        pickupLocation: `${tripInfo.departure}`,
        passengers: 1,
        paymentMethod: "cash",

        serviceType: tripInfo.type,
        adresseSupplement: extrasAller.adresseSupplementaire && escalesAller.filter(e => e.trim() !== "").length > 0,
        siegeBebes: extrasAller.siegeBebe ? extrasAller.nombreSiegesBebe : 0,
        animalDeCompagnie: extrasAller.animalCompagnie,
        smallBags: vehicle?.petitBagage ?? 0,
        largeBags: vehicle?.grandBagage ?? 0,
        specialRequests: passengerDetails.specialRequests || "",

        trajetInterVilleId: tripInfo.id as number,
      };

      // CORRECTION: Ajouter les informations de retour si c'est un aller-retour
      if (tripInfo.type === "round_trip") {
        payload.returnDate = tripInfo.returnDate ? tripInfo.returnDate.split("T")[0] : "";
        payload.returnTime = tripInfo.returnTime || (tripInfo.returnDate ? formatTime(tripInfo.returnDate) : "");
        payload.returnPickupLocation = tripInfo.returnDepartureCity || tripInfo.arrival;
        payload.returnDestination = tripInfo.returnArrival || tripInfo.departure;
        
        // Options retour
        payload.returnAdresseSupplement = extrasRetour.adresseSupplementaire && escalesRetour.filter(e => e.trim() !== "").length > 0;
        payload.returnSiegeBebes = extrasRetour.siegeBebe ? extrasRetour.nombreSiegesBebe : 0;
        payload.returnAnimalDeCompagnie = extrasRetour.animalCompagnie;
        
        // Escales retour
        if (extrasRetour.adresseSupplementaire) {
          payload.returnEscales = escalesRetour.filter(e => e.trim() !== "");
        }

        console.log("Données retour ajoutées:", {
          returnDate: payload.returnDate,
          returnTime: payload.returnTime,
          returnPickupLocation: payload.returnPickupLocation,
          returnDestination: payload.returnDestination,
        });
      }

      // Escales aller
      if (extrasAller.adresseSupplementaire) {
        payload.escales = escalesAller.filter(e => e.trim() !== "");
      }

      console.log("Payload final:", payload);

      const response = await fetch(
        `https://api.mysubito.net/v1/bookings/inter-city`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

        const result = await response.json();

        if (!response.ok || !(result.status === 201 || result.status === 200)) {
          throw new Error(
            result.message ||
              result.error ||
              "Erreur lors de la réservation inter-villes"
          );
        }

        setShowConfirmationModal(false);
        setShowSuccessModal(true);
      } catch (error) {
        console.error("Erreur réservation inter-villes:", error);
        const msg = error instanceof Error ? error.message : "Erreur inconnue";
        const errorModal = document.createElement("div");
        errorModal.className =
          "fixed inset-0 z-50 flex items-center justify-center bg-[#0000006B] bg-opacity-50";
        errorModal.innerHTML = `
          <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
            <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800 mb-2">Erreur de réservation</h2>
            <p class="text-gray-600 mb-6">${msg}</p>
            <button onclick="this.parentElement.parentElement.remove()" class="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-6 py-3 rounded-full hover:opacity-90">Fermer</button>
          </div>`;
        document.body.appendChild(errorModal);
      } finally {
        setIsSubmitting(false);
      }
    };

    submit();
  };

  if (loading) {
    return (
      <>
        <Header />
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
    <div className="flex items-center justify-center min-h-screen">
      <p>Chargement des informations...</p>
    </div>
  );
}


  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-50 pt-44">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Finalisation de votre réservation
            </h1>
            <p className="text-gray-600">
              Complétez les informations pour confirmer votre trajet interurbain
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Car Info & Trip Summary */}
            <div>
              {/* Vehicle Card */}
              <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg overflow-hidden mb-6">
                <div className="relative">
                  <img
                    src={
                      vehicle.image?.[0] ||
                      "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&h=600&fit=crop"
                    }
                    alt={`${vehicle.categorie}`}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/images/vehicle-placeholder.jpg";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-[#f24c74] text-white px-3 py-1 rounded-md font-semibold text-sm">
                    {vehicle.categorie}
                  </div>
                </div>
                <div className="p-4">
                  <h2 className="text-2xl font-bold mb-3">
                    {vehicle.categorie}
                  </h2>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {vehicle.climatisation && (
                      <div className="flex items-center gap-2">
                        <Settings size={16} />
                        <span>Climatisation</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{vehicle.nombrePlace} places</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase size={16} />
                      <span>
                        {vehicle.petitBagage > 0
                          ? `${vehicle.petitBagage} petit(s) (10kg)`
                          : "0"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Luggage size={16} />
                      <span>
                        {vehicle.grandBagage > 0
                          ? `${vehicle.grandBagage} grand(s) (23kg)`
                          : "0"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trip Summary */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Car size={24} className="text-[#f24c74]" />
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
                        <span>{tripInfo.departureTime || formatTime(tripInfo.departureDate)}</span>
                      </div>
                    </div>
                  </div>
{/* Retour (si aller-retour) */}
{isRoundTripWithValidData() && (
  <div className="border-l-4 border-[#f67773] pl-4 mt-4">
    <p className="text-sm text-gray-600 mb-1">Trajet retour</p>
    <div className="flex items-center gap-2 mb-2">
      <MapPin size={16} className="text-gray-400" />
      <span className="font-medium">{tripInfo.returnDepartureCity}</span>
      <ArrowRight size={16} className="text-gray-400" />
      <span className="font-medium">{tripInfo.returnArrival}</span>
    </div>
    <div className="flex items-center gap-4 text-sm text-gray-600">
      <div className="flex items-center gap-1">
        <Calendar size={14} />
        <span>{formatDate(tripInfo.returnDate!)}</span> {/* Utilisez ! pour indiquer que c'est non-null */}
      </div>
      <div className="flex items-center gap-1">
        <Clock size={14} />
        <span>{tripInfo.returnTime || formatTime(tripInfo.returnDate!)}</span>
      </div>
    </div>
  </div>
)}
                  <div className="pt-4 border-t">
                    <div className="flex justify-between items-center">
                      <span>
                        {tripInfo.type === "round_trip"
                          ? tripInfo.isDoubleFare
                            ? "Aller-retour (2 × tarif aller)"
                            : "Aller-retour"
                          : "Aller simple"}
                      </span>
                      <span>
                        {formatPrice(
                          tripInfo.type === "one_way"
                            ? (tripInfo.basePrice ?? 0)
                            : shouldChargeDoubleFare()
                              ? (tripInfo.basePrice ?? 0) * 2
                              : (tripInfo.roundTripPrice ?? tripInfo.basePrice ?? 0)
                        )} XOF
                      </span>
                    </div>
                    {shouldChargeDoubleFare() && (
                      <div className="text-sm text-amber-600 mt-2">
                        <p>
                          * Facturation : 2 × tarif aller simple (écart {">"}{" "}
                          6h)
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Extras & Passenger Info */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <form onSubmit={handleSubmit}>
                {/* Passenger Details */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-6">
                    Informations du passager
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          Prénom <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Votre prénom"
                          value={passengerDetails.firstName}
                          onChange={(e) =>
                            setPassengerDetails((prev) => ({
                              ...prev,
                              firstName: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          Nom <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Votre nom"
                          value={passengerDetails.lastName}
                          onChange={(e) =>
                            setPassengerDetails((prev) => ({
                              ...prev,
                              lastName: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">
                        Adresse email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="Ex: nom@email.com"
                        value={passengerDetails.email}
                        onChange={(e) =>
                          setPassengerDetails((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">
                        Numéro de téléphone{" "}
                        <span className="text-red-500">*</span>
                      </label>

                      <PhoneInput
                        defaultCountry="SN"
                        value={phone}
                        onChange={(phone) => setPhone(phone)}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74] text-gray-700"
                        placeholder="77 123 45 67"
                      />

                      <p className="text-xs text-gray-500 mt-1">
                        Format : drapeau + indicatif suivi de votre numéro sans
                        le 0 initial
                      </p>
                    </div>

                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">
                        Adresse <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Votre adresse complète"
                        value={passengerDetails.address}
                        onChange={(e) =>
                          setPassengerDetails((prev) => ({
                            ...prev,
                            address: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                        <MessageSquare size={16} />
                        Demandes spéciales (optionnel)
                      </label>
                      <textarea
                        placeholder="Ex: Besoin d'aide avec les bagages, préférences particulières..."
                        value={passengerDetails.specialRequests}
                        onChange={(e) =>
                          setPassengerDetails((prev) => ({
                            ...prev,
                            specialRequests: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74] resize-none"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                {/* Extras - Aller */}
                {renderExtrasSection(true)}

                {/* Extras - Retour (si aller-retour) */}
                {tripInfo.type === "round_trip" && renderExtrasSection(false)}

                {/* Final Calculations */}
                <div className="border-t pt-6">
                  <h3 className="text-xl font-semibold mb-4">
                    Récapitulatif de paiement
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-gray-600">
                      <span>
                        {tripInfo.type === "round_trip"
                          ? tripInfo.isDoubleFare
                            ? "Aller-retour (2 × tarif aller)"
                            : "Aller-retour"
                          : "Aller simple"}
                      </span>
                      <span>
                        {formatPrice(tripInfo.basePrice)} XOF
                      </span>
                    </div>

                    {/* Extras Aller */}
                    {(extrasAller.adresseSupplementaire ||
                      extrasAller.siegeBebe ||
                      extrasAller.animalCompagnie) && (
                      <div className="mt-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">
                          Options aller :
                        </p>
                        {extrasAller.adresseSupplementaire &&
                          escalesAller.filter((e) => e.trim() !== "").length >
                            0 && (
                            <div className="flex justify-between text-gray-600 ml-4">
                              <span>
                                {
                                  escalesAller.filter((e) => e.trim() !== "")
                                    .length
                                }{" "}
                                escale(s)
                              </span>
                              <span>
                                +
                                {formatPrice(
                                  prices.prixAdresseSupplementaire *
                                    escalesAller.filter((e) => e.trim() !== "")
                                      .length
                                )}{" "}
                                XOF
                              </span>
                            </div>
                          )}
                        {extrasAller.siegeBebe && (
                          <div className="flex justify-between text-gray-600 ml-4">
                            <span>
                              {extrasAller.nombreSiegesBebe} siège(s) bébé
                            </span>
                            <span>
                              +
                              {formatPrice(
                                prices.prixSiegeBebe *
                                  extrasAller.nombreSiegesBebe
                              )}{" "}
                              XOF
                            </span>
                          </div>
                        )}
                        {extrasAller.animalCompagnie && (
                          <div className="flex justify-between text-gray-600 ml-4">
                            <span>Animal de compagnie</span>
                            <span>
                              +{formatPrice(prices.prixAnimalCompagnie)} XOF
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Extras Retour */}
                    {tripInfo.type === "round_trip" &&
                      (extrasRetour.adresseSupplementaire ||
                        extrasRetour.siegeBebe ||
                        extrasRetour.animalCompagnie) && (
                        <div className="mt-3">
                          <p className="text-sm font-medium text-gray-700 mb-1">
                            Options retour :
                          </p>
                          {extrasRetour.adresseSupplementaire &&
                            escalesRetour.filter((e) => e.trim() !== "")
                              .length > 0 && (
                              <div className="flex justify-between text-gray-600 ml-4">
                                <span>
                                  {
                                    escalesRetour.filter((e) => e.trim() !== "")
                                      .length
                                  }{" "}
                                  escale(s)
                                </span>
                                <span>
                                  +
                                  {formatPrice(
                                    prices.prixAdresseSupplementaire *
                                      escalesRetour.filter(
                                        (e) => e.trim() !== ""
                                      ).length
                                  )}{" "}
                                  XOF
                                </span>
                              </div>
                            )}
                          {extrasRetour.siegeBebe && (
                            <div className="flex justify-between text-gray-600 ml-4">
                              <span>
                                {extrasRetour.nombreSiegesBebe} siège(s) bébé
                              </span>
                              <span>
                                +
                                {formatPrice(
                                  prices.prixSiegeBebe *
                                    extrasRetour.nombreSiegesBebe
                                )}{" "}
                                XOF
                              </span>
                            </div>
                          )}
                          {extrasRetour.animalCompagnie && (
                            <div className="flex justify-between text-gray-600 ml-4">
                              <span>Animal de compagnie</span>
                              <span>
                                +{formatPrice(prices.prixAnimalCompagnie)} XOF
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                    <div className="border-t pt-3 mt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-semibold">
                          Total à payer
                        </span>
                        <span className="text-3xl font-bold text-[#f24c74]">
                          {formatPrice(calculateTotal())} XOF
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#f24c7344] to-[#f677732d] border border-[#f24c74] rounded-lg p-4 mb-4">
                    <div className="flex items-start gap-2">
                      <Check className="text-[#f24c74] mt-0.5" size={20} />
                      <div className="text-sm text-[#f24c74]">
                        <p className="font-semibold mb-1">
                          Paiement en espèces
                        </p>
                        <p>
                          Le montant total sera à régler directement au
                          chauffeur en espèces (XOF).
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={
                      !passengerDetails.firstName ||
                      !passengerDetails.lastName ||
                      !phone ||
                      !passengerDetails.email ||
                      !passengerDetails.address ||
                      isSubmitting ||
                      !isAtLeastFourHoursFromNow(tripInfo?.departureDate) ||
                      (tripInfo?.type === "round_trip" &&
                        !!tripInfo.returnDate &&
                        !isAtLeastFourHoursFromNow(tripInfo.returnDate))
                    }
                  >
                    {isSubmitting
                      ? "Confirmation en cours..."
                      : "CONFIRMER LA RÉSERVATION"}
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-3">
                    En confirmant, vous acceptez nos conditions générales de
                    service
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de confirmation */}
      {showConfirmationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0000006B] bg-opacity-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Confirmation de votre réservation
              </h2>

              {/* Résumé du véhicule */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Véhicule</h3>
                <p className="text-gray-700">
                  {vehicle?.marque} {vehicle?.model} - {vehicle?.categorie}
                </p>
                <p className="text-sm text-gray-600">
                  {vehicle?.nombrePlace} places,{" "}
                  {vehicle?.climatisation ? "Climatisé" : "Non climatisé"}
                </p>
              </div>

              {/* Résumé du trajet */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Trajet</h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Aller</p>
                    <p className="text-gray-700">
                      {tripInfo?.departure} → {tripInfo?.arrival}
                    </p>
                    <p className="text-sm text-gray-600">
                      {formatDate(tripInfo?.departureDate || "")} à{" "}
                      {tripInfo?.departureTime || formatTime(tripInfo?.departureDate || "")}
                    </p>
                  </div>
{isRoundTripWithValidData() && (
  <div className="mt-3">
    <p className="text-sm text-gray-600">Retour</p>
    <p className="text-gray-700">
      {tripInfo.returnDepartureCity} → {tripInfo.returnArrival}
    </p>
    <p className="text-sm text-gray-600">
      {formatDate(tripInfo.returnDate!)} à {tripInfo.returnTime || formatTime(tripInfo.returnDate!)}
    </p>
  </div>
)}
                </div>
              </div>

              {/* Résumé des informations passager */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">
                  Informations passager
                </h3>
                <p className="text-gray-700">
                  {passengerDetails.firstName} {passengerDetails.lastName}
                </p>
                <p className="text-sm text-gray-600">
                  {passengerDetails.email}
                </p>
                <p className="text-sm text-gray-600">{phone}</p>
                <p className="text-sm text-gray-600 mt-2">
                  Adresse: {passengerDetails.address}
                </p>
              </div>

              {/* Résumé des options */}
              {(extrasAller.adresseSupplementaire ||
                extrasAller.siegeBebe ||
                extrasAller.animalCompagnie ||
                (tripInfo?.type === "round_trip" &&
                  (extrasRetour.adresseSupplementaire ||
                    extrasRetour.siegeBebe ||
                    extrasRetour.animalCompagnie))) && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">
                    Options sélectionnées
                  </h3>

                  {/* Options aller */}
                  {(extrasAller.adresseSupplementaire ||
                    extrasAller.siegeBebe ||
                    extrasAller.animalCompagnie) && (
                    <div className="mb-2">
                      <p className="text-sm font-medium text-gray-700">
                        Aller:
                      </p>
                      <ul className="text-sm text-gray-600 ml-4">
                        {extrasAller.adresseSupplementaire &&
                          escalesAller.filter((e) => e.trim() !== "").length >
                            0 && (
                            <li>
                              •{" "}
                              {
                                escalesAller.filter((e) => e.trim() !== "")
                                  .length
                              }{" "}
                              escale(s)
                            </li>
                          )}
                        {extrasAller.siegeBebe && (
                          <li>
                            • {extrasAller.nombreSiegesBebe} siège(s) bébé
                          </li>
                        )}
                        {extrasAller.animalCompagnie && (
                          <li>• Animal de compagnie</li>
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Options retour */}
                  {tripInfo?.type === "round_trip" &&
                    (extrasRetour.adresseSupplementaire ||
                      extrasRetour.siegeBebe ||
                      extrasRetour.animalCompagnie) && (
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          Retour:
                        </p>
                        <ul className="text-sm text-gray-600 ml-4">
                          {extrasRetour.adresseSupplementaire &&
                            escalesRetour.filter((e) => e.trim() !== "")
                              .length > 0 && (
                              <li>
                                •{" "}
                                {
                                  escalesRetour.filter((e) => e.trim() !== "")
                                    .length
                                }{" "}
                                escale(s)
                              </li>
                            )}
                          {extrasRetour.siegeBebe && (
                            <li>
                              • {extrasRetour.nombreSiegesBebe} siège(s) bébé
                            </li>
                          )}
                          {extrasRetour.animalCompagnie && (
                            <li>• Animal de compagnie</li>
                          )}
                        </ul>
                      </div>
                    )}
                </div>
              )}

              {/* Total */}
              <div className="mb-6 p-4 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total à payer</span>
                  <span className="text-2xl font-bold">
                    {formatPrice(calculateTotal())} XOF
                  </span>
                </div>
                <p className="text-sm mt-2 opacity-90">
                  Paiement en espèces au chauffeur
                </p>
              </div>

              {/* Boutons */}
              <div className="flex gap-4">
                <button
                  onClick={() => setShowConfirmationModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleConfirmBooking}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  Valider la réservation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de succès */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0000006B] bg-opacity-50">
          <div className="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Réservation confirmée !
            </h2>
            <p className="text-gray-600 mb-6">
              Votre réservation a été prise en compte avec succès.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Vous recevrez un SMS de confirmation à {phone}
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => router.push("/inter_villes")}
                className="w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                Nouvelle réservation
              </button>
              <button
                onClick={() => router.push("/")}
                className="w-full border border-gray-300 text-gray-700 py-3 rounded-full hover:bg-gray-50 transition-colors"
              >
                Retour à l&apos;accueil
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function BookingFinalization() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <BookingFinalizationContent />
    </Suspense>
  );
}