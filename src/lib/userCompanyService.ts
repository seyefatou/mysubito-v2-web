// src/lib/userCompanyService.ts
const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

// ================== Interfaces ==================

export interface UserCompany {
    id: number;
    prenom: string;
    nom: string;
    email: string;
    telephone: string;
    adresse: string;
    statut: string;
    role: "USER_COMPAGNY";
    password?: string;
    compagnyId: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface UserCompanyForm {
    prenom: string;
    nom: string;
    email: string;
    telephone: string;
    adresse?: string; // <-- mettre optionnel
    statut: string;
    role: "USER_COMPAGNY";
    password: string;
    compagnyId: number;
}

export interface UserCompanyListResponse {
    message: string;
    status: number;
    ddata: UserCompany[];
}

export interface UserCompanyResponse {
    message: string;
    status: number;
    ddata: UserCompany;
}
interface GetUserCompaniesParams {
    compagnyId?: number;
    statut?: "PENDING" | "ACTIVE" | "DEACTIVATED" | "BANNED" | "DELETED";
    search?: string;
    page?: number;
    pageSize?: number;
}

// ================== Service ==================

class UserCompanyService {
    private getAuthHeaders() {
        return {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiService.getAuthToken()}`,
        };
    }

    // Récupérer tous les userCompanies
    async getUserCompanies(params?: GetUserCompaniesParams): Promise<UserCompanyListResponse> {
        try {
            // Construction de la query string
            const query = new URLSearchParams();
            if (params?.compagnyId) query.append("compagnyId", params.compagnyId.toString());
            if (params?.statut) query.append("statut", params.statut);
            if (params?.search) query.append("search", params.search);
            if (params?.page) query.append("page", params.page.toString());
            if (params?.pageSize) query.append("pageSize", params.pageSize.toString());

            const url = `${API_BASE_URL}/userCompagny${query.toString() ? `?${query.toString()}` : ""}`;

            const response = await fetch(url, {
                method: "GET",
                headers: this.getAuthHeaders(),
            });

            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Erreur lors de la récupération des userCompanies:", error);
            throw error;
        }
    }

    // Créer un userCompany
    async createUserCompany(userCompany: UserCompanyForm): Promise<UserCompanyResponse> {
        const response = await fetch(`${API_BASE_URL}/userCompagny/create`, {
            method: "POST",
            headers: this.getAuthHeaders(),
            body: JSON.stringify(userCompany),
        });

        const data = await response.json();
        return data;
    }

    // Mettre à jour un userCompany
    async updateUserCompany(id: number, userCompany: UserCompanyForm): Promise<UserCompanyResponse> {
        const response = await fetch(`${API_BASE_URL}/userCompagny/${id}`, {
            method: "PUT",
            headers: this.getAuthHeaders(),
            body: JSON.stringify(userCompany),
        });

        const data = await response.json();
        return data;
    }

    // Supprimer un userCompany
    async deleteUserCompany(id: number): Promise<UserCompanyResponse> {
        const response = await fetch(`${API_BASE_URL}/userCompagny/${id}`, {
            method: "DELETE",
            headers: this.getAuthHeaders(),
        });

        const data = await response.json();
        return data;
    }

    // Mettre à jour le statut d’un userCompany
    async updateStatus(id: number, statut: string): Promise<UserCompanyResponse> {
        const response = await fetch(`${API_BASE_URL}/userCompagny/${id}/update_statut`, {
            method: "PUT",
            headers: this.getAuthHeaders(),
            body: JSON.stringify({ statut }),
        });

        const data = await response.json();
        return data;
    }
}

export const userCompanyService = new UserCompanyService();
