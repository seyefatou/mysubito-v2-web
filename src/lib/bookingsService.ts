// Service pour gérer les appels API des réservations

import { Driver } from "./driverService";
import { TrajetAeroport } from "./trajetAeroportService";
import { TrajetInterVille } from "./trajetInterVilleService";

export interface Booking {
  id: number;
  bookingCode: string;
  serviceType: "airport_shuttle" | "rental" | "intercity";
  customerId?: number;
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  pickupDate: string;
  returnDate?: string;
  pickupTime: string;
  returnTime?: string;
  pickupLocation: string;
  passengers: number;
  totalPrice: number;
  status:
    | "pending"
    | "confirmed"
    | "rejected"
    | "deleted"
    | "cancelled"
    | "completed"
    | "assigned";
  paymentStatus: "pending" | "paid" | "refunded";
  paymentMethod?: string;
  driverId?: number;
  createdAt: string;
  updatedAt: string;
  airportShuttle?: AirportShuttle;
  interCityBooking?: InterCityBooking;
}

interface AirportShuttle {
  id: number;
  bookingId: number;
  flightNumber?: string;
  serviceType: string;
  adresseSupplement?: number;
  adresseSupplementRetour?: number;
  siegeBebes: number;
  siegeBebesRetour: number;
  animalDeCompagnie: boolean;
  animalDeCompagnieRetour: boolean;
  driverId?: number;
  driver?: Driver;
  smallBags: number;
  largeBags: number;
  specialRequests?: string;
  isOneWay: boolean;
  trajetAeroport: TrajetAeroport;
}

interface InterCityBooking {
  id: number;
  bookingId: number;
  trajetInterVilleId: number;
  driverId?: number;
  driver?: Driver;
  smallBags: number;
  largeBags: number;
  typeCourse: "one_way" | "round_trip";
  isReturnTrip: boolean;
  siegeBebe: boolean;
  animalCompagnie: boolean;
  adresseSupplement: boolean;
  specialRequests?: string;
  isOneWay: boolean;
  trajetInterVille: TrajetInterVille;
}



export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface BookingStats {
  total: number;
  confirmed: number;
  pending: number;
  totalRevenue: number;
}

export interface BookingsResponse {
  success: boolean;
  data: {
    bookings: Booking[];
    pagination: PaginationInfo;
    stats: BookingStats;
  };
}

export interface BookingsFilters {
  search?: string;
  statut?: string;
  serviceType?: string;
  date?: string;
  pays?: string;
  page?: number;
  limit?: number;
}

export const fetchBookings = async (
  filters: BookingsFilters = {}
): Promise<BookingsResponse> => {
  try {
    const params = new URLSearchParams();

    // Ajouter les paramètres de filtrage
    if (filters.search) params.append("search", filters.search);
    if (filters.statut && filters.statut !== "all")
      params.append("statut", filters.statut);
    if (filters.serviceType && filters.serviceType !== "all")
      params.append("serviceType", filters.serviceType);
    if (filters.date) params.append("date", filters.date);
    if (filters.pays && filters.pays !== "all")
      params.append("pays", filters.pays);
    if (filters.page) params.append("page", filters.page.toString());
    if (filters.limit) params.append("limit", filters.limit.toString());

    const response = await fetch(`/api/bookings?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erreur lors de la récupération des réservations:", error);
    throw error;
  }
};

export const updateBookingStatus = async (id: number, status: string) => {
  try {
    const response = await fetch(`/api/bookings/update-status/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return response;
  } catch (error) {
    console.error("Erreur lors de la mise à jour du statut:", error);
    throw error;
  }
};
