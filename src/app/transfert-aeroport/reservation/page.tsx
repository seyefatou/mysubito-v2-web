"use client";

import React, { useEffect, useState, Suspense, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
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
  PlaneTakeoff,
  Dog,
  Baby,
  Navigation,
  ArrowRight,
  MessageSquare,
  Info,
} from "lucide-react";
import Image from "next/image";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { authService, User as UserType } from "@/lib/auth-service";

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
  returnDate?: string;
  returnTime?: string;
  basePrice: number;
  roundTripPrice?: number;
  fromAirport?: boolean;
}

interface ExtrasState {
  adresseSupplementaire: boolean;
  siegeBebe: boolean;
  animalCompagnie: boolean;
  nombreSiegesBebe: number;
}

interface ClientSuggestion {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}

function BookingFinalizationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [tripInfo, setTripInfo] = useState<TripInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [isAuth, setIsAuth] = useState(false);

  // Téléphone avec indicatif (par défaut Sénégal +221)
  const [phone, setPhone] = useState("+221 ");

  // États pour les suggestions de clients
  const [clientSuggestions, setClientSuggestions] = useState<
    ClientSuggestion[]
  >([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isFetchingSuggestions, setIsFetchingSuggestions] = useState(false);

  // Prix des suppléments
  const prices = {
    prixAdresseSupplementaire: 5000,
    prixSiegeBebe: 5000,
    prixAnimalCompagnie: 5000,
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

  // État pour les détails du passager avec initialisation correcte
  const [passengerDetails, setPassengerDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    countryCode: " ",
    flightNumber: "",
    flightNumberRetour: "",
    address: "",
    addressRetour: "",
    specialRequests: "",
  });

  useEffect(() => {
    if (currentUser) {
      setPassengerDetails((prev) => ({
        ...prev,
        firstName: currentUser.prenom || "",
        lastName: currentUser.nom || "",
        email: currentUser.email || "",
        phone: currentUser.telephone || "",
        address: currentUser.adresse || "",
      }));

      // Mettre à jour le téléphone avec l'indicatif
      if (currentUser.telephone) {
        setPhone(currentUser.telephone);
      }
    }
  }, [currentUser]);

  useEffect(() => {
    const checkAuth = () => {
      const user = authService.getCurrentUser();
      const authenticated = authService.isAuthenticated();
      setCurrentUser(user);
      setIsAuth(authenticated);
    };

    checkAuth();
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

  // Fonction pour rechercher les clients par prénom
  const fetchClientSuggestions = useCallback(async (firstName: string) => {
    if (firstName.length < 2) {
      setClientSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setIsFetchingSuggestions(true);
    try {
      const response = await fetch(
        `https://api.mysubito.net/v1/clients/suggestions?firstName=${encodeURIComponent(firstName)}`
      );

      if (response.ok) {
        const data = await response.json();
        setClientSuggestions(data);
        setShowSuggestions(data.length > 0);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des suggestions:", error);
      setClientSuggestions([]);
    } finally {
      setIsFetchingSuggestions(false);
    }
  }, []);

  // Mettre à jour les suggestions quand le prénom change
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (passengerDetails.firstName.trim()) {
        fetchClientSuggestions(passengerDetails.firstName);
      } else {
        setClientSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300); // Délai de 300ms après la frappe

    return () => clearTimeout(delayDebounceFn);
  }, [passengerDetails.firstName, fetchClientSuggestions]);

  // Fonction pour remplir automatiquement les informations du client sélectionné
  const selectClientSuggestion = (client: ClientSuggestion) => {
    setPassengerDetails({
      ...passengerDetails,
      firstName: client.firstName || "",
      lastName: client.lastName || "",
      email: client.email || "",
      address: client.address || "",
    });
    setPhone(client.phone || "");
    setClientSuggestions([]);
    setShowSuggestions(false);
  };

  // Fonction pour réinitialiser avec les informations utilisateur connecté
  const resetToUserInfo = () => {
    if (currentUser) {
      setPassengerDetails((prev) => ({
        ...prev,
        firstName: currentUser.prenom || "",
        lastName: currentUser.nom || "",
        email: currentUser.email || "",
        phone: currentUser.telephone || "",
        address: currentUser.adresse || "",
      }));

      if (currentUser.telephone) {
        setPhone(currentUser.telephone);
      }
    }
  };

  // Vérifier si la différence entre aller et retour dépasse 3h
  const shouldChargeDoubleFare = () => {
    if (!tripInfo || tripInfo.type !== "round_trip" || !tripInfo.returnDate)
      return false;

    const departureTime = new Date(tripInfo.departureDate).getTime();
    const returnTime = new Date(tripInfo.returnDate).getTime();
    const diffHours = Math.abs(returnTime - departureTime) / (1000 * 60 * 60);

    return diffHours > 3;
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

    // Pour aller-retour, déterminer le prix selon la différence de temps
    if (tripInfo.type === "round_trip") {
      if (shouldChargeDoubleFare()) {
        // Plus de 3h de différence : 2 × prix aller simple
        basePrice = tripInfo.basePrice * 2;
      } else {
        // 3h ou moins : prix aller-retour
        basePrice = tripInfo.roundTripPrice || tripInfo.basePrice;
      }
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

  // Fonction pour calculer l'heure d'arrivée estimée
  const calculateEstimatedArrival = (
    departureTime: string,
    durationMinutes: number = 60
  ): string => {
    const departure = new Date(departureTime);
    const arrival = new Date(departure.getTime() + durationMinutes * 60000);
    return arrival.toISOString();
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

    const isDepartureFromAirport = tripInfo && tripInfo.fromAirport === true;
    const isReturnFromAirport =
      tripInfo && tripInfo.type === "round_trip"
        ? !tripInfo.fromAirport
        : false;

    // Règle: l'heure de prise en charge doit être >= maintenant + 4h
    if (!isAtLeastFourHoursFromNow(tripInfo?.departureDate)) {
      alert(
        "L'heure de prise en charge (aller) doit être au moins 4 heures après l'heure actuelle."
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

    if (isDepartureFromAirport && !passengerDetails.flightNumber) {
      alert("Veuillez renseigner votre numéro de vol.");
      return;
    }

    if (isReturnFromAirport && !passengerDetails.flightNumberRetour) {
      alert("Veuillez renseigner votre numéro de vol (retour).");
      return;
    }

    // Afficher le modal de confirmation
    setShowConfirmationModal(true);
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);

    try {
      // Préparer les données selon la structure attendue par l'API
      const bookingData = {
        // Informations du client
        clientName: `${passengerDetails.firstName} ${passengerDetails.lastName}`,
        clientEmail: passengerDetails.email,
        clientPhone: phone,
        clientAddress: passengerDetails.address,
        clientAddressRetour:
          tripInfo?.type === "round_trip"
            ? passengerDetails.addressRetour
            : null,

        // Informations de base du trajet
        serviceType: "airport_shuttle",
        paymentMethod: "cash",
        customerId: currentUser?.id || null,

        // Type de trajet
        isOneWay: tripInfo?.type === "one_way",

        // Dates et heures - ALLER
        pickupDateAller: tripInfo?.departureDate?.split("T")[0] || "",
        pickupTimeAller: formatTime(tripInfo?.departureDate || ""),
        departureTime: tripInfo?.departureDate || "",
        arrivalTime: calculateEstimatedArrival(
          tripInfo?.departureDate || "",
          60
        ),

        // Informations spécifiques aéroport
        flightNumber: passengerDetails.flightNumber || null,
        flightNumberRetour:
          tripInfo?.type === "round_trip"
            ? passengerDetails.flightNumberRetour || null
            : null,

        // Options supplémentaires - ALLER
        adresseSupplement: escalesAller
          .filter((e) => e.trim() !== "")
          .length.toString(),
        siegeBebes: extrasAller.siegeBebe ? extrasAller.nombreSiegesBebe : 0,
        animalDeCompagnie: extrasAller.animalCompagnie,

        // Demandes spéciales
        specialRequests: passengerDetails.specialRequests || "",

        // ID du trajet aéroport (IMPORTANT!)
        trajetAeroportId: tripInfo?.id || null,

        // Champs retour (uniquement si aller-retour)
        ...(tripInfo?.type === "round_trip" &&
          tripInfo?.returnDate && {
            pickupDateRetour: tripInfo.returnDate.split("T")[0],
            pickupTimeRetour: formatTime(tripInfo.returnDate),
            departureTimeRetour: tripInfo.returnDate,
            arrivalTimeRetour: calculateEstimatedArrival(
              tripInfo.returnDate,
              60
            ),
            siegeBebesRetour: extrasRetour.siegeBebe
              ? extrasRetour.nombreSiegesBebe
              : null,
            animalDeCompagnieRetour: extrasRetour.animalCompagnie,
            adresseSupplementRetour: escalesRetour.filter(
              (e) => e.trim() !== ""
            ),
          }),
      };

      if (tripInfo?.type === "round_trip") {
      }

      if (tripInfo?.type === "round_trip") {
      }

      // Appel API via proxyconst API_BASE_URL =
      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";
      const token = authService.getAccessToken();
      const response = await fetch(`${API_BASE_URL}/bookings/airport-shuttle`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      // Vérifier le succès selon la structure de réponse montrée
      if (response.ok && (result.status === 201 || result.status === 200)) {
        // Succès
        setShowConfirmationModal(false);

        // Afficher le message de succès sans redirection automatique
        const successMessage = document.createElement("div");
        successMessage.className =
          "fixed inset-0 z-50 flex items-center justify-center bg-[#0000006B] bg-opacity-50";
        successMessage.innerHTML = `
          <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800 mb-2">Réservation confirmée !</h2>
            <p class="text-gray-600 mb-6">Votre réservation a été prise en compte avec succès.</p>
            <p class="text-sm text-gray-500 mb-6">Vous recevrez un SMS de confirmation à ${phone}</p>
            <div class="flex flex-col gap-3">
              <button 
                onclick="window.location.href='/transfert-aeroport'" 
                class="w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                Nouvelle réservation
              </button>
              <button 
                onclick="window.location.href='/'" 
                class="w-full border border-gray-300 text-gray-700 py-3 rounded-full hover:bg-gray-50 transition-colors"
              >
                Retour à l'accueil
              </button>
            </div>
          </div>
        `;
        document.body.appendChild(successMessage);
      } else {
        throw new Error(
          result.message || result.error || "Erreur lors de la réservation"
        );
      }
    } catch (error) {
      console.error("Erreur lors de la réservation:", error);

      // Message d'erreur plus informatif
      let errorMessage = "Une erreur est survenue lors de la réservation.";

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      // Afficher l'erreur dans un modal plutôt qu'une alerte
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
          <p class="text-gray-600 mb-6">${errorMessage}</p>
          <button onclick="this.parentElement.parentElement.remove()" class="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-6 py-3 rounded-full hover:opacity-90">
            Fermer
          </button>
        </div>
      `;
      document.body.appendChild(errorModal);
    } finally {
      setIsSubmitting(false);
    }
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
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center pt-[64px]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Informations manquantes
            </h1>
            <p className="text-gray-600 mb-6">
              Les données de réservation sont introuvables.
            </p>
            <button
              onClick={() => router.push("/")}
              className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Retour à l&apos;accueil
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
      // showReturnButton={true}
      // returnLink="/transfert-aeroport"
      // isAuth={false}
      />

      <div className="min-h-screen bg-gray-50 pt-44">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Finalisation de votre réservation
            </h1>
            <p className="text-gray-600">
              Complétez les informations pour confirmer votre trajet
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Car Info & Trip Summary */}
            <div>
              {/* Vehicle Card */}
              <div className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg overflow-hidden mb-6">
                <div className="relative">
                  <Image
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
                    width={100}
                    height={100}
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
                      <p className="text-sm text-gray-600 mb-1">
                        Trajet retour
                      </p>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={16} className="text-gray-400" />
                        <span className="font-medium">{tripInfo.arrival}</span>
                        <ArrowRight size={16} className="text-gray-400" />
                        <span className="font-medium">
                          {tripInfo.departure}
                        </span>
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
                      <span className="text-gray-600">
                        Prix de base (
                        {tripInfo.type === "round_trip"
                          ? "Aller-retour"
                          : "Aller simple"}
                        )
                      </span>
                      <span className="font-semibold text-lg">
                        {formatPrice(
                          tripInfo.type === "one_way"
                            ? (tripInfo.basePrice ?? 0)
                            : shouldChargeDoubleFare()
                              ? (tripInfo.basePrice ?? 0) * 2
                              : (tripInfo.roundTripPrice ?? 0)
                        )}{" "}
                        XOF
                      </span>
                    </div>
                    {shouldChargeDoubleFare() && (
                      <div className="text-sm text-amber-600 mt-2">
                        <p>
                          * Facturation : 2 × tarif aller simple (écart {">"}{" "}
                          3h)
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
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold">
                      Informations du passager
                    </h3>
                    {currentUser && (
                      <button
                        type="button"
                        onClick={resetToUserInfo}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-[#f24c74] hover:text-[#f67773] border border-[#f24c74] rounded-lg hover:bg-[#f24c74] hover:text-white transition-colors"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                          />
                        </svg>
                        Utiliser mes informations
                      </button>
                    )}
                  </div>

                  {currentUser && (
                    <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 text-blue-800 text-sm">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span>
                          Connecté en tant que {currentUser.prenom}{" "}
                          {currentUser.nom}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative">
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

                        {/* Suggestions de clients */}
                        {showSuggestions && (
                          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            {isFetchingSuggestions ? (
                              <div className="p-3 text-center text-gray-500">
                                Recherche...
                              </div>
                            ) : (
                              clientSuggestions.map((client) => (
                                <div
                                  key={client.id}
                                  className="p-3 cursor-pointer hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                                  onClick={() => selectClientSuggestion(client)}
                                >
                                  <div className="font-medium">
                                    {client.firstName} {client.lastName}
                                  </div>
                                  <div className="text-sm text-gray-600">
                                    {client.email} • {client.phone}
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        )}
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
                        onChange={(phone) => {
                          setPhone(phone);
                          setPassengerDetails((prev) => ({
                            ...prev,
                            phone: phone,
                          }));
                        }}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74] text-gray-700"
                        placeholder="77 123 45 67"
                      />

                      <p className="text-xs text-gray-500 mt-1">
                        Format : drapeau + indicatif suivi de votre numéro sans
                        le 0 initial
                      </p>
                    </div>

                    {tripInfo && tripInfo.fromAirport === true && (
                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          Numéro de vol <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: AF123, SN203..."
                          value={passengerDetails.flightNumber}
                          onChange={(e) =>
                            setPassengerDetails((prev) => ({
                              ...prev,
                              flightNumber: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                          required
                        />
                      </div>
                    )}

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

                    {tripInfo.type === "round_trip" && (
                      <>
                        <div className="pt-2">
                          <h4 className="text-md font-semibold mb-3">
                            Informations retour
                          </h4>
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm text-gray-600 mb-1 block">
                                Adresse retour
                              </label>
                              <input
                                type="text"
                                placeholder="Adresse de prise en charge pour le retour"
                                value={passengerDetails.addressRetour}
                                onChange={(e) =>
                                  setPassengerDetails((prev) => ({
                                    ...prev,
                                    addressRetour: e.target.value,
                                  }))
                                }
                                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                              />
                            </div>

                            {/* Numéro de vol retour si retour depuis l'aéroport */}
                            {!tripInfo.fromAirport && (
                              <div>
                                <label className="text-sm text-gray-600 mb-1 block">
                                  Numéro de vol (retour){" "}
                                  <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="text"
                                  placeholder="Ex: AF124, SN204..."
                                  value={passengerDetails.flightNumberRetour}
                                  onChange={(e) =>
                                    setPassengerDetails((prev) => ({
                                      ...prev,
                                      flightNumberRetour: e.target.value,
                                    }))
                                  }
                                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f24c74]"
                                  required
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}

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
                          ? shouldChargeDoubleFare()
                            ? "Aller-retour (2 × tarif aller)"
                            : "Aller-retour"
                          : "Aller simple"}
                      </span>
                      <span>
                        {formatPrice(
                          tripInfo.type === "one_way"
                            ? tripInfo.basePrice
                            : shouldChargeDoubleFare()
                              ? tripInfo.basePrice * 2
                              : tripInfo.roundTripPrice || tripInfo.basePrice
                        )}{" "}
                        XOF
                      </span>
                    </div>

                    {tripInfo.type === "round_trip" && (
                      <div className="text-xs text-gray-500">
                        Retour: {tripInfo.arrival} → {tripInfo.departure} le{" "}
                        {formatDate(tripInfo.returnDate || "")} à{" "}
                        {formatTime(tripInfo.returnDate || "")}
                      </div>
                    )}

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

                  {/* AJOUTER LA SECTION DES CONDITIONS ICI */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                      <Info size={18} />
                      Détails de votre réservation et conditions de service
                    </h4>
                    <div className="text-sm text-blue-700 space-y-2">
                      <p>
                        Le prix affiché pour votre course est tout inclus et a
                        été calculé pour vous offrir un service serein et sans
                        surprise.
                      </p>
                      <p>
                        Récupération des bagages & péage : Le tarif de votre
                        course prend déjà en compte les temps d&apos;attente
                        liés à la récupération de vos valises à l&apos;aéroport
                        ainsi que les frais de péage.
                      </p>
                      <p>
                        Temps d&apos;attente inclus (départ) : Pour les départs,
                        une attente de 15 minutes est incluse dans le prix.
                        Au-delà, chaque tranche de 10 minutes supplémentaires
                        vous sera facturée 2 000 FCFA.
                      </p>
                      <p className="font-medium mt-2">
                        En validant votre commande, vous acceptez ces
                        conditions.
                      </p>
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
                      !passengerDetails.phone ||
                      !passengerDetails.email ||
                      !passengerDetails.address ||
                      !isAtLeastFourHoursFromNow(tripInfo?.departureDate) ||
                      (tripInfo?.type === "round_trip" &&
                        tripInfo.returnDate &&
                        !isAtLeastFourHoursFromNow(tripInfo.returnDate)) ||
                      (tripInfo &&
                        tripInfo.fromAirport === true &&
                        !passengerDetails.flightNumber)
                    }
                  >
                    CONFIRMER LA RÉSERVATION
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
                      {formatTime(tripInfo?.departureDate || "")}
                    </p>
                  </div>
                  {tripInfo?.type === "round_trip" && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600">Retour</p>
                      <p className="text-gray-700">
                        {tripInfo?.arrival} → {tripInfo?.departure}
                      </p>
                      <p className="text-sm text-gray-600">
                        {formatDate(tripInfo?.returnDate || "")} à{" "}
                        {formatTime(tripInfo?.returnDate || "")}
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
                {tripInfo?.type === "round_trip" &&
                  passengerDetails.addressRetour && (
                    <p className="text-sm text-gray-600 mt-1">
                      Adresse retour: {passengerDetails.addressRetour}
                    </p>
                  )}
                {passengerDetails.flightNumber && (
                  <p className="text-sm text-gray-600">
                    Vol: {passengerDetails.flightNumber}
                  </p>
                )}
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
                  disabled={isSubmitting}
                >
                  Annuler
                </button>
                <button
                  onClick={handleConfirmBooking}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Confirmation en cours..."
                    : "Valider la réservation"}
                </button>
              </div>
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
