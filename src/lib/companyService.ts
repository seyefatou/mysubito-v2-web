const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

// ================== Interfaces ==================

export interface Company {
    id: number;
    nomCompagny: string;
    emailCompagny: string;
    telephoneCompagny: string;
    adresseCompagny: string;
    logo: string;
    statut: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CompanyForm {
    nomCompagny: string;
    emailCompagny: string;
    telephoneCompagny: string;
    adresseCompagny: string;
    logo: string;
    statut: string;
}

export interface CompanyListResponse {
    message: string;
    status: number;
    ddata: Company[];
}

export interface CompanyResponse {
    message: string;
    status: number;
    ddata: Company;
}

// ================== Service ==================

class CompanyService {
    private getAuthHeaders() {
        return {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiService.getAuthToken()}`,
        };
    }

    // Récupérer toutes les compagnies
    async getCompanies(): Promise<CompanyListResponse> {
        try {
            const response = await fetch(`${API_BASE_URL}/compagny`, {
                method: "GET",
                headers: this.getAuthHeaders(),
            });

            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Erreur lors de la récupération des compagnies:", error);
            throw error;
        }
    }

    // Créer une compagnie
    async createCompany(company: CompanyForm): Promise<CompanyResponse> {
        const response = await fetch(`${API_BASE_URL}/compagny/create`, {
            method: "POST",
            headers: this.getAuthHeaders(),
            body: JSON.stringify(company),
        });

        const data = await response.json();
        return data;
    }

    // Mettre à jour une compagnie
    async updateCompany(id: number, company: CompanyForm): Promise<CompanyResponse> {
        const response = await fetch(`${API_BASE_URL}/compagny/${id}/update`, {
            method: "PUT",
            headers: this.getAuthHeaders(),
            body: JSON.stringify(company),
        });

        const data = await response.json();
        return data;
    }

    // Supprimer une compagnie
    async deleteCompany(id: number): Promise<CompanyResponse> {
        const response = await fetch(`${API_BASE_URL}/compagny/${id}`, {
            method: "DELETE",
            headers: this.getAuthHeaders(),
        });

        const data = await response.json();
        return data;
    }

    // Mettre à jour le statut d'une compagnie
    async updateStatus(id: number, statut: string): Promise<CompanyResponse> {
        const response = await fetch(`${API_BASE_URL}/compagny/${id}/update_statut`, {
            method: "PUT",
            headers: this.getAuthHeaders(),
            body: JSON.stringify({ statut }),
        });

        const data = await response.json();
        return data;
    }
}

export const companyService = new CompanyService();
