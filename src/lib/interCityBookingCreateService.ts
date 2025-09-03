import { apiService } from "./api";
import { fetchFromExternalAPI } from "./externalApiService";

export interface CreateInterCityBookingRequest {
  // Informations client
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;

  // Informations de réservation
  pickupDateAller: string;
  pickupTimeAller: string;
  departureCity: string;
  arrivalCity: string;
  passengers: number;
  paymentMethod?: string;

  // Informations spécifiques inter-villes
  serviceType: "one_way" | "round_trip";
  adresseSupplement?: number; // l'API attend un booléen
  siegeBebes?: number;
  animalDeCompagnie?: boolean;
  smallBags?: number;
  largeBags?: number;
  specialRequests?: string;

  // Trajet sélectionné
  trajetInterVilleId: number; // l'API attend ce nom de champ
}

export async function createInterCityBooking(
  payload: CreateInterCityBookingRequest
) {
  const token = apiService.getAuthToken();
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;

  return fetchFromExternalAPI("/bookings/inter-city", {
    method: "POST",
    headers,
    body: payload,
  });
}

export async function createInterCityBookingByAdmin(
  payload: CreateInterCityBookingRequest
) {
  const token = apiService.getAuthToken();
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;

  return fetchFromExternalAPI("/bookings/inter-city-by-admin", {
    method: "POST",
    headers,
    body: payload,
  });
}
