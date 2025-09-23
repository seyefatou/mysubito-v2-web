// services/visaAssistanceService.ts
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";
  

import { apiService } from "./api";

export interface CreateVisaAssistanceRequestDto {
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  flightTicket: boolean;
  hotelReservation: boolean;
  travelInsurance: boolean;
  numeroPasseport: string;
  dateNaissance: string;
  nationalite: string;
  paysDestination: string;
  villeDestination: string;
  dateDepart: string;
  dateRetour?: string;
  motifVoyage: string;
  motifAutre?: string;
  categorieHotel?: string;
  nombrePersonnes: number;
  typeChambre?: string;
  precisionsHotel?: string;
  notes?: string;
  doc?: string;
  docCNI?: string;
  docPassport?: string;
  paymentMethod?: string;
}

export interface UpdateVisaAssistanceDto {
  clientName?: string;
  clientEmail?: string;
  clientPhone?: string;
  clientAddress?: string;
  flightTicket?: boolean;
  hotelReservation?: boolean;
  travelInsurance?: boolean;
  numeroPasseport?: string;
  dateNaissance?: string;
  nationalite?: string;
  paysDestination?: string;
  villeDestination?: string;
  dateDepart?: string;
  dateRetour?: string;
  motifVoyage?: string;
  motifAutre?: string;
  categorieHotel?: string;
  nombrePersonnes?: number;
  typeChambre?: string;
  precisionsHotel?: string;
  notes?: string;
  doc?: string;
  docCNI?: string;
  docPassport?: string;
  paymentMethod?: string;
}

export interface VisaAssistanceRequest {
  id: number;
  bookingId: number;
  flightTicket: boolean;
  hotelReservation: boolean;
  travelInsurance: boolean;
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  numeroPasseport: string;
  dateNaissance: string;
  nationalite: string;
  paysDestination: string;
  villeDestination: string;
  dateDepart: string;
  dateRetour?: string;
  motifVoyage: string;
  motifAutre?: string;
  categorieHotel?: string;
  nombrePersonnes: number;
  typeChambre?: string;
  precisionsHotel?: string;
  notes?: string;
  doc?: string;
  docCNI?: string;
  docPassport?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: number;
  bookingCode: string;
  serviceType: string;
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  passengers: number;
  totalPrice: number;
  status: string;
  paymentMethod?: string;
  paymentStatus: string;
  createdAt: string;
  updatedAt: string;
  visaAssistanceRequest?: VisaAssistanceRequest;
}

export interface CreateVisaAssistanceResponse {
  message: string;
  status: number;
  data: {
    message: string;
    booking: Booking;
    visaRequest: VisaAssistanceRequest;
  };
}

export interface VisaAssistanceListResponse {
  message: string;
  status: number;
  data: Booking[];
}

export interface VisaAssistanceDetailResponse {
  message: string;
  status: number;
  data: Booking;
}

export interface UpdateStatusResponse {
  message: string;
  status: number;
  data: {
    message: string;
    booking: Booking;
  };
}

export interface DeleteResponse {
  message: string;
  status: number;
}

// Fonction pour créer une demande d'assistance visa
export async function createVisaAssistanceRequest(
  payload: CreateVisaAssistanceRequestDto
): Promise<CreateVisaAssistanceResponse> {
  const response = await fetch(`${API_BASE_URL}/bookings/visa-assistance`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiService.getAuthToken()
        ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
        : {}),
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// Fonction pour créer une demande d'assistance visa par admin
export async function createVisaAssistanceRequestByAdmin(
  payload: CreateVisaAssistanceRequestDto
): Promise<CreateVisaAssistanceResponse> {
  const response = await fetch(`${API_BASE_URL}/bookings/visa-assistance/by-admin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiService.getAuthToken()
        ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
        : {}),
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// Fonction pour récupérer toutes les demandes d'assistance visa
export async function getAllVisaAssistanceRequests(): Promise<VisaAssistanceListResponse> {
  const response = await fetch(`${API_BASE_URL}/bookings/visa-assistance`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(apiService.getAuthToken()
        ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
        : {}),
    },
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// Fonction pour récupérer une demande d'assistance visa par ID
export async function getVisaAssistanceRequestById(
  id: number
): Promise<VisaAssistanceDetailResponse> {
  const response = await fetch(`${API_BASE_URL}/bookings/visa-assistance/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(apiService.getAuthToken()
        ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
        : {}),
    },
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// Fonction pour mettre à jour une demande d'assistance visa
export async function updateVisaAssistanceRequest(
  id: number,
  payload: UpdateVisaAssistanceDto
): Promise<CreateVisaAssistanceResponse> {
  const response = await fetch(`${API_BASE_URL}/bookings/visa-assistance/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(apiService.getAuthToken()
        ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
        : {}),
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// Fonction pour mettre à jour le statut d'une demande d'assistance visa
export async function updateVisaAssistanceStatus(
  id: number,
  status: string
): Promise<UpdateStatusResponse> {
  const response = await fetch(`${API_BASE_URL}/bookings/visa-assistance/${id}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(apiService.getAuthToken()
        ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
        : {}),
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// Fonction pour supprimer une demande d'assistance visa
export async function deleteVisaAssistanceRequest(id: number): Promise<DeleteResponse> {
  const response = await fetch(`${API_BASE_URL}/bookings/visa-assistance/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...(apiService.getAuthToken()
        ? { Authorization: `Bearer ${apiService.getAuthToken()}` }
        : {}),
    },
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// Fonction utilitaire pour formater les dates pour l'affichage
export function formatDateForDisplay(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Fonction utilitaire pour formater le prix
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF'
  }).format(price);
}

// Fonction pour calculer le prix total basé sur les services sélectionnés
export function calculateVisaAssistancePrice(services: {
  flightTicket: boolean;
  hotelReservation: boolean;
  travelInsurance: boolean;
}): number {
  let totalPrice = 0; // Frais de dossier de base

  if (services.flightTicket) totalPrice += 15000;
  if (services.hotelReservation) totalPrice += 10000;
  if (services.travelInsurance) totalPrice += 20000;

  return totalPrice;
}