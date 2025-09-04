const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

export interface CreateAirportBookingRequest {
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  customerId?: number;
  pickupDateAller: string;
  pickupTimeAller: string;
  isOneWay: boolean;
  pickupDateRetour?: string;
  pickupTimeRetour?: string;
  passengers: number;
  paymentMethod?: string;
  serviceType: "airport_shuttle"; // Type principal de la réservation
  airportServiceType: "airport_to_city" | "city_to_airport" | "round_trip"; // Type spécifique à l'aéroport
  flightNumber?: string;
  siegeBebes?: number;
  animalDeCompagnie?: boolean;
  adresseSupplement?: number;
  smallBags?: number;
  largeBags?: number;
  specialRequests?: string;
  trajetAeroportId: number;
}

export interface CreateBookingResponse<T = unknown> {
  status: number;
  message: string;
  data: T | null;
}

export async function createAirportBooking(
  payload: CreateAirportBookingRequest
): Promise<CreateBookingResponse> {
  const response = await fetch(`${API_BASE_URL}/bookings/airport-shuttle`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiService.getAuthToken()
        ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
        : {}),
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  return data;
}

export async function createAirportBookingByAdmin(
  payload: CreateAirportBookingRequest
): Promise<CreateBookingResponse> {
  const response = await fetch(
    `${API_BASE_URL}/bookings/airport-shuttle-by-admin`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiService.getAuthToken()
          ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
          : {}),
      },
      body: JSON.stringify(payload),
    }
  );

  const data = await response.json();
  return data;
}
