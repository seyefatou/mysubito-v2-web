// Service pour gérer les appels API des réservations de location

import { Vehicule } from "./vehiculeService";

export interface RentalDetail {
  // Informations de la réservation principale
  rental: {
    id: number;
    bookingId: number;
    vehiculeId: number;
    vehicule?: Vehicule;
    driverId?: number;
    driver?: unknown;
    startDate: string;
    endDate: string;
    startTime: string;
    endTime: string;
    pickupLocation: string;
    returnLocation: string;
    totalDays: number;
    dailyRate: number;
    totalPrice: number;
    deposit: number;
    insurance: boolean;
    fuelPolicy: string;
    specialRequests?: string;
  };
  id: number;
  bookingCode: string;
  serviceType: "rental";
  customerId?: number;
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  clientLicenseNumber?: string;
  clientLicenseExpiry?: string;
  passengers: number;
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

export interface RentalUpdateData {
  // Informations client
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  clientLicenseNumber?: string;
  clientLicenseExpiry?: string;

  // Informations de réservation
  passengers: number;
  paymentMethod?: string;

  // Informations spécifiques location
  vehiculeId: number;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  pickupLocation: string;
  returnLocation: string;
  totalDays: number;
  dailyRate: number;
  totalPrice: number;
  deposit: number;
  insurance: boolean;
  fuelPolicy: string;
  specialRequests?: string;
}

export interface RentalUpdateResponse {
  success: boolean;
  data?: unknown;
  message?: string;
}

export interface RentalDetailResponse {
  success: boolean;
  data?: RentalDetail;
  message?: string;
}

export const fetchRentalDetail = async (
  id: string | number
): Promise<RentalDetailResponse> => {
  try {
    // Essayer d'abord l'endpoint principal
    let response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/bookings/rental/${id}`,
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
        `${process.env.NEXT_PUBLIC_API_URL}/bookings/rental/${id}/detail`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }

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
      "Erreur lors de la récupération des détails de location:",
      error
    );

    // En cas d'erreur, retourner une réponse d'erreur claire
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erreur de connexion",
    };
  }
};

export const updateRental = async (
  id: string | number,
  updateData: RentalUpdateData
): Promise<RentalUpdateResponse> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/bookings/rental/${id}`,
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
    console.error("Erreur lors de la mise à jour de location:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Erreur lors de la mise à jour",
    };
  }
};
