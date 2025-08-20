const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

// ================== Interfaces ==================

export interface Customer {
    id: number;
    prenom: string;
    nom: string;
    email: string;
    telephone: string;
    adresse: string;
    statut: string;
    password?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface CustomerForm {
    id?: number;
    prenom: string;
    nom: string;
    email: string;
    telephone: string;
    adresse: string;
    statut: string;
    password?: string; // requis en création, optionnel en update
}

export interface CustomerListResponse {
    message: string;
    status: number;
    data: {
        list: Customer[];
        total: number;
        page: number;
        pageSize: number;
    };
}

export interface CustomerResponse {
    message: string;
    status: number;
    data: Customer;
}

// ================== Service ==================

class CustomerService {
    private getAuthHeaders() {
        return {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiService.getAuthToken()}`,
        };
    }

    async getCustomers(page: number = 1, limit: number = 100): Promise<CustomerListResponse> {
        try {
            const response = await fetch(
                `${API_BASE_URL}/customers?page=${page}&limit=${limit}`,
                {
                    method: "GET",
                    headers: this.getAuthHeaders(),
                }
            );

            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Erreur lors de la récupération des clients:", error);
            throw error;
        }
    }

    // Création d’un client
    async createCustomer(customer: CustomerForm): Promise<CustomerResponse> {
        const response = await fetch(`${API_BASE_URL}/customers/create`, {
            method: "POST",
            headers: this.getAuthHeaders(),
            body: JSON.stringify(customer),
        });

        const data = await response.json();
        return data;
    }

    // Modification d’un client
    async updateCustomer(id: number, customer: CustomerForm): Promise<CustomerResponse> {
        const response = await fetch(`${API_BASE_URL}/customers/${id}/update`, {
            method: "PUT",
            headers: this.getAuthHeaders(),
            body: JSON.stringify(customer),
        });

        const data = await response.json();
        return data;
    }

    // Suppression d’un client
    async deleteCustomer(id: number): Promise<CustomerResponse> {
        const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
            method: "DELETE",
            headers: this.getAuthHeaders(),
        });

        const data = await response.json();
        return data;
    }

    // Mise à jour du statut (ex: ACTIVE, INACTIVE, etc.)
    async updateStatus(id: number, statut: string): Promise<CustomerResponse> {
        const response = await fetch(`${API_BASE_URL}/customers/${id}/update_statut`, {
            method: "PUT",
            headers: this.getAuthHeaders(),
            body: JSON.stringify({ statut }),
        });

        const data = await response.json();
        return data;
    }
}

export const customerService = new CustomerService();
