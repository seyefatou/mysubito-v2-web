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
    async updateDriver(id: number, driver: Partial<DriverForm>): Promise<DriverResponse> {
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
        const response = await fetch(`${API_BASE_URL}/drivers/${id}/update_statut`, {
            method: "PUT",
            headers: this.getAuthHeaders(),
            body: JSON.stringify({ statut }),
        });

        const data = await response.json();
        return data;
    }
}

export const driverService = new DriverService();
