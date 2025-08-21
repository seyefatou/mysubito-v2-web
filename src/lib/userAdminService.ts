const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

export interface Admin {
    id: number;
    prenom: string;
    nom: string;
    email: string;
    telephone: string;
    adresse: string;
    role: string;
    statut: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface AdminForm {
    id?: number;
    prenom: string;
    nom: string;
    email: string;
    telephone: string;
    adresse: string;
    role: string;
    statut: string;
    password?: string; // optionnel en update
}

export interface AdminListResponse {
    message: string;
    status: number;
    data: Admin[];
}

export interface AdminResponse {
    message: string;
    status: number;
    data: Admin;
}

class AdminService {
    private getAuthHeaders() {
        return {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiService.getAuthToken()}`,
        };
    }

    // Récupération des admins
    async getAdmins(): Promise<AdminListResponse> {
        try {
            const response = await fetch(`${API_BASE_URL}/admins`, {
                method: "GET",
                headers: this.getAuthHeaders(),
            });

            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Erreur lors de la récupération des admins:", error);
            throw error;
        }
    }

    // Création d'un admin
    async createAdmin(admin: AdminForm): Promise<AdminResponse> {
        const response = await fetch(`${API_BASE_URL}/admins/create`, {
            method: "POST",
            headers: this.getAuthHeaders(),
            body: JSON.stringify(admin),
        });

        const data = await response.json();
        return data;
    }

    // Modification d'un admin
    async updateAdmin(id: number, admin: AdminForm): Promise<AdminResponse> {
        const response = await fetch(`${API_BASE_URL}/admins/${id}/update`, {
            method: "PUT",
            headers: this.getAuthHeaders(),
            body: JSON.stringify(admin),
        });

        const data = await response.json();
        return data;
    }

    // Suppression d'un admin
    async deleteAdmin(id: number): Promise<AdminResponse> {
        const response = await fetch(`${API_BASE_URL}/admins/${id}`, {
            method: "DELETE",
            headers: this.getAuthHeaders(),
        });

        const data = await response.json();
        return data;
    }

    // Mise à jour du statut d'un admin (ACTIVE, INACTIVE, etc.)
    async updateStatus(id: number, statut: string): Promise<AdminResponse> {
        const response = await fetch(
            `${API_BASE_URL}/admins/${id}/update_statut`,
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

export const adminService = new AdminService();
