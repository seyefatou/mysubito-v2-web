// Service pour gérer les appels API des réservations inter-villes

import { TrajetInterVille } from "./trajetInterVilleService";

export interface InterCityDetail {
  // Informations de la réservation principale
  interCityBooking: {
    id: number;
    bookingId: number;
    serviceType: string;
    adresseSupplement?: number;
    siegeBebes: number;
    animalDeCompagnie: boolean;
    driverId?: number;
    driver?: unknown;
    smallBags: number;
    largeBags: number;
    specialRequests?: string;
    trajetInterVilleId?: number;
    trajetInterVille?: TrajetInterVille;
  };
  id: number;
  bookingCode: string;
  serviceType: "inter_city";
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

export interface InterCityUpdateData {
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

  // Informations spécifiques inter-villes
  serviceType: "one_way" | "round_trip";
  adresseSupplement: boolean;
  siegeBebes: number;
  animalDeCompagnie: boolean;
  smallBags: number;
  largeBags: number;
  specialRequests?: string;

  // Informations de trajet
  interCityTrajetId?: number;
}

export interface InterCityUpdateResponse {
  success: boolean;
  data?: unknown;
  message?: string;
}

export interface InterCityDetailResponse {
  success: boolean;
  data?: InterCityDetail;
  message?: string;
}

export const fetchInterCityDetail = async (
  id: string | number
): Promise<InterCityDetailResponse> => {
  try {
    // Essayer d'abord l'endpoint principal
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/bookings/inter-city/${id}/detail`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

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
      "Erreur lors de la récupération des détails inter-villes:",
      error
    );

    // En cas d'erreur, retourner une réponse d'erreur claire
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erreur de connexion",
    };
  }
};

export const updateInterCity = async (
  id: string | number,
  updateData: InterCityUpdateData
): Promise<InterCityUpdateResponse> => {
  try {
    const { interCityTrajetId, ...rest } = updateData;
    const body = {
      ...rest,
      trajetInterVilleId: interCityTrajetId,
    };
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/bookings/inter-city/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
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
    console.error("Erreur lors de la mise à jour inter-villes:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Erreur lors de la mise à jour",
    };
  }
};
