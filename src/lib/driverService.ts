const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

// ================== Interfaces ==================

export interface Driver {
  id?: number;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
  password?: string; // requis en création
  role: "DRIVER_COMPAGNY" | string;
  statut: "ACTIVE" | "DEACTIVATED" | "BANNED" | string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DriverForm {
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
  password?: string; // requis en création
  role: "DRIVER_COMPAGNY" | string;
  statut: "ACTIVE" | "DEACTIVATED" | "BANNED" | string;
}

export interface DriverListResponse {
  message: string;
  status: number;
  data: Driver[];
}

export interface DriverResponse {
  message: string;
  status: number;
  data: Driver;
}

// ================== Service ==================

class DriverService {
  private getAuthHeaders() {
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiService.getAuthToken()}`,
    };
  }

  // Récupérer tous les drivers
  async getDrivers(): Promise<DriverListResponse> {
    const response = await fetch(`${API_BASE_URL}/drivers`, {
      method: "GET",
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);

    return response.json();
  }

  // Création d’un driver
  async createDriver(driver: DriverForm): Promise<DriverResponse> {
    const response = await fetch(`${API_BASE_URL}/drivers/create`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(driver),
    });

    const data = await response.json();
    return data;
  }

  // Modification d’un driver
  async updateDriver(
    id: number,
    driver: Partial<DriverForm>
  ): Promise<DriverResponse> {
    const response = await fetch(`${API_BASE_URL}/drivers/${id}/update`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(driver),
    });

    const data = await response.json();
    return data;
  }

  // Suppression d’un driver
  async deleteDriver(id: number): Promise<DriverResponse> {
    const response = await fetch(`${API_BASE_URL}/drivers/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });

    const data = await response.json();
    return data;
  }

  // Mise à jour du statut d’un driver
  async updateStatus(id: number, statut: string): Promise<DriverResponse> {
    const response = await fetch(
      `${API_BASE_URL}/drivers/${id}/update_statut`,
      {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ statut }),
      }
    );

    const data = await response.json();
    return data;
  }
}

export const driverService = new DriverService();

// Interface pour l'affichage dans le modal de sélection
// export interface DriverDisplay {
//   id: number;
//   name: string;
//   phone: string;
//   licenseNumber: string;
//   vehicleType: string;
//   isAvailable: boolean;
//   currentLocation?: string;
//   rating?: number;
//   totalTrips?: number;
// }

export interface DriverFilters {
  isAvailable?: boolean;
  vehicleType?: string;
  location?: string;
}

// Fonction pour récupérer la liste des chauffeurs
export async function fetchDrivers(filters?: DriverFilters): Promise<{
  success: boolean;
  data?: {
    drivers: Driver[];
    total: number;
  };
  error?: string;
}> {
  try {
    const params = new URLSearchParams();

    if (filters?.isAvailable !== undefined) {
      params.append("isAvailable", filters.isAvailable.toString());
    }
    if (filters?.vehicleType) {
      params.append("vehicleType", filters.vehicleType);
    }
    if (filters?.location) {
      params.append("location", filters.location);
    }

    // Ajouter le statut ACTIVE pour récupérer seulement les chauffeurs actifs
    params.append("statut", "ACTIVE");

    const response = await fetch(
      `${API_BASE_URL}/drivers?${params.toString()}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiService.getAuthToken()}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    console.log("🚗 Réponse API:", result);

    // Adapter la réponse de l'API externe au format attendu
    if (result.status === 200 && result.data) {
      return {
        success: true,
        data: {
          drivers: result.data,
          total: result.data.length,
        },
      };
    } else {
      return {
        success: false,
        error:
          result.message || "Erreur lors de la récupération des chauffeurs",
      };
    }
  } catch (error) {
    console.error("Erreur lors de la récupération des chauffeurs:", error);
    return {
      success: false,
      error: "Erreur lors de la récupération des chauffeurs",
    };
  }
}

// Fonction pour récupérer les détails d'un chauffeur par ID
export async function fetchDriverById(driverId: number): Promise<{
  success: boolean;
  data?: Driver;
  error?: string;
}> {
  try {
    const response = await fetch(`${API_BASE_URL}/drivers/${driverId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiService.getAuthToken()}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    console.log("🚗 Détails chauffeur:", result);

    if (result.status === 200 && result.data) {
      return {
        success: true,
        data: result.data,
      };
    } else {
      return {
        success: false,
        error: result.message || "Erreur lors de la récupération du chauffeur",
      };
    }
  } catch (error) {
    console.error("Erreur lors de la récupération du chauffeur:", error);
    return {
      success: false,
      error: "Erreur lors de la récupération du chauffeur",
    };
  }
}

// Fonction pour assigner un chauffeur à une réservation
export async function assignDriverToBooking(
  bookingId: number,
  driverId: number,
  serviceType: string
): Promise<{
  success?: boolean;
  status?: number;
  message?: string;
  data?: Driver;
  error?: string;
}> {
  try {
    // Déterminer l'endpoint selon le type de service
    let endpoint: string;

    switch (serviceType) {
      case "airport_shuttle":
        endpoint = `${API_BASE_URL}/bookings/airport-shuttle/${bookingId}/assign-driver`;
        break;
      case "intercity":
        endpoint = `${API_BASE_URL}/bookings/inter-city/${bookingId}/assign-driver`;
        break;
      default:
        // Pour les autres types (rental, etc.), utiliser l'endpoint générique
        endpoint = `${API_BASE_URL}/bookings/${bookingId}/assign-driver`;
    }

    console.log(
      `🚗 Assignation chauffeur - Service: ${serviceType}, Endpoint: ${endpoint}`
    );

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiService.getAuthToken()}`,
      },
      body: JSON.stringify({ driverId }),
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    console.log("✅ Réponse assignation:", result);

    return result;
  } catch (error) {
    console.error("Erreur lors de l'assignation du chauffeur:", error);
    return {
      success: false,
      error: "Erreur lors de l'assignation du chauffeur",
    };
  }
}
