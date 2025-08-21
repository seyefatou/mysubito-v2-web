// Service pour gérer les appels API des navettes aéroport

import { TrajetAeroport } from "./trajetAeroportService";

export interface AirportShuttleDetail {
  // Informations de la réservation principale
  airportShuttle: {
    id: number;
    bookingId: number;
    flightNumber?: string;
    serviceType: string;
    adresseSupplement?: number;
    siegeBebes: number;
    animalDeCompagnie: boolean;
    driverId?: number;
    driver?: any;
    smallBags: number;
    largeBags: number;
    specialRequests?: string;
    trajetAeroportId?: number;
    trajetAeroport?: TrajetAeroport;
  };
  id: number;
  bookingCode: string;
  serviceType: "airport_shuttle";
  customerId?: number;
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  passengers: number;
  totalPrice: number;
  status:
    | "pending"
    | "confirmed"
    | "rejected"
    | "deleted"
    | "cancelled"
    | "completed";
  paymentStatus: "pending" | "paid" | "refunded";
  paymentMethod?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AirportShuttleUpdateData {
  // Informations client
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;

  // Informations de réservation
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  passengers: number;
  totalPrice: number;
  paymentMethod?: string;

  // Informations spécifiques aéroport
  flightNumber?: string;
  serviceType: string;
  adresseSupplement: number;
  siegeBebes: number;
  animalDeCompagnie: boolean;
  smallBags: number;
  largeBags: number;
  specialRequests?: string;

  // Informations de trajet
  airportShuttleTrajetId?: number;
}

export interface AirportShuttleUpdateResponse {
  success: boolean;
  data?: any;
  message?: string;
}

export interface AirportShuttleDetailResponse {
  success: boolean;
  data?: AirportShuttleDetail;
  message?: string;
}

export const fetchAirportShuttleDetail = async (
  id: string | number
): Promise<AirportShuttleDetailResponse> => {
  try {
    // Essayer d'abord l'endpoint principal
    let response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/bookings/airport-shuttle/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    // Si ça ne marche pas, essayer l'endpoint detail
    if (!response.ok) {
      response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/bookings/airport-shuttle/${id}/detail`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }

    console.log(
      "API URL:",
      `${process.env.NEXT_PUBLIC_API_URL}/bookings/airport-shuttle/${id}/detail`
    );
    console.log("Response status:", response.status);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Raw API response:", data); // Debug log

    // Vérifier que les données sont présentes
    if (!data || (!data.data && !data.id)) {
      throw new Error("Données de réservation invalides ou manquantes");
    }

    return {
      success: true,
      data: data.data || data,
    };
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des détails de la navette aéroport:",
      error
    );

    // En cas d'erreur, retourner une réponse d'erreur claire
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erreur de connexion",
    };
  }
};

export const updateAirportShuttle = async (
  id: string | number,
  updateData: AirportShuttleUpdateData
): Promise<AirportShuttleUpdateResponse> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/bookings/airport-shuttle/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    const data = await response.json();
    return {
      success: true,
      data: data.data || data,
      message: "Réservation mise à jour avec succès",
    };
  } catch (error) {
    console.error(
      "Erreur lors de la mise à jour de la navette aéroport:",
      error
    );

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Erreur lors de la mise à jour",
    };
  }
};
